import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationRolesHandler = new Hono()
  .get(
    '/organization_roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the new organization role' }),
            key: Schema.String.annotate({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional description for the role',
              }),
            ),
            permissions: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Array of permission IDs to assign to the role',
              }),
            ),
            include_in_initial_role_set: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether this role should be included in the initial role set',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'key', 'description', 'permissions', 'include_in_initial_role_set'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization_roles/:organization_role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organization_roles/:organization_role_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_role_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The new name for the organization role',
            }),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional description for the role',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization_roles/:organization_role_id/permissions/:permission_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_role_id: Schema.String, permission_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
