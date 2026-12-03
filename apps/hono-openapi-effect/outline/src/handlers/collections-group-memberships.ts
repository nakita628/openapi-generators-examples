import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PermissionSchema,
  PaginationSchema,
  GroupSchema,
  CollectionGroupMembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collection group members',
    description:
      'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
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
                      collectionGroupMemberships: Schema.optionalKey(
                        Schema.Array(CollectionGroupMembershipSchema),
                      ),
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
    operationId: 'collectionsGroupMemberships',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the collection',
          }),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter memberships by group names',
              jsonSchemaExamples: ['developers'],
            }),
          ),
          permission: Schema.optionalKey(PermissionSchema),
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
