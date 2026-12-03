import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const logsHandler = new Hono()
  .get(
    '/logs/drains',
    describeRoute({
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/drains/:drainId',
    describeRoute({
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ drainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-chunked/:appId',
    describeRoute({
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-socket/:appId',
    describeRoute({
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          deployment_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId',
    describeRoute({
      description: 'Fetch the logs for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32()),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          deployment_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains',
    describeRoute({
      description: 'Fetch the logs drains for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/:appId/drains',
    describeRoute({
      description: 'Add a log drain for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Fetch the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Delete the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/sse',
    describeRoute({
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
