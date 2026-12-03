import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ComputerVisionErrorSchema, DetectResultSchema, ImageUrlSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  describeRoute({
    description:
      'Performs object detection on the specified image.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
    operationId: 'DetectObjects',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful DetectObjects request': {
                $ref: '#/components/examples/Successful_DetectObjects_request',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(DetectResultSchema)),
          },
        },
        description: 'The response include the detected objects in JSON format.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ComputerVisionErrorSchema)),
          },
        },
        description: 'Error response.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
