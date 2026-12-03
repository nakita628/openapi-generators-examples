import { Elysia } from 'elysia'
import {
  DirectoryListSchema,
  JsonSchemaSchema,
  RestDescriptionSchema,
  RestMethodSchema,
  RestResourceSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    DirectoryList: DirectoryListSchema,
    JsonSchema: JsonSchemaSchema,
    RestDescription: RestDescriptionSchema,
    RestMethod: RestMethodSchema,
    RestResource: RestResourceSchema,
  })
  .get('/apis', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.discoveryApisListQuery,
    response: { 200: 'DirectoryList' },
    detail: {
      tags: ['apis'],
      description: 'Retrieve the list of APIs supported at this endpoint.',
      operationId: 'discovery.apis.list',
    },
  })
  .get('/apis/:api/:version/rest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.discoveryApisGetRestParams,
    query: ApisModel.discoveryApisGetRestQuery,
    response: { 200: 'RestDescription' },
    detail: {
      tags: ['apis'],
      description: 'Retrieve the description of a particular version of an api.',
      operationId: 'discovery.apis.getRest',
    },
  })
