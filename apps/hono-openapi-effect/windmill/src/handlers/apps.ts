import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const appsHandler = new Hono()
  .get(
    '/apps/hub/list',
    describeRoute({
      summary: 'list all hub apps',
      operationId: 'listHubApps',
      tags: ['app'],
      responses: {
        '200': {
          description: 'hub apps list',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    apps: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number,
                          app_id: Schema.Number,
                          summary: Schema.String,
                          apps: Schema.Array(Schema.String),
                          approved: Schema.Boolean,
                          votes: Schema.Number,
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/hub/get/:id',
    describeRoute({
      summary: 'get hub app by id',
      operationId: 'getHubAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    app: Schema.Struct({ summary: Schema.String, value: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/hub/get_raw/:id',
    describeRoute({
      summary: 'get hub raw app by id',
      operationId: 'getHubRawAppById',
      tags: ['app'],
      responses: {
        '200': {
          description: 'raw app',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    app: Schema.Struct({ summary: Schema.String, value: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
