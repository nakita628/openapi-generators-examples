import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIsSchema } from '../components'

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  describeRoute({
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
    operationId: 'getProvider',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIsSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'List all APIs for a particular provider',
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
