import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  SortingSchema,
  EventSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const eventsListHandler = new Hono().post(
  '/events.list',
  describeRoute({
    tags: ['Events'],
    summary: 'List all events',
    description: 'Events are an audit trail of important events that happen in the knowledge base.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(EventSchema)),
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
    operationId: 'eventsList',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
            }),
          ),
          actorId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to events performed by the selected user',
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to events performed in the selected document',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to events performed in the selected collection',
            }),
          ),
          auditLog: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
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
