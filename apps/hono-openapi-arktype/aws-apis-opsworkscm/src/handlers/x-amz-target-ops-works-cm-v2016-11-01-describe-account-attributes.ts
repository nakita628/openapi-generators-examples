import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeAccountAttributesResponseSchema,
  DescribeAccountAttributesRequestSchema,
} from '../components'

export const xAmzTargetOpsWorksCmV20161101DescribeAccountAttributesHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
  describeRoute({
    operationId: 'DescribeAccountAttributes',
    description:
      '<p> Describes your OpsWorks-CM account attributes. </p> <p> This operation is synchronous. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAccountAttributesResponseSchema) },
        },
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
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeAccountAttributes'",
    }),
  ),
  validator('json', DescribeAccountAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
