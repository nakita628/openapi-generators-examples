import { Elysia } from 'elysia'
import {
  ConferenceDetailRecordSchema,
  ConferenceParticipantDetailRecordSchema,
  DetailRecordSchema,
  DetailRecordsSearchResponseSchema,
  MessageDetailRecordSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { DetailRecordsModel } from './model'

export const detailRecords = new Elysia()
  .model({
    ConferenceDetailRecord: ConferenceDetailRecordSchema,
    ConferenceParticipantDetailRecord: ConferenceParticipantDetailRecordSchema,
    DetailRecord: DetailRecordSchema,
    DetailRecordsSearchResponse: DetailRecordsSearchResponseSchema,
    MessageDetailRecord: MessageDetailRecordSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/detail_records', ({ query }) => { throw new Error('Not implemented') }, {
    query: DetailRecordsModel.DetailRecordsSearchQuery,
    response: { 200: 'DetailRecordsSearchResponse' },
    detail: {
      tags: ['Detail Records'],
      summary: 'Search detail records',
      description: 'Search for any detail record across the Telnyx Platform',
      operationId: 'DetailRecordsSearch',
      security: [{ bearerAuth: [] }],
    },
  })
