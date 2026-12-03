import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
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
    '/organization_roles',
    sValidator(
      'json',
      v.strictObject({
        name: v.pipe(v.string(), v.description('The name of the new organization role')),
        key: v.pipe(
          v.string(),
          v.description(
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Array of permission IDs to assign to the role'),
          ),
        ),
        include_in_initial_role_set: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this role should be included in the initial role set'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    sValidator('param', v.object({ organization_role_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    sValidator('param', v.object({ organization_role_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    sValidator('param', v.object({ organization_role_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The new name for the organization role'),
          ),
          key: v.pipe(
            v.nullable(v.string()),
            v.description(
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            ),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('Optional description for the role'),
          ),
          permissions: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', v.object({ organization_role_id: v.string(), permission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator('param', v.object({ organization_role_id: v.string(), permission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
