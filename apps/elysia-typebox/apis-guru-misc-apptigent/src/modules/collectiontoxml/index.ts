import { Elysia } from 'elysia'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../../components/schemas'
import { CollectiontoxmlModel } from './model'

export const collectiontoxml = new Elysia()
  .model({
    InputCollectionConversionXML: InputCollectionConversionXMLSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CollectionToXML', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCollectionConversionXML',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Collections'],
      summary: 'Collections - Collection to XML',
      description: 'Convert a collection to an XML string',
      operationId: 'CollectionToXml',
    },
  })
