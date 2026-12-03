import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[application_name][contains]': z.string().default('null').exactOptional(),
        'filter[outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    validator('json', UpdateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
