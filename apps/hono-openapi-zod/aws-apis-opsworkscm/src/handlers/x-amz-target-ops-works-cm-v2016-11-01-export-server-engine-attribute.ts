import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  ExportServerEngineAttributeResponseSchema,
  ExportServerEngineAttributeRequestSchema,
} from '../components'

export const xAmzTargetOpsWorksCmV20161101ExportServerEngineAttributeHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
  describeRoute({
    operationId: 'ExportServerEngineAttribute',
    description:
      '<p> Exports a specified server engine attribute as a base64-encoded string. For example, you can export user data that you can use in EC2 to associate nodes with a server. </p> <p> This operation is synchronous. </p> <p> A <code>ValidationException</code> is raised when parameters of the request are not valid. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. An <code>InvalidStateException</code> is thrown when the server is in any of the following states: CREATING, TERMINATED, FAILED or DELETING. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ExportServerEngineAttributeResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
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
      'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'),
    }),
  ),
  validator('json', ExportServerEngineAttributeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
