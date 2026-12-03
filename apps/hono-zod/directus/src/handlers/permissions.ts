import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    sValidator(
      'json',
      z.object({
        collection: z
          .string()
          .meta({
            description: 'What collection this permission applies to.',
            examples: ['customers'],
          })
          .exactOptional(),
        comment: z
          .enum(['none', 'create', 'update', 'full'])
          .meta({ description: 'If the user can post comments.' })
          .exactOptional(),
        create: z
          .enum(['none', 'full'])
          .meta({ description: 'If the user can create items.' })
          .exactOptional(),
        delete: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        explain: z
          .enum(['none', 'create', 'update', 'always'])
          .meta({
            description: 'If the user is required to leave a comment explaining what was changed.',
          })
          .exactOptional(),
        read: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can read items.' })
          .exactOptional(),
        role: z
          .int()
          .meta({
            description: 'Unique identifier of the role this permission applies to.',
            examples: [3],
          })
          .exactOptional(),
        read_field_blacklist: z
          .array(z.string())
          .meta({
            description: 'Explicitly denies read access for specific fields.',
            examples: [['featured_image']],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'What status this permission applies to.' })
          .exactOptional(),
        status_blacklist: z
          .array(z.string())
          .meta({ description: 'Explicitly denies specific statuses to be used.' })
          .exactOptional(),
        update: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        write_field_blacklist: z
          .array(z.string())
          .meta({ description: 'Explicitly denies write access for specific fields.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/permissions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/permissions',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'What collection this permission applies to.',
                examples: ['customers'],
              })
              .exactOptional(),
            comment: z
              .enum(['none', 'create', 'update', 'full'])
              .meta({ description: 'If the user can post comments.' })
              .exactOptional(),
            create: z
              .enum(['none', 'full'])
              .meta({ description: 'If the user can create items.' })
              .exactOptional(),
            delete: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can update items.' })
              .exactOptional(),
            explain: z
              .enum(['none', 'create', 'update', 'always'])
              .meta({
                description:
                  'If the user is required to leave a comment explaining what was changed.',
              })
              .exactOptional(),
            read: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can read items.' })
              .exactOptional(),
            role: z
              .int()
              .meta({
                description: 'Unique identifier of the role this permission applies to.',
                examples: [3],
              })
              .exactOptional(),
            read_field_blacklist: z
              .array(z.string())
              .meta({
                description: 'Explicitly denies read access for specific fields.',
                examples: [['featured_image']],
              })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: 'What status this permission applies to.' })
              .exactOptional(),
            status_blacklist: z
              .array(z.string())
              .meta({ description: 'Explicitly denies specific statuses to be used.' })
              .exactOptional(),
            update: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can update items.' })
              .exactOptional(),
            write_field_blacklist: z
              .array(z.string())
              .meta({ description: 'Explicitly denies write access for specific fields.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/permissions/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/permissions/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permissions/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        collection: z
          .object({})
          .meta({ description: 'What collection this permission applies to.' })
          .exactOptional(),
        comment: z
          .enum(['none', 'create', 'update'])
          .meta({ description: 'If the user can post comments. `full`.' })
          .exactOptional(),
        create: z
          .enum(['none', 'full'])
          .meta({ description: 'If the user can create items.' })
          .exactOptional(),
        delete: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        explain: z
          .enum(['none', 'create', 'update', 'always'])
          .meta({
            description: 'If the user is required to leave a comment explaining what was changed.',
          })
          .exactOptional(),
        read: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can read items.' })
          .exactOptional(),
        read_field_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies read access for specific fields.' })
          .exactOptional(),
        role: z
          .object({})
          .meta({ description: 'Unique identifier of the role this permission applies to.' })
          .exactOptional(),
        status: z
          .object({})
          .meta({ description: 'What status this permission applies to.' })
          .exactOptional(),
        status_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies specific statuses to be used.' })
          .exactOptional(),
        update: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        write_field_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies write access for specific fields.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
