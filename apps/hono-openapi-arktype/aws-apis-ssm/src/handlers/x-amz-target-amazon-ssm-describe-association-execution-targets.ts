import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeAssociationExecutionTargets'",
    }),
  ),
  validator('json', DescribeAssociationExecutionTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
