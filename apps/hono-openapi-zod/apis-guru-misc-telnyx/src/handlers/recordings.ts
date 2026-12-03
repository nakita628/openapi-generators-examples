import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[conference_id]': z
          .string()
          .meta({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })
          .exactOptional(),
        'filter[created_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
