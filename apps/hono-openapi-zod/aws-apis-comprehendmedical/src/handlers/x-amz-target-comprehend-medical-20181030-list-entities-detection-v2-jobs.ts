import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ListEntitiesDetectionV2JobsResponseSchema,
  ListEntitiesDetectionV2JobsRequestSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    describeRoute({
      operationId: 'ListEntitiesDetectionV2Jobs',
      description: 'Gets a list of medical entity detection jobs that you have submitted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListEntitiesDetectionV2JobsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': z.literal('ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'),
      }),
    ),
    validator('json', ListEntitiesDetectionV2JobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
