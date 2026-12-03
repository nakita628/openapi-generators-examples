import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  DeprecateSystemTemplateResponseSchema,
  DeprecateSystemTemplateRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
    describeRoute({
      deprecated: true,
      operationId: 'DeprecateSystemTemplate',
      description: 'Deprecates the specified system.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeprecateSystemTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
        'x-amz-target': "'IotThingsGraphFrontEndService.DeprecateSystemTemplate'",
      }),
    ),
    validator('json', DeprecateSystemTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
