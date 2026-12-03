import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BatchUpdateFormRequestSchema,
  BatchUpdateFormResponseSchema,
  CreateWatchRequestSchema,
  EmptySchema,
  FormSchema,
  FormResponseSchema,
  ListFormResponsesResponseSchema,
  ListWatchesResponseSchema,
  RenewWatchRequestSchema,
  WatchSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/forms',
    describeRoute({
      description:
        'Create a new form using the title given in the provided form message in the request. *Important:* Only the form.info.title and form.info.document_title fields are copied to the new form. All other fields including the form description, items and settings are disallowed. To create a new form and add items, you must first call forms.create to create an empty form with a title and (optional) document title, and then call forms.update to add the items.',
      operationId: 'forms.forms.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
      ],
      tags: ['forms'],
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
      }),
    ),
    validator('json', FormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/forms/:formId',
    describeRoute({
      description: 'Get a form.',
      operationId: 'forms.forms.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string() })),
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
  .get(
    '/v1/forms/:formId/responses',
    describeRoute({
      description: "List a form's responses.",
      operationId: 'forms.forms.responses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListFormResponsesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string() })),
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
  .get(
    '/v1/forms/:formId/responses/:responseId',
    describeRoute({
      description: 'Get one response from the form.',
      operationId: 'forms.forms.responses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string(), responseId: z.string() })),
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
  .get(
    '/v1/forms/:formId/watches',
    describeRoute({
      description:
        'Return a list of the watches owned by the invoking project. The maximum number of watches is two: For each invoker, the limit is one for each event type per form.',
      operationId: 'forms.forms.watches.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListWatchesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string() })),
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
    '/v1/forms/:formId/watches',
    describeRoute({
      description:
        'Create a new watch. If a watch ID is provided, it must be unused. For each invoking project, the per form limit is one watch per Watch.EventType. A watch expires seven days after it is created (see Watch.expire_time).',
      operationId: 'forms.forms.watches.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WatchSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string() })),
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
    validator('json', CreateWatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/forms/:formId/watches/:watchId',
    describeRoute({
      description: 'Delete a watch.',
      operationId: 'forms.forms.watches.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string(), watchId: z.string() })),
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
    '/v1/forms/:formId/watches/:watchId:renew',
    describeRoute({
      description:
        'Renew an existing watch for seven days. The state of the watch after renewal is `ACTIVE`, and the `expire_time` is seven days from the renewal. Renewing a watch in an error state (e.g. `SUSPENDED`) succeeds if the error is no longer present, but fail otherwise. After a watch has expired, RenewWatch returns `NOT_FOUND`.',
      operationId: 'forms.forms.watches.renew',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WatchSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string(), watchId: z.string() })),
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
    validator('json', RenewWatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forms/:formId:batchUpdate',
    describeRoute({
      description: 'Change the form with a batch of updates.',
      operationId: 'forms.forms.batchUpdate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchUpdateFormResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
      ],
      tags: ['forms'],
    }),
    validator('param', z.object({ formId: z.string() })),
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
    validator('json', BatchUpdateFormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
