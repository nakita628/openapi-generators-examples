import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles',
    sValidator(
      'json',
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new organization role' }),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of permission IDs to assign to the role' })
          .exactOptional(),
        include_in_initial_role_set: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this role should be included in the initial role set' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    sValidator('param', z.object({ organization_role_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    sValidator('param', z.object({ organization_role_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    sValidator('param', z.object({ organization_role_id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name for the organization role' })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', z.object({ organization_role_id: z.string(), permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', z.object({ organization_role_id: z.string(), permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
