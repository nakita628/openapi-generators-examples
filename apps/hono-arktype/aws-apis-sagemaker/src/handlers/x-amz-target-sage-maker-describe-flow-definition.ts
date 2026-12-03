import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFlowDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeFlowDefinition'",
    }),
  ),
  sValidator('json', DescribeFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
