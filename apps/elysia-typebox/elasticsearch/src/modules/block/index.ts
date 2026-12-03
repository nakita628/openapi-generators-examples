import { Elysia } from 'elysia'
import {
  TypesErrorCauseSchema,
  TypesIndexNameSchema,
  IndicesAddBlockAddIndicesBlockStatusSchema,
  IndicesRemoveBlockRemoveIndicesBlockStatusSchema,
} from '../../components/schemas'
import { BlockModel } from './model'

export const block = new Elysia()
  .model({
    TypesErrorCause: TypesErrorCauseSchema,
    TypesIndexName: TypesIndexNameSchema,
    IndicesAddBlockAddIndicesBlockStatus: IndicesAddBlockAddIndicesBlockStatusSchema,
    IndicesRemoveBlockRemoveIndicesBlockStatus: IndicesRemoveBlockRemoveIndicesBlockStatusSchema,
  })
  .put('/:alias/_block/:block', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlockModel.indicesAddBlockParams,
    query: BlockModel.indicesAddBlockQuery,
    response: { 200: BlockModel.indicesAddBlockResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Add an index block',
      description:
        'Add an index block to an index.\nIndex blocks limit the operations allowed on an index by blocking specific operation types.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-add-block',
    },
  })
  .delete('/:alias/_block/:block', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlockModel.indicesRemoveBlockParams,
    query: BlockModel.indicesRemoveBlockQuery,
    response: { 200: BlockModel.indicesRemoveBlockResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Remove an index block',
      description:
        'Remove an index block from an index.\nIndex blocks limit the operations allowed on an index by blocking specific operation types.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
      operationId: 'indices-remove-block',
    },
  })
