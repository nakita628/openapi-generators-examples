import { Elysia, t } from 'elysia'
import {
  HouseRequirement2Schema,
  HouseRequirementsSchema,
  MatchCommunications2Schema,
  CommunicationTypeSchema,
  HouseRequirementSchema,
  MatchCommunicationSchema,
  MatchCommunicationsSchema,
} from '../../components/schemas'
import { HouseRequirementModel } from './model'

export const houseRequirement = new Elysia()
  .model({
    HouseRequirement2: HouseRequirement2Schema,
    HouseRequirements: HouseRequirementsSchema,
    MatchCommunications2: MatchCommunications2Schema,
    CommunicationType: CommunicationTypeSchema,
    HouseRequirement: HouseRequirementSchema,
    MatchCommunication: MatchCommunicationSchema,
    MatchCommunications: MatchCommunicationsSchema,
  })
  .get('/house-requirement', ({ query }) => { throw new Error('Not implemented') }, {
    query: HouseRequirementModel.getHouseRequirementsQuery,
    response: { 200: 'HouseRequirements', 400: t.Void() },
    detail: {
      tags: ['house-requirement'],
      summary: 'Returns a list of House requirements.',
      description: 'Returns a list of House requirements.',
      operationId: 'getHouseRequirements',
    },
  })
  .get('/house-requirement/:requirementNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseRequirementModel.getHouseRequirementByNumberParams,
    query: HouseRequirementModel.getHouseRequirementByNumberQuery,
    response: { 200: 'HouseRequirement2', 400: t.Void() },
    detail: {
      tags: ['house-requirement'],
      summary: 'Returns detailed information for a specified House requirement.',
      description: 'Returns detailed information for a specified House requirement.',
      operationId: 'getHouseRequirementByNumber',
    },
  })
  .get('/house-requirement/:requirementNumber/matching-communications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HouseRequirementModel.getHouseRequirementMatchingCommunicationsParams,
    query: HouseRequirementModel.getHouseRequirementMatchingCommunicationsQuery,
    response: { 200: 'MatchCommunications2', 400: t.Void() },
    detail: {
      tags: ['house-requirement'],
      summary: 'Returns a list of matching communications to a House requirement.',
      description: 'Returns a list of matching communications to a House requirement.',
      operationId: 'getHouseRequirementMatchingCommunications',
    },
  })
