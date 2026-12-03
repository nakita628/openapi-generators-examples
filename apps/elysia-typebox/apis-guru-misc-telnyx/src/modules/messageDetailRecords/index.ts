import { Elysia } from 'elysia'
import {
  MdrDetailResponseSchema,
  MdrGetDetailResponseSchema,
  MdrMessageBodyResponseSchema,
  MessageBodySchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { MessageDetailRecordsModel } from './model'

export const messageDetailRecords = new Elysia()
  .model({
    MdrDetailResponse: MdrDetailResponseSchema,
    MdrGetDetailResponse: MdrGetDetailResponseSchema,
    MdrMessageBodyResponse: MdrMessageBodyResponseSchema,
    MessageBody: MessageBodySchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/message_detail_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessageDetailRecordsModel.getPaginatedMdrsQuery,
    response: { 200: 'MdrGetDetailResponse' },
    detail: {
      tags: ['MDR Search (Beta)'],
      summary: 'Fetch messaging detail records.',
      description: 'Fetch all Mdr records ',
      operationId: 'getPaginatedMdrs',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/message_detail_records/:id/message_body', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageDetailRecordsModel.getMdrMessageBodyParams,
    response: { 200: 'MdrMessageBodyResponse' },
    detail: {
      tags: ['MDR Search (Beta)'],
      summary: 'Fetch message body by id.',
      description: 'Fetch Mdr message body ',
      operationId: 'getMdrMessageBody',
    },
  })
