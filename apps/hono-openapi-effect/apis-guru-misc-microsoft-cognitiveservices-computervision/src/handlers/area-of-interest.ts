import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AreaOfInterestResultSchema,
  ComputerVisionErrorSchema,
  ImageUrlSchema,
} from '../components'

export const areaOfInterestHandler = new Hono().post(
  '/areaOfInterest',
  describeRoute({
    description:
      'This operation returns a bounding box around the most important area of the image.\r\nA successful response will be returned in JSON. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
    operationId: 'GetAreaOfInterest',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful GetAreaOfInterest request': {
                $ref: '#/components/examples/Successful_GetAreaOfInterest_request',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(AreaOfInterestResultSchema)),
          },
        },
        description: 'The response includes the extracted area of interest in JSON format.',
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
