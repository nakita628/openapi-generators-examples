import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { HubScriptKindSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/hub/get/:path',
    describeRoute({
      summary: 'get hub script content by path',
      operationId: 'getHubScriptContentByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/get_full/:path',
    describeRoute({
      summary: 'get full hub script by path',
      operationId: 'getHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    content: Schema.String,
                    lockfile: Schema.optionalKey(Schema.String),
                    schema: Schema.optionalKey(Schema.Unknown),
                    language: Schema.String,
                    summary: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/pick/:path',
    describeRoute({
      summary: 'record hub script pick',
      operationId: 'pickHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script pick recorded',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/top',
    describeRoute({
      summary: 'get top hub scripts',
      operationId: 'getTopHubScripts',
      tags: ['script'],
      responses: {
        '200': {
          description: 'hub scripts list',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    asks: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number,
                          ask_id: Schema.Number,
                          summary: Schema.String,
                          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          app: Schema.String,
                          version_id: Schema.Number,
                          kind: HubScriptKindSchema,
                          votes: Schema.Number,
                          views: Schema.Number,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          app: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
