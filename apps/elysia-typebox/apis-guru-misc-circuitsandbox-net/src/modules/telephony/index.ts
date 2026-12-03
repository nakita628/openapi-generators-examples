import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  ConversationItemSchema,
  ConversationTextItemSchema,
  PreviewSchema,
  RtcEndedSchema,
  RtcItemSchema,
  RtcMovedSchema,
  RtcParticipantSchema,
  SystemItemSchema,
} from '../../components/schemas'
import { TelephonyModel } from './model'

export const telephony = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    ConversationItem: ConversationItemSchema,
    ConversationTextItem: ConversationTextItemSchema,
    Preview: PreviewSchema,
    RtcEnded: RtcEndedSchema,
    RtcItem: RtcItemSchema,
    RtcMoved: RtcMovedSchema,
    RtcParticipant: RtcParticipantSchema,
    SystemItem: SystemItemSchema,
  })
  .get('/telephony/deviceInfos', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Telephony'],
      summary: 'Get devices infos',
      description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'v2GetDeviceInfos',
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
    },
  })
  .get('/telephony/telephonyConversationId', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Telephony'],
      summary: 'Get telephony conversation id',
      description:
        'Get telephony conversation id for requesting client\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'v2GetTelephonyConversationId',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
  .get('/telephony/:telephonyConversationId/journal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TelephonyModel.getJournalEntriesParams,
    query: TelephonyModel.getJournalEntriesQuery,
    response: {
      200: TelephonyModel.getJournalEntriesResponse200,
      401: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Telephony'],
      summary: 'Get journal',
      description: 'Get telephony journal\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJournalEntries',
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
    },
  })
