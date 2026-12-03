import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeHumanTaskUiResponseSchema,
  DescribeHumanTaskUiRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
  describeRoute({
    operationId: 'DescribeHumanTaskUi',
    description:
      'Returns information about the requested human task user interface (worker task template).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeHumanTaskUiResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeHumanTaskUi'",
    }),
  ),
  validator('json', DescribeHumanTaskUiRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
