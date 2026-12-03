import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetWorkGroupOutputSchema,
  GetWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
  describeRoute({
    operationId: 'GetWorkGroup',
    description: 'Returns information about the workgroup with the specified name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetWorkGroupOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'AmazonAthena.GetWorkGroup'",
    }),
  ),
  validator('json', GetWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
