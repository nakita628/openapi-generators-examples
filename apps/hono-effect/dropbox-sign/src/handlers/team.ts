import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TeamAddMemberRequestSchema,
  TeamCreateRequestSchema,
  TeamRemoveMemberRequestSchema,
  TeamSettingsUpdateRequestSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const teamHandler = new Hono()
  .put(
    '/team/add_member',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamAddMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/create',
    sValidator('json', Schema.toStandardSchemaV1(TeamCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/team/destroy', (c) => { throw new Error('Not implemented') })
  .get('/team', (c) => { throw new Error('Not implemented') })
  .put('/team', sValidator('json', Schema.toStandardSchemaV1(TeamUpdateRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/invites',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_address: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/members/:team_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/remove_member',
    sValidator('json', Schema.toStandardSchemaV1(TeamRemoveMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/sub_teams/:team_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
