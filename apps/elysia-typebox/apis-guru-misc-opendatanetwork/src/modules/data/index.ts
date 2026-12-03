import { Elysia, t } from 'elysia'
import { DataModel } from './model'

export const data = new Elysia()
  .get('/data/v1/availability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataModel.FindAllAvailableDataForSomeEntitiesQuery,
    headers: DataModel.FindAllAvailableDataForSomeEntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Find all available data for some entities',
      operationId: 'Find all available data for some entities',
    },
  })
  .get('/data/v1/constraint/:variable', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DataModel.GetConstraintPermutationsForEntitiesParams,
    query: DataModel.GetConstraintPermutationsForEntitiesQuery,
    headers: DataModel.GetConstraintPermutationsForEntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get constraint permutations for entities',
      operationId: 'Get constraint permutations for entities',
    },
  })
  .get('/data/v1/map/new', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataModel.CreateAMapQuery,
    headers: DataModel.CreateAMapHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Create a map', operationId: 'Create a map' },
  })
  .get('/data/v1/values', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataModel.GetValuesForVariablesQuery,
    headers: DataModel.GetValuesForVariablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get values for variables',
      operationId: 'Get values for variables',
    },
  })
