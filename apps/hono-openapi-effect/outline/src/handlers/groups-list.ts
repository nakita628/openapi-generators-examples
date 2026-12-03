import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  SortingSchema,
  GroupSchema,
  PolicySchema,
  GroupMembershipSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all groups',
    description:
      'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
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
                      groups: Schema.optionalKey(Schema.Array(GroupSchema)),
                      groupMemberships: Schema.optionalKey(
                        Schema.Array(GroupMembershipSchema).annotate({
                          description:
                            'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                        }),
                      ),
                    }),
                  ),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                  pagination: Schema.optionalKey(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsList',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to groups including a specific user',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to groups matching an external ID',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to groups matching a search query',
            }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
