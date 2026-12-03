import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  GetNamespaceDeletionStatusResponseSchema,
  GetNamespaceDeletionStatusRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    describeRoute({
      deprecated: true,
      operationId: 'GetNamespaceDeletionStatus',
      description: 'Gets the status of a namespace deletion task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetNamespaceDeletionStatusResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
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
        'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'),
      }),
    ),
    validator('json', GetNamespaceDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
