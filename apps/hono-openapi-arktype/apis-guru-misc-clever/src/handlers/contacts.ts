import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  StudentContactResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
  NotFoundResponse,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'Returns a list of student contacts',
      operationId: 'getContacts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentContactsResponseSchema) } },
          description: 'OK Response',
        },
      },
      tags: ['Contacts'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: 'Returns a specific student contact',
      operationId: 'getContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentContactResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/district',
    describeRoute({
      description: 'Returns the district for a student contact',
      operationId: 'getDistrictForStudentContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistrictResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id/student',
    describeRoute({
      description: 'Returns the student for a student contact',
      operationId: 'getStudentForContact',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StudentResponseSchema) } },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Contacts'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
