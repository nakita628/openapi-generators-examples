import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateFaxApplicationRequestSchema,
  UpdateFaxApplicationRequestSchema,
  FaxApplicationResponseResponse,
  GetAllFaxApplicationsResponseResponse,
} from '../components'

export const faxApplicationsHandler = new Hono()
  .get(
    '/fax_applications',
    describeRoute({
      description:
        "This endpoint returns a list of your Fax Applications inside the 'data' attribute of the response. You can adjust which applications are listed by using filters. Fax Applications are used to configure how you send and receive faxes using the Programmable Fax API with Telnyx.",
      operationId: 'listFaxApplications',
      responses: {
        '200': GetAllFaxApplicationsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List all Fax Applications',
      tags: ['Programmable Fax Applications'],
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
    '/fax_applications',
    describeRoute({
      description:
        'Creates a new Fax Application based on the parameters sent in the request. The application name and webhook URL are required. Once created, you can assign phone numbers to your application using the `/phone_numbers` endpoint.',
      operationId: 'CreateFaxApplication',
      responses: { '201': FaxApplicationResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Creates a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator('json', CreateFaxApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_applications/:id',
    describeRoute({
      description:
        "Return the details of an existing Fax Application inside the 'data' attribute of the response.",
      operationId: 'getFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax_applications/:id',
    describeRoute({
      description:
        'Permanently deletes a Fax Application. Deletion may be prevented if the application is in use by phone numbers.',
      operationId: 'DeleteFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Deletes a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fax_applications/:id',
    describeRoute({
      description:
        'Updates settings of an existing Fax Application based on the parameters of the request.',
      operationId: 'UpdateFaxApplication',
      responses: {
        '200': FaxApplicationResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update a Fax Application',
      tags: ['Programmable Fax Applications'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    validator('json', UpdateFaxApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
