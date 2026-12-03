import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DisplayRequestSchema, DisplayResponseSchema } from '../components'

export const displayHandler = new Hono().post(
  '/display',
  describeRoute({
    description:
      'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
    summary: 'Display Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisplayResponseSchema)),
          },
        },
        description:
          'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DisplayRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
