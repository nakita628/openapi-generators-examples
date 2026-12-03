import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateTexmlApplicationRequestSchema,
  UpdateTexmlApplicationRequestSchema,
  GetAllTexmlApplicationsResponseResponse,
  TexmlApplicationResponseResponse,
} from '../components'

export const texmlApplicationsHandler = new Hono()
  .get(
    '/texml_applications',
    describeRoute({
      description: 'Returns a list of your TeXML Applications.',
      operationId: 'findTexmlApplications',
      responses: {
        '200': GetAllTexmlApplicationsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all TeXML Applications',
      tags: ['TeXML Applications'],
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
        'filter[friendly_name][contains]?': 'string',
        'filter[outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/texml_applications',
    describeRoute({
      description: 'Creates a TeXML Application.',
      operationId: 'CreateTexmlApplication',
      responses: { '201': TexmlApplicationResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator('json', CreateTexmlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/texml_applications/:id',
    describeRoute({
      description: 'Retrieves the details of an existing TeXML Application.',
      operationId: 'getTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/texml_applications/:id',
    describeRoute({
      description: 'Deletes a TeXML Application.',
      operationId: 'DeleteTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/texml_applications/:id',
    describeRoute({
      description: 'Updates settings of an existing TeXML Application.',
      operationId: 'UpdateTexmlApplication',
      responses: {
        '200': TexmlApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a TeXML Application',
      tags: ['TeXML Applications'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateTexmlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
