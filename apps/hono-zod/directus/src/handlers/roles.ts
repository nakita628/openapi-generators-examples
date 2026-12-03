import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rolesHandler = new Hono()
  .get(
    '/roles',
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
    '/roles',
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
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the role.', examples: ['Interns'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/roles', (c) => { throw new Error('Not implemented') })
  .patch(
    '/roles',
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
            description: z
              .string()
              .meta({ description: 'Description of the role.' })
              .exactOptional(),
            enforce_tfa: z
              .boolean()
              .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
              .exactOptional(),
            external_id: z
              .string()
              .meta({ description: 'ID used with external services in SCIM.' })
              .exactOptional(),
            ip_access: z
              .array(z.string())
              .meta({
                description:
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
              })
              .exactOptional(),
            module_listing: z
              .string()
              .meta({ description: 'Custom override for the admin app module bar navigation.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the role.', examples: ['Interns'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
    '/roles/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
