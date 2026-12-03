import { Elysia, t } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonErrorResponseBaseSchema,
  CommonStringOrStringArraySchema,
  CommonTDocumentSchema,
} from '../../components/schemas'
import { SourceModel } from './model'

export const source = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonErrorResponseBase: CommonErrorResponseBaseSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonTDocument: CommonTDocumentSchema,
  })
  .get('/:alias/_source/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourceModel.getSource0Params,
    query: SourceModel.getSource0Query,
    response: { 200: 'CommonTDocument', 404: 'CommonErrorResponseBase' },
    detail: {
      tags: [],
      description: 'Returns the source of a document.',
      operationId: 'get_source.0',
    },
  })
  .head('/:alias/_source/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourceModel.existsSource0Params,
    query: SourceModel.existsSource0Query,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Returns information about whether a document source exists in an index.',
      operationId: 'exists_source.0',
    },
  })
