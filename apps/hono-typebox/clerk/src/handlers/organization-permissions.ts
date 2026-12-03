import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationPermissionsHandler = new Hono()
  .get(
    '/organization_permissions',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_permissions',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The name of the permission.' }),
        key: Type.String({
          description:
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
        }),
        description: Type.Optional(
          Type.String({ description: 'A description of the permission.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_permissions/:permission_id',
    tbValidator('param', Type.Object({ permission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_permissions/:permission_id',
    tbValidator('param', Type.Object({ permission_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_permissions/:permission_id',
    tbValidator('param', Type.Object({ permission_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'The name of the permission.' })),
        key: Type.Optional(
          Type.String({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
        ),
        description: Type.Optional(
          Type.String({ description: 'A description of the permission.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
