import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  PredictOutputSchema,
  PredictInputSchema,
  LimitExceededExceptionSchema,
  PredictorNotMountedExceptionSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212PredictHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.Predict',
  describeRoute({
    operationId: 'Predict',
    description:
      '<p>Generates a prediction for the observation using the specified <code>ML Model</code>.</p> <p> <b>Note:</b> Not all response parameters will be populated. Whether a response parameter is populated depends on the type of model requested.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PredictOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '484': {
        description: 'PredictorNotMountedException',
        content: { 'application/json': { schema: resolver(PredictorNotMountedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonML_20141212.Predict'),
    }),
  ),
  validator('json', PredictInputSchema),
  (c) => { throw new Error('Not implemented') },
)
