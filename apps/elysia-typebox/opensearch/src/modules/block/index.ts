import { Elysia } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonIndexNameSchema,
  IndicesAddBlockIndicesBlockStatusSchema,
} from '../../components/schemas'
import { BlockModel } from './model'

export const block = new Elysia()
  .model({
    CommonAcknowledgedResponseBase: CommonAcknowledgedResponseBaseSchema,
    CommonIndexName: CommonIndexNameSchema,
    IndicesAddBlockIndicesBlockStatus: IndicesAddBlockIndicesBlockStatusSchema,
  })
  .put('/:alias/_block/:block', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BlockModel.indicesAddBlock0Params,
    query: BlockModel.indicesAddBlock0Query,
    response: { 200: BlockModel.indicesAddBlock0Response200 },
    detail: {
      tags: [],
      description: 'Adds a block to an index.',
      operationId: 'indices.add_block.0',
    },
  })
