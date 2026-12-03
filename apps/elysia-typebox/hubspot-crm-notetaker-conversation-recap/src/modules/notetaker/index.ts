import { Elysia, t } from 'elysia'
import {
  ActionItemSchema,
  ConversationRecapActionItemsResultSchema,
  ConversationRecapCallStatsResultSchema,
  ConversationRecapNotesResultSchema,
  ConversationRecapParticipantsResultSchema,
  ConversationRecapQuestionsAskedResultSchema,
  ConversationRecapRecordingUrlResultSchema,
  ConversationRecapResponseSchema,
  ConversationRecapSummaryResultSchema,
  ErrorDetailSchema,
  ParticipantInfoSchema,
  QuestionAndAnswerSchema,
  SpeakerStatementSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { NotetakerModel } from './model'

export const notetaker = new Elysia()
  .model({
    ActionItem: ActionItemSchema,
    ConversationRecapActionItemsResult: ConversationRecapActionItemsResultSchema,
    ConversationRecapCallStatsResult: ConversationRecapCallStatsResultSchema,
    ConversationRecapNotesResult: ConversationRecapNotesResultSchema,
    ConversationRecapParticipantsResult: ConversationRecapParticipantsResultSchema,
    ConversationRecapQuestionsAskedResult: ConversationRecapQuestionsAskedResultSchema,
    ConversationRecapRecordingUrlResult: ConversationRecapRecordingUrlResultSchema,
    ConversationRecapResponse: ConversationRecapResponseSchema,
    ConversationRecapSummaryResult: ConversationRecapSummaryResultSchema,
    ErrorDetail: ErrorDetailSchema,
    ParticipantInfo: ParticipantInfoSchema,
    QuestionAndAnswer: QuestionAndAnswerSchema,
    SpeakerStatement: SpeakerStatementSchema,
    StandardError: StandardErrorSchema,
  })
  .get('/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NotetakerModel.getNotetaker202609ConversationRecapObjectTypeIdObjectIdParams,
    response: { 200: 'ConversationRecapResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve conversation recap data',
      description:
        'Retrieve a recap of a conversation based on the specified object type and object ID. This endpoint provides a variety of insights related to the conversation, including summary, action items, questions asked, call stats, participants, and recording URL.',
      operationId: 'get-/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
        { oauth2: ['crm.schemas.contacts.read'] },
        { oauth2: ['crm.objects.contacts.read'] },
      ],
    },
  })
