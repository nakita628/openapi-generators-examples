import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DeleteLocationResponseSchema,
  DeleteLocationRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDeleteLocationHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteLocation',
  describeRoute({
    operationId: 'DeleteLocation',
    description: 'Deletes the configuration of a location used by DataSync. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteLocationResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'FmrsService.DeleteLocation'",
    }),
  ),
  validator('json', DeleteLocationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
