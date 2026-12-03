import { Elysia, t } from 'elysia'
import {
  AmendmentSchema,
  AmendmentActions2Schema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentTextSchema,
  CoSponsorSchema,
  SponsorSchema,
  AmendedBillSchema,
  AmendmentActionsSchema,
  FormatsSchema,
  RecordedVoteSchema,
  SourceSystemSchema,
  TextVersionSchema,
  TextVersionsSchema,
} from '../../components/schemas'
import { AmendmentModel } from './model'

export const amendment = new Elysia()
  .model({
    Amendment: AmendmentSchema,
    AmendmentActions2: AmendmentActions2Schema,
    AmendmentAmendments: AmendmentAmendmentsSchema,
    AmendmentCosponsors: AmendmentCosponsorsSchema,
    AmendmentNumber: AmendmentNumberSchema,
    AmendmentText: AmendmentTextSchema,
    CoSponsor: CoSponsorSchema,
    Sponsor: SponsorSchema,
    AmendedBill: AmendedBillSchema,
    AmendmentActions: AmendmentActionsSchema,
    Formats: FormatsSchema,
    RecordedVote: RecordedVoteSchema,
    SourceSystem: SourceSystemSchema,
    TextVersion: TextVersionSchema,
    TextVersions: TextVersionsSchema,
  })
  .get('/amendment', ({ query }) => { throw new Error('Not implemented') }, {
    query: AmendmentModel.getAmendmentsQuery,
    response: { 200: 'Amendment', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary: 'Returns a list of amendments sorted by date of latest action.',
      description: 'Returns a list of amendments sorted by date of latest action.',
      operationId: 'getAmendments',
    },
  })
  .get('/amendment/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AmendmentModel.getAmendmentsByCongressParams,
    query: AmendmentModel.getAmendmentsByCongressQuery,
    response: { 200: 'Amendment', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary:
        'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
      description:
        'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
      operationId: 'getAmendmentsByCongress',
    },
  })
  .get('/amendment/:congress/:amendmentType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AmendmentModel.getAmendmentsByCongressAndTypeParams,
    query: AmendmentModel.getAmendmentsByCongressAndTypeQuery,
    response: { 200: 'Amendment', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary:
        'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
      description:
        'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
      operationId: 'getAmendmentsByCongressAndType',
    },
  })
  .get('/amendment/:congress/:amendmentType/:amendmentNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AmendmentModel.getAmendmentParams,
    query: AmendmentModel.getAmendmentQuery,
    response: { 200: 'AmendmentNumber', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary: 'Returns detailed information for a specified amendment.',
      description: 'Returns detailed information for a specified amendment.',
      operationId: 'getAmendment',
    },
  })
  .get('/amendment/:congress/:amendmentType/:amendmentNumber/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AmendmentModel.getAmendmentActionsParams,
    query: AmendmentModel.getAmendmentActionsQuery,
    response: { 200: 'AmendmentActions2', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary: 'Returns the list of actions on a specified amendment.',
      description: 'Returns the list of actions on a specified amendment.',
      operationId: 'getAmendmentActions',
    },
  })
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/cosponsors',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AmendmentModel.getAmendmentCosponsorsParams,
      query: AmendmentModel.getAmendmentCosponsorsQuery,
      response: { 200: 'AmendmentCosponsors', 400: t.Void() },
      detail: {
        tags: ['amendments'],
        summary: 'Returns the list of cosponsors on a specified amendment.',
        description: 'Returns the list of cosponsors on a specified amendment.',
        operationId: 'getAmendmentCosponsors',
      },
    },
  )
  .get(
    '/amendment/:congress/:amendmentType/:amendmentNumber/amendments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AmendmentModel.getAmendmentAmendmentsParams,
      query: AmendmentModel.getAmendmentAmendmentsQuery,
      response: { 200: 'AmendmentAmendments', 400: t.Void() },
      detail: {
        tags: ['amendments'],
        summary: 'Returns the list of amendments to a specified amendment.',
        description: 'Returns the list of amendments to a specified amendment.',
        operationId: 'getAmendmentAmendments',
      },
    },
  )
  .get('/amendment/:congress/:amendmentType/:amendmentNumber/text', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AmendmentModel.geAmendmentTextsParams,
    query: AmendmentModel.geAmendmentTextsQuery,
    response: { 200: 'AmendmentText', 400: t.Void() },
    detail: {
      tags: ['amendments'],
      summary:
        'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
      description:
        'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
      operationId: 'geAmendmentTexts',
    },
  })
