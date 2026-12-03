import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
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
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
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
    validator('param', z.object({ id: TypesIdSchema })),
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
                z.object({
                  id: TypesIdSchema.meta({ description: 'Identifier for the search.' }),
                  is_partial: z
                    .boolean()
                    .meta({
                      description:
                        'If true, the search request is still executing. If false, the search is completed.',
                    }),
                  is_running: z
                    .boolean()
                    .meta({
                      description:
                        'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
                    }),
                  start_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
                    description:
                      'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
                  }).exactOptional(),
                  expiration_time_in_millis: TypesEpochTimeUnitMillisSchema.meta({
                    description:
                      'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
                  }).exactOptional(),
                  completion_status: z
                    .number()
                    .meta({
                      description:
                        'For a completed search shows the http status code of the completed search.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
