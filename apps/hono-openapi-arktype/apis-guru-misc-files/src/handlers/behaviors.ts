import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BehaviorEntitySchema, StatusEntitySchema } from '../components'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    describeRoute({
      description: 'List Behaviors',
      operationId: 'GetBehaviors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BehaviorEntitySchema).array()) } },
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
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'behavior?': 'string',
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
      type({
        'attachment_file?': type('File').describe(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
        behavior: type('string').describe('Behavior type.'),
        'description?': type('string').describe('Description for this behavior.'),
        'name?': type('string').describe('Name for this behavior.'),
        path: type('string').describe('Folder behaviors path.'),
        'value?': type('string').describe(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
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
          content: { 'application/json': { schema: resolver(type(BehaviorEntitySchema).array()) } },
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
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'recursive?': 'string',
        'behavior?': 'string',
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
      type({
        'action?': type('string').describe('action for test body'),
        'body?': type({}).describe('Additional body parameters.'),
        'encoding?': type('string').describe(
          'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        ),
        'headers?': type({}).describe('Additional request headers.'),
        'method?': type('string').describe('HTTP method(GET or POST).'),
        url: type('string').describe('URL for testing the webhook.'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'form',
      type({
        'attachment_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in attachment'),
        'attachment_file?': type('File').describe(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
        'behavior?': type('string').describe('Behavior type.'),
        'description?': type('string').describe('Description for this behavior.'),
        'name?': type('string').describe('Name for this behavior.'),
        'path?': type('string').describe('Folder behaviors path.'),
        'value?': type('string').describe(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
