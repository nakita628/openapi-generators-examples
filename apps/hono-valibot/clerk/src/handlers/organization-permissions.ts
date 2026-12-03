import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_permissions',
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the permission.')),
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_permissions/:permission_id',
    sValidator('param', v.object({ permission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_permissions/:permission_id',
    sValidator('param', v.object({ permission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_permissions/:permission_id',
    sValidator('param', v.object({ permission_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the permission.')),
          key: v.pipe(
            v.string(),
            v.description(
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            ),
          ),
          description: v.pipe(v.string(), v.description('A description of the permission.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
