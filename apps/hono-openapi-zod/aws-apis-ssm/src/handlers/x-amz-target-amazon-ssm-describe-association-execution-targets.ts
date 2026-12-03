import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  AssociationDoesNotExistSchema,
  InvalidNextTokenSchema,
  DescribeAssociationExecutionTargetsResultSchema,
  DescribeAssociationExecutionTargetsRequestSchema,
  AssociationExecutionDoesNotExistSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAssociationExecutionTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
  describeRoute({
    operationId: 'DescribeAssociationExecutionTargets',
    description: 'Views information about a specific execution of a specific association.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAssociationExecutionTargetsResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '483': {
        description: 'AssociationExecutionDoesNotExist',
        content: {
          'application/json': { schema: resolver(AssociationExecutionDoesNotExistSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonSSM.DescribeAssociationExecutionTargets'),
    }),
  ),
  validator('json', DescribeAssociationExecutionTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
