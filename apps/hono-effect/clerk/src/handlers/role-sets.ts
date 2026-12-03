import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ReassignmentMappingsSchema } from '../components'

export const roleSetsHandler = new Hono()
  .get(
    '/role_sets',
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
    '/role_sets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the new role set' }),
            key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional description for the role set',
              }),
            ),
            default_role_key: Schema.String.annotate({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
            }),
            creator_role_key: Schema.String.annotate({
              description:
                'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
            }),
            type: Schema.optionalKey(
              Schema.Literals(['initial', 'custom']).annotate({
                description:
                  'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
              }),
            ),
            roles: Schema.Array(Schema.String).annotate({
              description:
                'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'key',
                'description',
                'default_role_key',
                'creator_role_key',
                'type',
                'roles',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/role_sets/:role_set_key_or_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/role_sets/:role_set_key_or_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The new name for the role set' }),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional description for the role set',
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('initial')).annotate({
              description:
                'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
            }),
          ),
          default_role_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
            }),
          ),
          creator_role_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest_role_set_key: Schema.String.annotate({
            description: 'The key of the destination role set',
          }),
          reassignment_mappings: Schema.optionalKey(
            ReassignmentMappingsSchema.annotate({
              description:
                'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_keys: Schema.Array(Schema.String).annotate({
            description:
              'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          }),
          default_role_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optionally update the default role to one of the newly added roles.',
            }),
          ),
          creator_role_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optionally update the creator role to one of the newly added roles.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/role_sets/:role_set_key_or_id/roles/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ role_set_key_or_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_key: Schema.String.annotate({
            description: 'The key of the role to remove from the role set',
          }),
          to_role_key: Schema.String.annotate({
            description: 'The key of the role to reassign members to',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
