import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribePatchGroupStateResultSchema,
  DescribePatchGroupStateRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribePatchGroupStateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
  describeRoute({
    operationId: 'DescribePatchGroupState',
    description:
      'Returns high-level aggregated patch compliance state information for a patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePatchGroupStateResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': "'AmazonSSM.DescribePatchGroupState'",
    }),
  ),
  validator('json', DescribePatchGroupStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
