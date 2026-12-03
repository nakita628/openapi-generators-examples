import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/statistics.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statistics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statistics.telemetry',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.Array(
            Schema.Struct({
              eventName: Schema.Literals(['slashCommandsStats', 'updateCounter']).annotate({
                description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                jsonSchemaExamples: ['slashCommandsStats'],
              }),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  jsonSchemaExamples: [1759920000000],
                }),
              ),
              command: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  jsonSchemaExamples: ['jitsi'],
                }),
              ),
              settingsId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  jsonSchemaExamples: ['Engagement_Dashboard_Load_Count'],
                }),
              ),
            }),
          ).annotate({
            description: 'The list of telemetry events to send. Each event is an object.',
            jsonSchemaExamples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/new-users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/active-users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/messages-sent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/origin',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/channels/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          count: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
