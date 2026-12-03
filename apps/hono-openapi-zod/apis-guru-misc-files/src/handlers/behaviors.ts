import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BehaviorEntitySchema, StatusEntitySchema } from '../components'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    describeRoute({
      description: 'List Behaviors',
      operationId: 'GetBehaviors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(BehaviorEntitySchema)) } },
          description: 'A list of Behaviors objects.',
          'x-ms-summary': 'A list of Behaviors objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Behaviors',
      tags: ['behaviors'],
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        behavior: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors',
    describeRoute({
      description: 'Create Behavior',
      operationId: 'PostBehaviors',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BehaviorEntitySchema) } },
          description: 'The Behaviors object.',
          'x-ms-summary': 'The Behaviors object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Behavior',
      tags: ['behaviors'],
    }),
    validator(
      'form',
      z.object({
        attachment_file: z
          .file()
          .meta({
            description:
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
          })
          .exactOptional(),
        behavior: z.string().meta({ description: 'Behavior type.', examples: ['webhook'] }),
        description: z
          .string()
          .meta({ description: 'Description for this behavior.', examples: ['example'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for this behavior.', examples: ['example'] })
          .exactOptional(),
        path: z.string().meta({ description: 'Folder behaviors path.' }),
        value: z
          .string()
          .meta({
            description:
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            examples: ['{"method": "GET"}'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/folders/:path',
    describeRoute({
      description: 'List Behaviors by path',
      operationId: 'BehaviorListForPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(BehaviorEntitySchema)) } },
          description: 'A list of Behaviors objects.',
          'x-ms-summary': 'A list of Behaviors objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Behaviors by path',
      tags: ['behaviors'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        recursive: z.string().exactOptional(),
        behavior: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors/webhook/test',
    describeRoute({
      description: 'Test webhook.',
      operationId: 'PostBehaviorsWebhookTest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusEntitySchema) } },
          description: 'The Behaviors object.',
          'x-ms-summary': 'The Behaviors object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Test webhook.',
      tags: ['behaviors'],
    }),
    validator(
      'form',
      z.object({
        action: z
          .string()
          .meta({ description: 'action for test body', examples: ['test'] })
          .exactOptional(),
        body: z
          .object({})
          .meta({
            description: 'Additional body parameters.',
            examples: [{ 'test-param': 'testvalue' }],
          })
          .exactOptional(),
        encoding: z
          .string()
          .meta({
            description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
            examples: ['RAW'],
          })
          .exactOptional(),
        headers: z
          .object({})
          .meta({
            description: 'Additional request headers.',
            examples: [{ 'x-test-header': 'testvalue' }],
          })
          .exactOptional(),
        method: z
          .string()
          .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL for testing the webhook.',
            examples: ['https://www.site.com/...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/:id',
    describeRoute({
      description: 'Show Behavior',
      operationId: 'GetBehaviorsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BehaviorEntitySchema) } },
          description: 'The Behaviors object.',
          'x-ms-summary': 'The Behaviors object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Behavior',
      tags: ['behaviors'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/behaviors/:id',
    describeRoute({
      description: 'Delete Behavior',
      operationId: 'DeleteBehaviorsId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Behavior',
      tags: ['behaviors'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/behaviors/:id',
    describeRoute({
      description: 'Update Behavior',
      operationId: 'PatchBehaviorsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BehaviorEntitySchema) } },
          description: 'The Behaviors object.',
          'x-ms-summary': 'The Behaviors object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Behavior',
      tags: ['behaviors'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        attachment_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in attachment' })
          .exactOptional(),
        attachment_file: z
          .file()
          .meta({
            description:
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
          })
          .exactOptional(),
        behavior: z
          .string()
          .meta({ description: 'Behavior type.', examples: ['webhook'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description for this behavior.', examples: ['example'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for this behavior.', examples: ['example'] })
          .exactOptional(),
        path: z.string().meta({ description: 'Folder behaviors path.' }).exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            examples: ['{"method": "GET"}'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
