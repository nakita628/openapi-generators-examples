import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.DescribeAccountAttributes'),
    }),
  ),
  validator('json', DescribeAccountAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
