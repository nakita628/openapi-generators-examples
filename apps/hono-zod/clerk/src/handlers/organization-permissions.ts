import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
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
    '/organization_permissions',
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the permission.' }),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_permissions/:permission_id',
    sValidator('param', z.object({ permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_permissions/:permission_id',
    sValidator('param', z.object({ permission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_permissions/:permission_id',
    sValidator('param', z.object({ permission_id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
