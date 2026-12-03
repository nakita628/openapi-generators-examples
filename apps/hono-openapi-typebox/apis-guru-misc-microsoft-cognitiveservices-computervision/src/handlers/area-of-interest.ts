import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AreaOfInterestResultSchema,
  ComputerVisionErrorSchema,
  ImageUrlSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(AreaOfInterestResultSchema)),
          },
        },
        description: 'The response includes the extracted area of interest in JSON format.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
