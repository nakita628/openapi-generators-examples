import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

export const configurationsHandler = new Hono().get(
  '/configurations/',
  describeRoute({
    operationId: 'configurations_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(
              Schema.toStandardSchemaV1(PaginatedConfigurationSerializerV2ListSchema),
            ),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(
              Schema.toStandardSchemaV1(PaginatedConfigurationSerializerV2ListSchema),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['configurations'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cursor: Schema.optionalKey(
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
        format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
        page_size: Schema.optionalKey(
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
  (c) => { throw new Error('Not implemented') },
)
