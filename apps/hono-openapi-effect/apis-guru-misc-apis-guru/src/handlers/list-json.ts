import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { APIsSchema } from '../components'

export const listJsonHandler = new Hono().get(
  '/list.json',
  describeRoute({
    description:
      'List all APIs in the directory.\nReturns links to the OpenAPI definitions for each API in the directory.\nIf API exist in multiple versions `preferred` one is explicitly marked.\nSome basic info from the OpenAPI definition is cached inside each object.\nThis allows you to generate some simple views without needing to fetch the OpenAPI definition for each API.\n',
    operationId: 'listAPIs',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIsSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'List all APIs',
    tags: ['APIs'],
  }),
  (c) => { throw new Error('Not implemented') },
)
