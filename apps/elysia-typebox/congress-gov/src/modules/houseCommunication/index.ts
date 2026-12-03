import { Elysia, t } from 'elysia'
import {
  HouseCommunicationTypeNumberSchema,
  HouseCommunicationsSchema,
  CommunicationTypeSchema,
  HouseCommunicationSchema,
  SubcommitteesSchema,
} from '../../components/schemas'
import { HouseCommunicationModel } from './model'

export const houseCommunication = new Elysia()
  .model({
    HouseCommunicationTypeNumber: HouseCommunicationTypeNumberSchema,
    HouseCommunications: HouseCommunicationsSchema,
    CommunicationType: CommunicationTypeSchema,
    HouseCommunication: HouseCommunicationSchema,
    Subcommittees: SubcommitteesSchema,
  })
  .get('/house-communication', ({ query }) => { throw new Error('Not implemented') }, {
    query: HouseCommunicationModel.getHouseCommunicationsQuery,
    response: { 200: 'HouseCommunications', 400: t.Void() },
    detail: {
      tags: ['house-communication'],
      summary: 'Returns a list of House communications.',
      description: 'Returns a list of House communications.',
      operationId: 'getHouseCommunications',
    },
  })
  .get('/house-communication/:congress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseCommunicationModel.getHouseCommunicationsByCongressParams,
    query: HouseCommunicationModel.getHouseCommunicationsByCongressQuery,
    response: { 200: 'HouseCommunications', 400: t.Void() },
    detail: {
      tags: ['house-communication'],
      summary: 'Returns a list of House communications filtered by the specified congress.',
      description: 'Returns a list of House communications filtered by the specified congress.',
      operationId: 'getHouseCommunicationsByCongress',
    },
  })
  .get('/house-communication/:congress/:communicationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseCommunicationModel.getHouseCommunicationsByCongressAndTypeParams,
    query: HouseCommunicationModel.getHouseCommunicationsByCongressAndTypeQuery,
    response: { 200: 'HouseCommunications', 400: t.Void() },
    detail: {
      tags: ['house-communication'],
      summary:
        'Returns a list of House communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of House communications filtered by the specified congress and communication type.',
      operationId: 'getHouseCommunicationsByCongressAndType',
    },
  })
  .get(
    '/house-communication/:congress/:communicationType/:communicationNumber',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: HouseCommunicationModel.getHouseCommunicationsByCongressTypeAndNumberParams,
      query: HouseCommunicationModel.getHouseCommunicationsByCongressTypeAndNumberQuery,
      response: { 200: 'HouseCommunicationTypeNumber', 400: t.Void() },
      detail: {
        tags: ['house-communication'],
        summary:
          'Returns a list of House communications filtered by the specified congress and communication type..',
        description:
          'Returns a list of House communications filtered by the specified congress and communication type.',
        operationId: 'getHouseCommunicationsByCongressTypeAndNumber',
      },
    },
  )
