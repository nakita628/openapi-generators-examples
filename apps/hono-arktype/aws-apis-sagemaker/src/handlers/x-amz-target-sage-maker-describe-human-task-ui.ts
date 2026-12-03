import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeHumanTaskUiRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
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
      'x-amz-target': "'SageMaker.DescribeHumanTaskUi'",
    }),
  ),
  sValidator('json', DescribeHumanTaskUiRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
