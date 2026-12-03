import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  DescribeNodeAssociationStatusResponseSchema,
  DescribeNodeAssociationStatusRequestSchema,
} from '../components'

export const xAmzTargetOpsWorksCmV20161101DescribeNodeAssociationStatusHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
  describeRoute({
    operationId: 'DescribeNodeAssociationStatus',
    description:
      '<p> Returns the current status of an existing association or disassociation request. </p> <p> A <code>ResourceNotFoundException</code> is thrown when no recent association or disassociation request with the specified token is found, or when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeNodeAssociationStatusResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'),
    }),
  ),
  validator('json', DescribeNodeAssociationStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
