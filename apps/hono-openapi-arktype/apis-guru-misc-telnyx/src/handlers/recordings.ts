import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[conference_id]?': 'string',
        'filter[created_at][gte]?': 'string',
        'filter[created_at][lte]?': 'string',
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
