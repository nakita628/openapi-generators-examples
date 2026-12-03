import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DeleteWorkGroupOutputSchema,
  DeleteWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaDeleteWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
  describeRoute({
    operationId: 'DeleteWorkGroup',
    description:
      'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteWorkGroupOutputSchema) } },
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
      'x-amz-target': "'AmazonAthena.DeleteWorkGroup'",
    }),
  ),
  validator('json', DeleteWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
