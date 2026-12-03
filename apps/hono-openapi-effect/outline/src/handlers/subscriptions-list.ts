import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  PolicySchema,
  SubscriptionSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'List subscriptions',
    description: "List the authenticated user's subscriptions for a given document or collection.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
                  pagination: Schema.optionalKey(PaginationSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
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
    operationId: 'subscriptionsList',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = Schema.Struct({
          event: Schema.Literal('documents').annotate({
            description: 'The type of event that is subscribed to.',
          }),
          documentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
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
