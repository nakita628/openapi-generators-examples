import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchInputTeamMemberAssignmentSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/teams/2026-09',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09',
    sValidator('json', Schema.toStandardSchemaV1(TeamCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TeamMemberAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputTeamMemberAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['DEFAULT', 'EXTRA'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('DEFAULT')))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
