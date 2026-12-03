import { Elysia } from 'elysia'
import {
  BusinessItemSchema,
  BusinessItemHouseSchema,
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  DepartmentSchema,
  HouseSchema,
  LaidPaperSummarySchema,
  LaidPaperTypeSchema,
  LayingBodySchema,
  LayingBodyResourceSchema,
  LayingBodyResourceCollectionSchema,
  LinkSchema,
  ProblemDetailsSchema,
  ProcedureSchema,
  ProcedureDetailsSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    BusinessItem: BusinessItemSchema,
    BusinessItemHouse: BusinessItemHouseSchema,
    BusinessItemResource: BusinessItemResourceSchema,
    BusinessItemResourceCollection: BusinessItemResourceCollectionSchema,
    Department: DepartmentSchema,
    House: HouseSchema,
    LaidPaperSummary: LaidPaperSummarySchema,
    LaidPaperType: LaidPaperTypeSchema,
    LayingBody: LayingBodySchema,
    LayingBodyResource: LayingBodyResourceSchema,
    LayingBodyResourceCollection: LayingBodyResourceCollectionSchema,
    Link: LinkSchema,
    ProblemDetails: ProblemDetailsSchema,
    Procedure: ProcedureSchema,
    ProcedureDetails: ProcedureDetailsSchema,
    ProcedureDetailsResource: ProcedureDetailsResourceSchema,
    ProcedureResource: ProcedureResourceSchema,
    ProcedureResourceCollection: ProcedureResourceCollectionSchema,
    ProposedNegativeStatutoryInstrument: ProposedNegativeStatutoryInstrumentSchema,
    ProposedNegativeStatutoryInstrumentResource: ProposedNegativeStatutoryInstrumentResourceSchema,
    ProposedNegativeStatutoryInstrumentResourceCollection:
      ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
    StatutoryInstrument: StatutoryInstrumentSchema,
    StatutoryInstrumentResource: StatutoryInstrumentResourceSchema,
    StatutoryInstrumentResourceCollection: StatutoryInstrumentResourceCollectionSchema,
  })
  .get('/api/v1/BusinessItem/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBusinessItemByIdParams,
    query: ApiModel.GetBusinessItemByIdQuery,
    response: { 200: 'BusinessItemResource', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['BusinessItem'],
      summary: 'Returns business item by ID.',
      operationId: 'GetBusinessItemById',
    },
  })
  .get('/api/v1/LayingBody', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LayingBodyResourceCollection' },
    detail: {
      tags: ['LayingBody'],
      summary: 'Returns all laying bodies.',
      operationId: 'GetLayingBodies',
    },
  })
  .get('/api/v1/Procedure', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProcedureResourceCollection' },
    detail: {
      tags: ['Procedure'],
      summary: 'Returns all procedures.',
      operationId: 'GetProceduresV1',
    },
  })
  .get('/api/v1/Procedure/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetProceduresByIdV1Params,
    response: { 200: 'ProcedureDetailsResource', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['Procedure'],
      summary: 'Returns procedure by ID.',
      operationId: 'GetProceduresByIdV1',
    },
  })
  .get('/api/v1/ProposedNegativeStatutoryInstrument', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetProposedNegativeStatutoryInstrumentsQuery,
    response: {
      200: 'ProposedNegativeStatutoryInstrumentResourceCollection',
      400: 'ProblemDetails',
    },
    detail: {
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns a list of proposed negative statutory instruments.',
      operationId: 'GetProposedNegativeStatutoryInstruments',
    },
  })
  .get('/api/v1/ProposedNegativeStatutoryInstrument/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetProposedNegativeStatutoryInstrumentByIdParams,
    response: {
      200: 'ProposedNegativeStatutoryInstrumentResource',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns proposed negative statutory instrument by ID.',
      operationId: 'GetProposedNegativeStatutoryInstrumentById',
    },
  })
  .get('/api/v1/ProposedNegativeStatutoryInstrument/:id/BusinessItems', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBusinessItemsByProposedNegativeStatutoryInstrumentIdParams,
    response: {
      200: 'BusinessItemResourceCollection',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns business items belonging to a proposed negative statutory instrument.',
      operationId: 'GetBusinessItemsByProposedNegativeStatutoryInstrumentId',
    },
  })
  .get('/api/v1/StatutoryInstrument', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetStatutoryInstrumentsQuery,
    response: { 200: 'StatutoryInstrumentResourceCollection', 400: 'ProblemDetails' },
    detail: {
      tags: ['StatutoryInstrument'],
      summary: 'Returns a list of statutory instruments.',
      operationId: 'GetStatutoryInstruments',
    },
  })
  .get('/api/v1/StatutoryInstrument/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetStatutoryInstrumentByIdParams,
    response: { 200: 'StatutoryInstrumentResource', 400: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['StatutoryInstrument'],
      summary: 'Returns a statutory instrument by ID.',
      operationId: 'GetStatutoryInstrumentById',
    },
  })
  .get('/api/v1/StatutoryInstrument/:id/BusinessItems', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBusinessItemsByStatutoryInstrumentIdParams,
    response: {
      200: 'BusinessItemResourceCollection',
      400: 'ProblemDetails',
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['StatutoryInstrument'],
      summary: 'Returns business items belonging to statutory instrument with ID.',
      operationId: 'GetBusinessItemsByStatutoryInstrumentId',
    },
  })
