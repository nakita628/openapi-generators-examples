import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type({})) },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(type({})),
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
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: "'json' | 'xml'",
      }),
    ),
    validator('query', type({ 'fields?': 'string' })),
    validator('header', type({ 'authentication-token?': 'string' })),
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
                type({
                  'page?': type('number.integer').describe('Current page.'),
                  'per_page?': type('number.integer').describe(
                    'Requested amount of records shown per page of results.',
                  ),
                  'records?': type(RecordSchema).array(),
                  'request_url?': type('string').describe('The URL of current page of results.'),
                  'result_count?': type('number.integer').describe(
                    'Total number of matching search results.',
                  ),
                }),
              ),
            },
          },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(type({})),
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
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: "'json' | 'xml'",
      }),
    ),
    validator(
      'query',
      type({ 'fields?': 'string', 'mlt_fields?': 'string', 'filtering?': 'string' }),
    ),
    validator('header', type({ 'authentication-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
