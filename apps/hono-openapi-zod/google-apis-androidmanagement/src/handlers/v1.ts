import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommandSchema,
  EmptySchema,
  EnrollmentTokenSchema,
  EnterpriseSchema,
  ListDevicesResponseSchema,
  ListEnrollmentTokensResponseSchema,
  ListEnterprisesResponseSchema,
  ListPoliciesResponseSchema,
  ListWebAppsResponseSchema,
  OperationSchema,
  SignupUrlSchema,
  WebAppSchema,
  WebTokenSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/enterprises',
    describeRoute({
      description: 'Lists EMM-managed enterprises. Only BASIC fields are returned.',
      operationId: 'androidmanagement.enterprises.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListEnterprisesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        view: z.enum(['ENTERPRISE_VIEW_UNSPECIFIED', 'BASIC']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/enterprises',
    describeRoute({
      description:
        'Creates an enterprise. This is the last step in the enterprise signup flow. See also: SigninDetail',
      operationId: 'androidmanagement.enterprises.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnterpriseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        agreementAccepted: z.stringbool().exactOptional(),
        enterpriseToken: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        signupUrlName: z.string().exactOptional(),
      }),
    ),
    validator('json', EnterpriseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/signupUrls',
    describeRoute({
      description: 'Creates an enterprise signup URL.',
      operationId: 'androidmanagement.signupUrls.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SignupUrlSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['signupUrls'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callbackUrl: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Gets a web app.',
      operationId: 'androidmanagement.enterprises.webApps.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:name',
    describeRoute({
      description: 'Deletes a web app.',
      operationId: 'androidmanagement.enterprises.webApps.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        wipeDataFlags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'WIPE_DATA_FLAG_UNSPECIFIED',
                'PRESERVE_RESET_PROTECTION_DATA',
                'WIPE_EXTERNAL_STORAGE',
              ]),
            ),
          )
          .exactOptional(),
        wipeReasonMessage: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    describeRoute({
      description: 'Updates a web app.',
      operationId: 'androidmanagement.enterprises.webApps.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
      }),
    ),
    validator('json', WebAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:cancel',
    describeRoute({
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.",
      operationId: 'androidmanagement.enterprises.devices.operations.cancel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:issueCommand',
    describeRoute({
      description:
        'Issues a command to a device. The Operation resource returned contains a Command in its metadata field. Use the get operation method to get the status of the command.',
      operationId: 'androidmanagement.enterprises.devices.issueCommand',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CommandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/devices',
    describeRoute({
      description:
        'Lists devices for a given enterprise. Deleted devices are not returned in the response.',
      operationId: 'androidmanagement.enterprises.devices.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDevicesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/enrollmentTokens',
    describeRoute({
      description:
        "Lists active, unexpired enrollment tokens for a given enterprise. The list items contain only a partial view of EnrollmentToken: all the fields but name and expiration_timestamp are empty. This method is meant to help manage active enrollment tokens lifecycle. For security reasons, it's recommended to delete active enrollment tokens as soon as they're not intended to be used anymore.",
      operationId: 'androidmanagement.enterprises.enrollmentTokens.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListEnrollmentTokensResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/enrollmentTokens',
    describeRoute({
      description:
        "Creates an enrollment token for a given enterprise. It's up to the caller's responsibility to manage the lifecycle of newly created tokens and deleting them when they're not intended to be used anymore. Once an enrollment token has been created, it's not possible to retrieve the token's content anymore using AM API. It is recommended for EMMs to securely store the token if it's intended to be reused.",
      operationId: 'androidmanagement.enterprises.enrollmentTokens.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnrollmentTokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', EnrollmentTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/policies',
    describeRoute({
      description: 'Lists policies for a given enterprise.',
      operationId: 'androidmanagement.enterprises.policies.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPoliciesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/webApps',
    describeRoute({
      description: 'Lists web apps for a given enterprise.',
      operationId: 'androidmanagement.enterprises.webApps.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListWebAppsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/webApps',
    describeRoute({
      description: 'Creates a web app.',
      operationId: 'androidmanagement.enterprises.webApps.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebAppSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', WebAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent/webTokens',
    describeRoute({
      description:
        'Creates a web token to access an embeddable managed Google Play web UI for a given enterprise.',
      operationId: 'androidmanagement.enterprises.webTokens.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebTokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
      tags: ['enterprises'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', WebTokenSchema),
    (c) => { throw new Error('Not implemented') },
  )
