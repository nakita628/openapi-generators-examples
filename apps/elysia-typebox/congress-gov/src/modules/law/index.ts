import { Elysia, t } from 'elysia'
import {
  LawSchema,
  LawNumberSchema,
  SponsorSchema,
  CboCostSchema,
  CommitteeReportSchema,
  LawsSchema,
} from '../../components/schemas'
import { LawModel } from './model'

export const law = new Elysia()
  .model({
    Law: LawSchema,
    LawNumber: LawNumberSchema,
    Sponsor: SponsorSchema,
    CboCost: CboCostSchema,
    CommitteeReport: CommitteeReportSchema,
    Laws: LawsSchema,
  })
  .get('/law/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LawModel.getLawsByCongressParams,
    query: LawModel.getLawsByCongressQuery,
    response: { 200: 'Law', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary: 'Returns a list of laws filtered by the specified congress.',
      description: 'Returns a list of laws filtered by the specified congress.',
      operationId: 'getLawsByCongress',
    },
  })
  .get('/law/:congress/:lawType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LawModel.getLawsByCongressAndLawTypeParams,
    query: LawModel.getLawsByCongressAndLawTypeQuery,
    response: { 200: 'Law', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary:
        'Returns a list of laws filtered by specified congress and law type (public or private).',
      description:
        'Returns a list of laws filtered by specified congress and law type (public or private).',
      operationId: 'getLawsByCongressAndLawType',
    },
  })
  .get('/law/:congress/:lawType/:lawNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LawModel.getLawParams,
    query: LawModel.getLawQuery,
    response: { 200: 'LawNumber', 400: t.Void() },
    detail: {
      tags: ['bill'],
      summary:
        'Returns a law filtered by specified congress, law type (public or private), and law number.',
      description:
        'Returns a law filtered by specified congress, law type (public or private), and law number.',
      operationId: 'getLaw',
    },
  })
