import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'filter[friendly_name][contains]': v.optional(v.string(), 'null'),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    validator('json', UpdateTexmlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
