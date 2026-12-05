import { Elysia, t } from 'elysia'
import { AliasSchema, MetadataSchema, RefgetServiceInfoSchema } from '../../components/schemas'
import { SequenceModel } from './model'

export const sequence = new Elysia()
  .model({
    Alias: AliasSchema,
    Metadata: MetadataSchema,
    RefgetServiceInfo: RefgetServiceInfoSchema,
  })
  .get('/sequence/service-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RefgetServiceInfo', 415: t.Void() },
    detail: {
      tags: ['Other'],
      summary: 'Retrieve a summary of features this API deployment supports',
      operationId: 'serviceInfo',
    },
  })
  .get('/sequence/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SequenceModel.sequenceParams,
    query: SequenceModel.sequenceQuery,
    headers: SequenceModel.sequenceHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      302: t.Void(),
      303: t.Void(),
      307: t.Void(),
      400: t.Void(),
      404: t.Void(),
      415: t.Void(),
      416: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: ['Sequence'],
      summary: 'Get a sequence from a hash',
      description: 'Retrieve a reference sequence using a hash function\n',
      operationId: 'sequence',
    },
  })
  .get('/sequence/:id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: SequenceModel.metadataParams,
    response: { 200: 'Metadata', 404: t.Void(), 415: t.Void() },
    detail: {
      tags: ['Metadata'],
      summary: 'Get reference metadata from a hash',
      description: 'Retrieve a metadata about a reference sequence using a hash identifier',
      operationId: 'metadata',
    },
  })
