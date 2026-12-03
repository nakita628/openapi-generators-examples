import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1DefineCertificateRequestSchema,
  GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
  GoogleChromePolicyVersionsV1DefineNetworkRequestSchema,
  GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
  GoogleChromePolicyVersionsV1PolicySchemaSchema,
  GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema,
  GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ResolveRequestSchema,
  GoogleChromePolicyVersionsV1ResolveResponseSchema,
  GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/:customer/policies/files:uploadPolicyFile',
    describeRoute({
      description:
        'Creates an enterprise file from the content provided by user. Returns a public download url for end user.',
      operationId: 'chromepolicy.media.upload',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['media'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/groups:batchDelete',
    describeRoute({
      description:
        'Delete multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.batchDelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/groups:batchModify',
    describeRoute({
      description:
        'Modify multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.batchModify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/groups:listGroupPriorityOrdering',
    describeRoute({
      description:
        'Retrieve a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.listGroupPriorityOrdering',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/groups:updateGroupPriorityOrdering',
    describeRoute({
      description:
        'Update a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.updateGroupPriorityOrdering',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/networks:defineCertificate',
    describeRoute({
      description: 'Creates a certificate at a specified OU for a customer.',
      operationId: 'chromepolicy.customers.policies.networks.defineCertificate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1DefineCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/networks:defineNetwork',
    describeRoute({
      description: 'Define a new network.',
      operationId: 'chromepolicy.customers.policies.networks.defineNetwork',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1DefineNetworkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/networks:removeCertificate',
    describeRoute({
      description: 'Remove an existing certificate by guid.',
      operationId: 'chromepolicy.customers.policies.networks.removeCertificate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/networks:removeNetwork',
    describeRoute({
      description: 'Remove an existing network by guid.',
      operationId: 'chromepolicy.customers.policies.networks.removeNetwork',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/orgunits:batchInherit',
    describeRoute({
      description:
        'Modify multiple policy values that are applied to a specific org unit so that they now inherit the value from a parent (if applicable). All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.orgunits.batchInherit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies/orgunits:batchModify',
    describeRoute({
      description:
        'Modify multiple policy values that are applied to a specific org unit. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.orgunits.batchModify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:customer/policies:resolve',
    describeRoute({
      description:
        'Gets the resolved policy values for a list of policies that match a search query.',
      operationId: 'chromepolicy.customers.policies.resolve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1ResolveResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customer: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleChromePolicyVersionsV1ResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Get a specific policy schema for a customer by its resource name.',
      operationId: 'chromepolicy.customers.policySchemas.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1PolicySchemaSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/policySchemas',
    describeRoute({
      description:
        'Gets a list of policy schemas that match a specified filter value for a given customer.',
      operationId: 'chromepolicy.customers.policySchemas.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
