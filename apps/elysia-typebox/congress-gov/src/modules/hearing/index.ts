import { Elysia, t } from 'elysia'
import {
  HearingDetailSchema,
  HearingsSchema,
  AssociatedMeetingSchema,
  FormatsSchema,
  HearingSchema,
  SubcommitteesSchema,
} from '../../components/schemas'
import { HearingModel } from './model'

export const hearing = new Elysia()
  .model({
    HearingDetail: HearingDetailSchema,
    Hearings: HearingsSchema,
    AssociatedMeeting: AssociatedMeetingSchema,
    Formats: FormatsSchema,
    Hearing: HearingSchema,
    Subcommittees: SubcommitteesSchema,
  })
  .get('/hearing', ({ query }) => { throw new Error('Not implemented') }, {
    query: HearingModel.getHearingsQuery,
    response: { 200: 'Hearings', 400: t.Void() },
    detail: {
      tags: ['hearing'],
      summary: 'Returns a list of hearings.',
      description: 'Returns a list of hearings.',
      operationId: 'getHearings',
    },
  })
  .get('/hearing/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HearingModel.getHearingsByCongressParams,
    query: HearingModel.getHearingsByCongressQuery,
    response: { 200: 'Hearings', 400: t.Void() },
    detail: {
      tags: ['hearing'],
      summary: 'Returns a list of hearings filtered by specified congress.',
      description: 'Returns a list of hearings filtered by specified congress.',
      operationId: 'getHearingsByCongress',
    },
  })
  .get('/hearing/:congress/:chamber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HearingModel.getHearingsByCongressAndChamberParams,
    query: HearingModel.getHearingsByCongressAndChamberQuery,
    response: { 200: 'Hearings', 400: t.Void() },
    detail: {
      tags: ['hearing'],
      summary: 'Returns a list of hearings filtered by specified congress and chamber.',
      description: 'Returns a list of hearings filtered by specified congress and chamber.',
      operationId: 'getHearingsByCongressAndChamber',
    },
  })
  .get('/hearing/:congress/:chamber/:jacketNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HearingModel.getHearingByCongressChamberAndJacketNumberParams,
    query: HearingModel.getHearingByCongressChamberAndJacketNumberQuery,
    response: { 200: 'HearingDetail', 400: t.Void() },
    detail: {
      tags: ['hearing'],
      summary: 'Returns detailed information for a specified hearing.',
      description: 'Returns detailed information for a specified hearing.',
      operationId: 'getHearingByCongressChamberAndJacketNumber',
    },
  })
