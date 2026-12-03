import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[application_name][contains]': v.optional(v.string(), 'null'),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    validator('json', UpdateCallControlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
