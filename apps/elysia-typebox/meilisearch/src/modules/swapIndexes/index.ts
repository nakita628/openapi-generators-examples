import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  IndexUidSchema,
  KindSchema,
  ResponseErrorSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  SwapIndexesPayloadSchema,
} from '../../components/schemas'
import { SwapIndexesModel } from './model'

export const swapIndexes = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    IndexUid: IndexUidSchema,
    Kind: KindSchema,
    ResponseError: ResponseErrorSchema,
    Status: StatusSchema,
    SummarizedTaskView: SummarizedTaskViewSchema,
    SwapIndexesPayload: SwapIndexesPayloadSchema,
  })
  .post('/swap-indexes', ({ body }) => { throw new Error('Not implemented') }, {
    body: SwapIndexesModel.swap_indexesBody,
    response: { 200: 'SummarizedTaskView', 401: 'ResponseError' },
    detail: {
      tags: ['Indexes'],
      summary: 'Swap indexes',
      description:
        'Swap the documents, settings, and task history of two or more indexes. You can only swap indexes in pairs. However, a single request can swap as many index pairs as you wish.\nSwapping indexes is an atomic transaction: either all indexes are successfully swapped, or none are.\nSwapping indexA and indexB will also replace every mention of indexA by indexB and vice-versa in the task history. enqueued tasks are left unmodified.',
      operationId: 'swap_indexes',
      security: [{ Bearer: ['search', '*'] }],
    },
  })
