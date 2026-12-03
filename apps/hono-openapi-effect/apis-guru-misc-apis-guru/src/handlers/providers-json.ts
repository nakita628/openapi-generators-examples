import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const providersJsonHandler = new Hono().get(
  '/providers.json',
  describeRoute({
    description: 'List all the providers in the directory\n',
    operationId: 'getProviders',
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
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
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
    summary: 'List all providers',
    tags: ['APIs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
