import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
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
    '/organization_roles',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the new organization role' }),
          key: Type.String({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          }),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'Optional description for the role' }),
              Type.Null(),
            ]),
          ),
          permissions: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Array of permission IDs to assign to the role',
              }),
              Type.Null(),
            ]),
          ),
          include_in_initial_role_set: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'Whether this role should be included in the initial role set',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    tbValidator('param', Type.Object({ organization_role_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    tbValidator('param', Type.Object({ organization_role_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    tbValidator('param', Type.Object({ organization_role_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'The new name for the organization role' }),
            Type.Null(),
          ]),
        ),
        key: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'Optional description for the role' }),
            Type.Null(),
          ]),
        ),
        permissions: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    tbValidator(
      'param',
      Type.Object({ organization_role_id: Type.String(), permission_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    tbValidator(
      'param',
      Type.Object({ organization_role_id: Type.String(), permission_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
