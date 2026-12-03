import { Elysia, t } from 'elysia'
import {
  CalculateItineraryProgramResultSchema,
  CalculateItineraryResultSchema,
  CalculateResultSchema,
  ItinerarySchema,
  ProgramSchema,
  SegmentSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    CalculateItineraryProgramResult: CalculateItineraryProgramResultSchema,
    CalculateItineraryResult: CalculateItineraryResultSchema,
    CalculateResult: CalculateResultSchema,
    Itinerary: ItinerarySchema,
    Program: ProgramSchema,
    Segment: SegmentSchema,
  })
  .post('/api/1.0/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApi10CalculateBody,
    response: { 200: ApiModel.postApi10CalculateResponse200, 429: t.Void() },
    detail: {
      tags: ['Calculate'],
      summary: 'Calculates the number of miles earned for every frequent flyer program.',
      operationId: 'postApi1.0Calculate',
    },
  })
  .get('/api/1.0/programs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApi10ProgramsResponse200, 429: t.Void() },
    detail: {
      tags: ['Programs'],
      summary: 'Lists all supported frequent flyer programs.',
      operationId: 'getApi1.0Programs',
    },
  })
