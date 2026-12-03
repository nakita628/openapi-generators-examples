import { Elysia, t } from 'elysia'
import {
  CommitteeMeetingSchema,
  CommitteeMeetingDetailSchema,
  AssociatedBillSchema,
  AssociatedHearingTranscriptSchema,
  AssociatedNominationSchema,
  AssociatedTreatySchema,
  CommitteeMeetingsSchema,
  MeetingdocumentSchema,
  RelatedItemSchema,
  SubcommitteesSchema,
  VideoSchema,
  WitnessSchema,
  WitnessDocumentSchema,
} from '../../components/schemas'
import { CommitteeMeetingModel } from './model'

export const committeeMeeting = new Elysia()
  .model({
    CommitteeMeeting: CommitteeMeetingSchema,
    CommitteeMeetingDetail: CommitteeMeetingDetailSchema,
    AssociatedBill: AssociatedBillSchema,
    AssociatedHearingTranscript: AssociatedHearingTranscriptSchema,
    AssociatedNomination: AssociatedNominationSchema,
    AssociatedTreaty: AssociatedTreatySchema,
    CommitteeMeetings: CommitteeMeetingsSchema,
    Meetingdocument: MeetingdocumentSchema,
    RelatedItem: RelatedItemSchema,
    Subcommittees: SubcommitteesSchema,
    Video: VideoSchema,
    Witness: WitnessSchema,
    WitnessDocument: WitnessDocumentSchema,
  })
  .get('/committee-meeting', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommitteeMeetingModel.getCommitteeMeetingsQuery,
    response: { 200: 'CommitteeMeeting', 400: t.Void() },
    detail: {
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings.',
      description: 'Returns a list of committee meetings.',
      operationId: 'getCommitteeMeetings',
    },
  })
  .get('/committee-meeting/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeMeetingModel.getCommitteeMeetingsByCongressParams,
    query: CommitteeMeetingModel.getCommitteeMeetingsByCongressQuery,
    response: { 200: 'CommitteeMeeting', 400: t.Void() },
    detail: {
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings filtered by the specified congress.',
      description: 'Returns a list of committee meetings filtered by the specified congress.',
      operationId: 'getCommitteeMeetingsByCongress',
    },
  })
  .get('/committee-meeting/:congress/:chamber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeMeetingModel.getCommitteeMeetingsByCongressAndChamberParams,
    query: CommitteeMeetingModel.getCommitteeMeetingsByCongressAndChamberQuery,
    response: { 200: 'CommitteeMeeting', 400: t.Void() },
    detail: {
      tags: ['committee-meeting'],
      summary:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      operationId: 'getCommitteeMeetingsByCongressAndChamber',
    },
  })
  .get('/committee-meeting/:congress/:chamber/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommitteeMeetingModel.getCommitteeMeetingByCongressChamberAndEventIdParams,
    query: CommitteeMeetingModel.getCommitteeMeetingByCongressChamberAndEventIdQuery,
    response: { 200: 'CommitteeMeetingDetail', 400: t.Void() },
    detail: {
      tags: ['committee-meeting'],
      summary: 'Returns detailed information for a specified committee meeting.',
      description: 'Returns detailed information for a specified committee meeting.',
      operationId: 'getCommitteeMeetingByCongressChamberAndEventId',
    },
  })
