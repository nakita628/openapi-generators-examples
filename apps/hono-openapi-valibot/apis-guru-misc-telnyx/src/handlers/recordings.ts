import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ListRecordingsResponseResponse,
  NotFoundResponseResponse,
  RecordingResponseResponse,
  UnauthorizedResponseResponse,
  UnprocessableEntityResponseResponse,
} from '../components'

export const recordingsHandler = new Hono()
  .get(
    '/recordings',
    describeRoute({
      description: 'Lists recordings for the authenticated user',
      operationId: 'listRecordings',
      responses: {
        '200': ListRecordingsResponseResponse,
        '401': UnauthorizedResponseResponse,
        '422': UnprocessableEntityResponseResponse,
      },
      summary: 'List recordings',
      tags: ['Recordings Commands'],
    }),
    validator(
      'query',
      v.object({
        'filter[conference_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })),
        ),
        'filter[created_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[created_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recordings/:id',
    describeRoute({
      description: "Retrieve a recording from the authenticated user's recordings",
      operationId: 'retrieveRecording',
      responses: {
        '200': RecordingResponseResponse,
        '401': UnauthorizedResponseResponse,
        '404': NotFoundResponseResponse,
      },
      summary: 'Retrieve a recording',
      tags: ['Recordings Commands'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
