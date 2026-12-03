import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateCallControlApplicationRequestSchema,
  UpdateCallControlApplicationRequestSchema,
  CallControlApplicationResponseResponse,
  ListCallControlApplicationsResponseResponse,
  UnauthorizedResponseResponse,
} from '../components'

export const callControlApplicationsHandler = new Hono()
  .get(
    '/call_control_applications',
    describeRoute({
      description: 'Return a list of call control applications.',
      operationId: 'listCallControlApplications',
      responses: {
        '200': ListCallControlApplicationsResponseResponse,
        '400': { description: 'Bad request' },
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
      },
      summary: 'List call control applications',
      tags: ['Call Control Applications'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[application_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/call_control_applications',
    describeRoute({
      description: 'Create a call control application.',
      operationId: 'createCallControlApplication',
      responses: {
        '201': CallControlApplicationResponseResponse,
        '422': { description: 'Bad Request' },
      },
      summary: 'Create a call control application',
      tags: ['Call Control Applications'],
    }),
    validator('json', CreateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/call_control_applications/:id',
    describeRoute({
      description: 'Retrieves the details of an existing call control application.',
      operationId: 'retrieveCallControlApplication',
      responses: {
        '200': CallControlApplicationResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a call control application',
      tags: ['Call Control Applications'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/call_control_applications/:id',
    describeRoute({
      description: 'Deletes a call control application.',
      operationId: 'deleteCallControlApplication',
      responses: {
        '200': CallControlApplicationResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete a call control application',
      tags: ['Call Control Applications'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/call_control_applications/:id',
    describeRoute({
      description: 'Updates settings of an existing call control application.',
      operationId: 'updateCallControlApplication',
      responses: {
        '200': CallControlApplicationResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a call control application',
      tags: ['Call Control Applications'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
