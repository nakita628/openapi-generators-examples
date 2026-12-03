import { Elysia } from 'elysia'
import {
  CapacityCheckPerFacilityInfoSchema,
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroInfoSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityLevelPerBaremetalSchema,
  CapacityListSchema,
  ErrorSchema,
  ServerInfoSchema,
} from '../../components/schemas'
import { CapacityModel } from './model'

export const capacity = new Elysia()
  .model({
    CapacityCheckPerFacilityInfo: CapacityCheckPerFacilityInfoSchema,
    CapacityCheckPerFacilityList: CapacityCheckPerFacilityListSchema,
    CapacityCheckPerMetroInfo: CapacityCheckPerMetroInfoSchema,
    CapacityCheckPerMetroList: CapacityCheckPerMetroListSchema,
    CapacityInput: CapacityInputSchema,
    CapacityLevelPerBaremetal: CapacityLevelPerBaremetalSchema,
    CapacityList: CapacityListSchema,
    Error: ErrorSchema,
    ServerInfo: ServerInfoSchema,
  })
  .get('/capacity', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CapacityList', 401: 'Error' },
    detail: {
      tags: ['Capacity'],
      summary: 'View capacity',
      description: 'Returns a list of facilities and plans with their current capacity.',
      operationId: 'findCapacityForFacility',
    },
  })
  .post('/capacity', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CapacityInput',
    response: { 200: 'CapacityCheckPerFacilityList', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Capacity'],
      summary: 'Check capacity',
      description: 'Validates if a deploy can be fulfilled.',
      operationId: 'checkCapacityForFacility',
    },
  })
  .get('/capacity/metros', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CapacityList', 401: 'Error' },
    detail: {
      tags: ['Capacity'],
      summary: 'View capacity for metros',
      description: 'Returns a list of metros and plans with their current capacity.',
      operationId: 'findCapacityForMetro',
    },
  })
  .post('/capacity/metros', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CapacityInput',
    response: { 200: 'CapacityCheckPerMetroList', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Capacity'],
      summary: 'Check capacity for a metro',
      description: 'Validates if a deploy can be fulfilled in a metro.',
      operationId: 'checkCapacityForMetro',
    },
  })
