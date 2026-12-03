import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
  ErrorSchema,
} from '../components'

export const capacityHandler = new Hono()
  .get(
    '/capacity',
    describeRoute({
      description: 'Returns a list of facilities and plans with their current capacity.',
      operationId: 'findCapacityForFacility',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am6: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da11: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  sv15: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(CapacityListSchema),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'View capacity',
      tags: ['Capacity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/capacity',
    describeRoute({
      deprecated: true,
      description: 'Validates if a deploy can be fulfilled.',
      operationId: 'checkCapacityForFacility',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CapacityCheckPerFacilityListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Check capacity',
      tags: ['Capacity'],
    }),
    validator('json', CapacityInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/capacity/metros',
    describeRoute({
      description: 'Returns a list of metros and plans with their current capacity.',
      operationId: 'findCapacityForMetro',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  dc: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(CapacityListSchema),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'View capacity for metros',
      tags: ['Capacity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/capacity/metros',
    describeRoute({
      description: 'Validates if a deploy can be fulfilled in a metro.',
      operationId: 'checkCapacityForMetro',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CapacityCheckPerMetroListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Check capacity for a metro',
      tags: ['Capacity'],
    }),
    validator('json', CapacityInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
