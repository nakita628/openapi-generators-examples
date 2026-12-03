import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BehaviorEntitySchema, StatusEntitySchema } from '../components'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    describeRoute({
      description: 'List Behaviors',
      operationId: 'GetBehaviors',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BehaviorEntitySchema)) } },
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
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          behavior: v.string(),
        }),
      ),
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
      v.object({
        attachment_file: v.optional(
          v.pipe(
            v.file(),
            v.description(
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
            ),
          ),
        ),
        behavior: v.pipe(
          v.string(),
          v.description('Behavior type.'),
          v.metadata({ examples: ['webhook'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description for this behavior.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name for this behavior.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        path: v.pipe(v.string(), v.description('Folder behaviors path.')),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            ),
            v.metadata({ examples: ['{"method": "GET"}'] }),
          ),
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
          content: { 'application/json': { schema: resolver(v.array(BehaviorEntitySchema)) } },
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
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          recursive: v.string(),
          behavior: v.string(),
        }),
      ),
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
      v.object({
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('action for test body'),
            v.metadata({ examples: ['test'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional body parameters.'),
            v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
          ),
        ),
        encoding: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
            v.metadata({ examples: ['RAW'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional request headers.'),
            v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP method(GET or POST).'),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('URL for testing the webhook.'),
          v.metadata({ examples: ['https://www.site.com/...'] }),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          attachment_delete: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If true, will delete the file stored in attachment'),
          ),
          attachment_file: v.pipe(
            v.file(),
            v.description(
              'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
            ),
          ),
          behavior: v.pipe(
            v.string(),
            v.description('Behavior type.'),
            v.metadata({ examples: ['webhook'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Description for this behavior.'),
            v.metadata({ examples: ['example'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name for this behavior.'),
            v.metadata({ examples: ['example'] }),
          ),
          path: v.pipe(v.string(), v.description('Folder behaviors path.')),
          value: v.pipe(
            v.string(),
            v.description(
              'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
            ),
            v.metadata({ examples: ['{"method": "GET"}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
