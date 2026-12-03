import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  WeaponBaseSchema,
  WeaponBaseResponseSchema,
  WeaponFullSchema,
  WeaponFullResponseSchema,
} from '../../components/schemas'
import { WeaponModel } from './model'

export const weapon = new Elysia()
  .model({
    Error: ErrorSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    WeaponBase: WeaponBaseSchema,
    WeaponBaseResponse: WeaponBaseResponseSchema,
    WeaponFull: WeaponFullSchema,
    WeaponFullResponse: WeaponFullResponseSchema,
  })
  .get('/weapon', ({ query }) => { throw new Error('Not implemented') }, {
    query: WeaponModel.getWeaponQuery,
    response: { 200: 'WeaponFullResponse', default: 'Error' },
    detail: {
      tags: ['Weapon'],
      description: 'Retrival of a single weapon',
      operationId: 'getWeapon',
    },
  })
  .get('/weapon/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: WeaponModel.getWeaponSearchQuery,
    response: { 200: 'WeaponBaseResponse', default: 'Error' },
    detail: {
      tags: ['Weapon'],
      description: 'Pagination over weapons',
      operationId: 'getWeaponSearch',
    },
  })
  .post('/weapon/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WeaponModel.postWeaponSearchQuery,
    body: WeaponModel.postWeaponSearchBody,
    response: { 200: 'WeaponBaseResponse' },
    detail: { tags: ['Weapon'], description: 'Searching weapons', operationId: 'postWeaponSearch' },
  })
