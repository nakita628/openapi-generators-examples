import { Elysia } from 'elysia'
import { APISchema, APIsSchema, ApiVersionSchema } from '../../components/schemas'
import { ListJsonModel } from './model'

export const listJson = new Elysia()
  .model({ API: APISchema, APIs: APIsSchema, ApiVersion: ApiVersionSchema })
  .get('/list.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIs' },
    detail: {
      tags: ['APIs'],
      summary: 'List all APIs',
      description:
        'List all APIs in the directory.\nReturns links to the OpenAPI definitions for each API in the directory.\nIf API exist in multiple versions `preferred` one is explicitly marked.\nSome basic info from the OpenAPI definition is cached inside each object.\nThis allows you to generate some simple views without needing to fetch the OpenAPI definition for each API.\n',
      operationId: 'listAPIs',
    },
  })
