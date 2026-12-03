import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../components'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  describeRoute({
    description: 'Convert a collection to an XML string',
    operationId: 'CollectionToXml',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Collection to XML',
    tags: ['Collections'],
  }),
  validator('json', InputCollectionConversionXMLSchema),
  (c) => { throw new Error('Not implemented') },
)
