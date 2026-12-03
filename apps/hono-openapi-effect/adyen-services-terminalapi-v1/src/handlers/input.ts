import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputRequestSchema, InputResponseSchema } from '../components'

export const inputHandler = new Hono().post(
  '/input',
  describeRoute({
    description:
      'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
    summary: 'Input Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InputResponseSchema)) },
        },
        description:
          'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(InputRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
