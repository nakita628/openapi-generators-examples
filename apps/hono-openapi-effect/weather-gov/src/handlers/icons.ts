import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BinaryFileSchema, JsonLdContextSchema, ErrorResponse } from '../components'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'icons',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(BinaryFileSchema)) },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ set: Schema.String, timeOfDay: Schema.String, first: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['small', 'medium', 'large']),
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(10),
                  Schema.isLessThanOrEqualTo(500),
                ),
            ]),
          ),
          fontsize: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(24),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'iconsDualCondition',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(BinaryFileSchema)) },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set: Schema.String,
          timeOfDay: Schema.String,
          first: Schema.String,
          second: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['small', 'medium', 'large']),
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
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(10),
                  Schema.isLessThanOrEqualTo(500),
                ),
            ]),
          ),
          fontsize: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(24),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons',
    describeRoute({
      description:
        'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
      operationId: 'icons_summary',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      '@context': Schema.optionalKey(JsonLdContextSchema),
                      icons: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(Schema.Struct({ description: Schema.String }), [
                          Schema.Record(Schema.String, Schema.Unknown),
                        ]).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['description'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['@context', 'icons'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
