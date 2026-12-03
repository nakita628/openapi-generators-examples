import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { OffsetSchema, SalesLineSchema } from '../components'

export const anythingHandler = new Hono()
  .get(
    '/anything',
    describeRoute({
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dateTime: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    offsetAfter: Schema.optionalKey(OffsetSchema),
                    offsetBefore: Schema.optionalKey(OffsetSchema),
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
  .put(
    '/anything',
    describeRoute({
      description:
        'This operation is different because it has a circular ref array as a parameter and in its response, but not its request body.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SalesLineSchema))),
            },
          },
        },
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SalesLineSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    stock: Schema.optionalKey(
                      Schema.Struct({
                        test_param: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(Schema.Array(SalesLineSchema)),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ circular: Schema.optionalKey(OffsetSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
