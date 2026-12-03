import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CreateAgentRunRequestSchema, AgentRunIdSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            AgentRunIdSchema.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(
            Schema.Literals(['application/json', 'text/event-stream']).annotate({
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'exa-beta': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated beta feature tokens for opting into experimental features.',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAgentRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/runs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(
            Schema.Literals(['application/json', 'text/event-stream']).annotate({
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'last-event-id': Schema.optionalKey(
            Schema.String.annotate({
              description: 'For SSE replay, return only events after this event ID.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
