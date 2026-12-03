import { Elysia, t } from 'elysia'
import {
  SenateCommunicationTypeNumberSchema,
  SenateCommunicationsSchema,
  CommunicationTypeSchema,
  SenateCommunicationSchema,
  SubcommitteesSchema,
} from '../../components/schemas'
import { SenateCommunicationModel } from './model'

export const senateCommunication = new Elysia()
  .model({
    SenateCommunicationTypeNumber: SenateCommunicationTypeNumberSchema,
    SenateCommunications: SenateCommunicationsSchema,
    CommunicationType: CommunicationTypeSchema,
    SenateCommunication: SenateCommunicationSchema,
    Subcommittees: SubcommitteesSchema,
  })
  .get('/senate-communication', ({ query }) => { throw new Error('Not implemented') }, {
    query: SenateCommunicationModel.getSenateCommunicationsQuery,
    response: { 200: 'SenateCommunications', 400: t.Void() },
    detail: {
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications.',
      description: 'Returns a list of Senate communications.',
      operationId: 'getSenateCommunications',
    },
  })
  .get('/senate-communication/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SenateCommunicationModel.getSenateCommunicationsByCongressParams,
    query: SenateCommunicationModel.getSenateCommunicationsByCongressQuery,
    response: { 200: 'SenateCommunications', 400: t.Void() },
    detail: {
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications filtered by the specified congress.',
      description: 'Returns a list of Senate communications filtered by the specified congress.',
      operationId: 'getSenateCommunicationsByCongress',
    },
  })
  .get('/senate-communication/:congress/:communicationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SenateCommunicationModel.getSenateCommunicationsByCongressAndTypeParams,
    query: SenateCommunicationModel.getSenateCommunicationsByCongressAndTypeQuery,
    response: { 200: 'SenateCommunications', 400: t.Void() },
    detail: {
      tags: ['senate-communication'],
      summary:
        'Returns a list of Senate communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of Senate communications filtered by the specified congress and communication type.',
      operationId: 'getSenateCommunicationsByCongressAndType',
    },
  })
  .get(
    '/senate-communication/:congress/:communicationType/:communicationNumber',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SenateCommunicationModel.getSenateCommunicationByCongressTypeAndNumberParams,
      query: SenateCommunicationModel.getSenateCommunicationByCongressTypeAndNumberQuery,
      response: { 200: 'SenateCommunicationTypeNumber', 400: t.Void() },
      detail: {
        tags: ['senate-communication'],
        summary:
          'Returns a list of Senate communications filtered by the specified congress and communication type..',
        description:
          'Returns a list of Senate communications filtered by the specified congress and communication type.',
        operationId: 'getSenateCommunicationByCongressTypeAndNumber',
      },
    },
  )
