import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'",
      }),
    ),
    validator('json', GetNamespaceDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
