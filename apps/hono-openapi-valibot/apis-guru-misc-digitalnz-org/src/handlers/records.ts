import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.object({}),
                  v.metadata({
                    examples: [{ errors: 'Record with ID *record_id* was not found' }],
                  }),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(v.object({})),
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
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
      }),
    ),
    validator('query', v.partial(v.object({ fields: v.string() }))),
    validator('header', v.partial(v.object({ 'authentication-token': v.string() }))),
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
                v.partial(
                  v.object({
                    page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Current page.'),
                      v.metadata({ examples: [1] }),
                    ),
                    per_page: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Requested amount of records shown per page of results.'),
                      v.metadata({ examples: [5] }),
                    ),
                    records: v.array(RecordSchema),
                    request_url: v.pipe(
                      v.string(),
                      v.description('The URL of current page of results.'),
                      v.metadata({
                        examples: [
                          'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
                        ],
                      }),
                    ),
                    result_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of matching search results.'),
                      v.metadata({ examples: [1907] }),
                    ),
                  }),
                ),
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
                v.pipe(
                  v.object({}),
                  v.metadata({
                    examples: [{ errors: 'Record with ID *record_id* was not found' }],
                  }),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(v.object({})),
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
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ fields: v.string(), mlt_fields: v.string(), filtering: v.string() })),
    ),
    validator('header', v.partial(v.object({ 'authentication-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
