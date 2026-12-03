import { Elysia, t } from 'elysia'
import {
  BusinessItemSchema,
  BusinessItemHouseSchema,
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  DepartmentSchema,
  GovernmentOrganisationSchema,
  GovernmentOrganisationResourceSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  LinkSchema,
  ParliamentaryConclusionSchema,
  SeriesMembershipSchema,
  SeriesMembershipResourceSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatySchema,
  TreatyResourceSchema,
  TreatyResourceCollectionSchema,
  TreatySeriesMembershipSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    BusinessItem: BusinessItemSchema,
    BusinessItemHouse: BusinessItemHouseSchema,
    BusinessItemResource: BusinessItemResourceSchema,
    BusinessItemResourceCollection: BusinessItemResourceCollectionSchema,
    Department: DepartmentSchema,
    GovernmentOrganisation: GovernmentOrganisationSchema,
    GovernmentOrganisationResource: GovernmentOrganisationResourceSchema,
    GovernmentOrganisationResourceCollection: GovernmentOrganisationResourceCollectionSchema,
    House: HouseSchema,
    Link: LinkSchema,
    ParliamentaryConclusion: ParliamentaryConclusionSchema,
    SeriesMembership: SeriesMembershipSchema,
    SeriesMembershipResource: SeriesMembershipResourceSchema,
    SeriesMembershipResourceCollection: SeriesMembershipResourceCollectionSchema,
    SeriesMembershipType: SeriesMembershipTypeSchema,
    Treaty: TreatySchema,
    TreatyResource: TreatyResourceSchema,
    TreatyResourceCollection: TreatyResourceCollectionSchema,
    TreatySeriesMembership: TreatySeriesMembershipSchema,
  })
  .get('/api/BusinessItem/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBusinessItemByIdParams,
    response: { 200: 'BusinessItemResource', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['BusinessItem'],
      summary: 'Returns business item by ID.',
      operationId: 'GetBusinessItemById',
    },
  })
  .get('/api/GovernmentOrganisation', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GovernmentOrganisationResourceCollection' },
    detail: {
      tags: ['GovernmentOrganisation'],
      summary: 'Returns all government organisations.',
      operationId: 'GetOrganisations',
    },
  })
  .get('/api/SeriesMembership', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SeriesMembershipResourceCollection' },
    detail: {
      tags: ['SeriesMembership'],
      summary: 'Returns all series memberships.',
      operationId: 'GetSeriesMemberships',
    },
  })
  .get('/api/Treaty', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetTreatiesQuery,
    response: { 200: 'TreatyResourceCollection', 400: t.Void() },
    detail: {
      tags: ['Treaty'],
      summary: 'Returns a list of treaties.',
      operationId: 'GetTreaties',
    },
  })
  .get('/api/Treaty/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetTreatyByIdParams,
    response: { 200: 'TreatyResource', 400: t.Void(), 404: t.Void() },
    detail: { tags: ['Treaty'], summary: 'Returns a treaty by ID.', operationId: 'GetTreatyById' },
  })
  .get('/api/Treaty/:id/BusinessItems', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetBusinessItemsByTreatyIdParams,
    response: { 200: 'BusinessItemResourceCollection', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Treaty'],
      summary: 'Returns business items belonging to the treaty with ID.',
      operationId: 'GetBusinessItemsByTreatyId',
    },
  })
