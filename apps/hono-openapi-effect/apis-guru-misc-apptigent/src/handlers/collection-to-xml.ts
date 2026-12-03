import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../components'

export const collectionToXmlHandler = new Hono().post(
  '/CollectionToXML',
  describeRoute({
    description: 'Convert a collection to an XML string',
    operationId: 'CollectionToXml',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Collections - Collection to XML',
    tags: ['Collections'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCollectionConversionXMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
