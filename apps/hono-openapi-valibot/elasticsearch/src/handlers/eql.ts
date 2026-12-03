import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  EqlTypesEqlSearchResponseBaseSchema,
} from '../components'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Get async EQL search results',
      description:
        'Get the current status and available results for an async EQL search or a stored synchronous EQL search.',
      operationId: 'eql-get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(EqlTypesEqlSearchResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
      'query',
      v.object({
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_eql/search/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Delete an async EQL search',
      description:
        'Delete an async EQL search or a stored synchronous EQL search.\nThe API also deletes results for the search.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
      operationId: 'eql-delete',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_eql/search/status/:id',
    describeRoute({
      tags: ['eql'],
      summary: 'Get the async EQL status',
      description:
        'Get the current status for an async EQL search or a stored synchronous EQL search without returning results.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'eql-get-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(TypesIdSchema, v.description('Identifier for the search.')),
                  is_partial: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, the search request is still executing. If false, the search is completed.',
                    ),
                  ),
                  is_running: v.pipe(
                    v.boolean(),
                    v.description(
                      'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
                    ),
                  ),
                  start_time_in_millis: v.optional(
                    v.pipe(
                      TypesEpochTimeUnitMillisSchema,
                      v.description(
                        'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
                      ),
                    ),
                  ),
                  expiration_time_in_millis: v.optional(
                    v.pipe(
                      TypesEpochTimeUnitMillisSchema,
                      v.description(
                        'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
                      ),
                    ),
                  ),
                  completion_status: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'For a completed search shows the http status code of the completed search.',
                      ),
                    ),
                  ),
                }),
              ),
              examples: {
                EqlGetStatusResponseExample1: {
                  description:
                    'A successful response for getting status information for an async EQL search.',
                  value:
                    '{\n  "id": "FmNJRUZ1YWZCU3dHY1BIOUhaenVSRkEaaXFlZ3h4c1RTWFNocDdnY2FSaERnUTozNDE=",\n  "is_running" : true,\n  "is_partial" : true,\n  "start_time_in_millis" : 1611690235000,\n  "expiration_time_in_millis" : 1611690295000\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
