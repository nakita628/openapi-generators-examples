import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ path: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
