import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CancelWorldGenerationJobResponseSchema,
} from '../components'

export const cancelWorldGenerationJobHandler = new Hono().post(
  '/cancelWorldGenerationJob',
  describeRoute({
    operationId: 'CancelWorldGenerationJob',
    description: 'Cancels the specified world generator job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CancelWorldGenerationJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      job: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (arn) of the world generator job to cancel.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
