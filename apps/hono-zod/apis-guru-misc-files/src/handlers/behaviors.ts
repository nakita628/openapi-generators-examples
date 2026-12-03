import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
