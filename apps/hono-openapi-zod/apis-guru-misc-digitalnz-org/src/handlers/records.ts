import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { RecordSchema, KeyErrorResponse } from '../components'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    describeRoute({
      description:
        'If you know its `record_id` you can use this endpoint to view all metadata associated with that specific record.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RecordSchema) } },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({})
                  .meta({ examples: [{ errors: 'Record with ID *record_id* was not found' }] }),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(z.object({})),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'View metadata associated with a single record.',
      tags: ['API calls'],
    }),
    validator(
      'param',
      z.object({
        record_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['json', 'xml']),
      }),
    ),
    validator('query', z.object({ fields: z.string().exactOptional() })),
    validator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    describeRoute({
      description:
        'This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  page: z
                    .int()
                    .meta({ description: 'Current page.', examples: [1] })
                    .exactOptional(),
                  per_page: z
                    .int()
                    .meta({
                      description: 'Requested amount of records shown per page of results.',
                      examples: [5],
                    })
                    .exactOptional(),
                  records: z.array(RecordSchema).exactOptional(),
                  request_url: z
                    .string()
                    .meta({
                      description: 'The URL of current page of results.',
                      examples: [
                        'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
                      ],
                    })
                    .exactOptional(),
                  result_count: z
                    .int()
                    .meta({
                      description: 'Total number of matching search results.',
                      examples: [1907],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({})
                  .meta({ examples: [{ errors: 'Record with ID *record_id* was not found' }] }),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(z.object({})),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'The "More Like This" call returns similar records to the specified ID.\n',
      tags: ['API calls'],
    }),
    validator(
      'param',
      z.object({
        record_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['json', 'xml']),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        mlt_fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'authentication-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
