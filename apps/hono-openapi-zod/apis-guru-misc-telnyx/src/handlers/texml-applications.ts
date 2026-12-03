import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'filter[friendly_name][contains]': z.string().default('null').exactOptional(),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    validator('json', UpdateTexmlApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
