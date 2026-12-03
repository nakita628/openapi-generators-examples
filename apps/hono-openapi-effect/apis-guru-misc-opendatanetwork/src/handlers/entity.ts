import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    describeRoute({
      description: '',
      operationId: 'Get Entities',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    entities: [{ id: '0400000US53', name: 'Washington', type: 'region.state' }],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Entities',
      tags: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.optionalKey(Schema.String),
          entity_name: Schema.optionalKey(Schema.String),
          entity_type: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    describeRoute({
      description: '',
      operationId: 'Find the relatives of an entity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    relatives: [
                      {
                        entities: [
                          { id: '0300000US9', name: 'Pacific Division', type: 'region.division' },
                        ],
                        type: 'region.division',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Find the relatives of an entity',
      tags: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ relation: Schema.Literals(['parent', 'child', 'sibling', 'peer']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String,
          variable_id: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
