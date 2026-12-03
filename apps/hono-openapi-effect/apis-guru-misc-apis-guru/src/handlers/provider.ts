import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  describeRoute({
    description: 'List all serviceNames in the directory for a particular providerName\n',
    operationId: 'getServices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                      ),
                    ).check(Schema.isMinLength(1)),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all serviceNames for a particular provider',
    tags: ['APIs'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
