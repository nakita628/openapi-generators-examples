import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetLastBlockNumberSchema } from '../components'

export const getLastBlockNumberHandler = new Hono().post(
  '/getLastBlockNumber',
  describeRoute({
    deprecated: false,
    description: 'Returns the block number of the last mined ethereum block.',
    operationId: 'getLastBlockNumber',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { blocknumber: 10892021, ok: true },
            schema: resolver(Schema.toStandardSchemaV1(GetLastBlockNumberSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getLastBlockNumber',
    tags: ['Info Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
