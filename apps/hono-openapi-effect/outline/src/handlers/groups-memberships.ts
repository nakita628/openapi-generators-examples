import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  UserSchema,
  GroupMembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all group members',
    description: 'List and filter all the members in a group.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      users: Schema.optionalKey(Schema.Array(UserSchema)),
                      groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
                    }),
                  ),
                  pagination: Schema.optionalKey(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsMemberships',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = Schema.Struct({
          id: Schema.String.annotate({
            description: 'Group id',
            jsonSchemaExamples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'],
          }),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter memberships by user names',
              jsonSchemaExamples: ['jenny'],
            }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
