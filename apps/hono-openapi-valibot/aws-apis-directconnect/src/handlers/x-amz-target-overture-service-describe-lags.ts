import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  LagsSchema,
  DescribeLagsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeLagsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeLags',
  describeRoute({
    operationId: 'DescribeLags',
    description: 'Describes all your link aggregation groups (LAG) or the specified LAG.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LagsSchema) } },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OvertureService.DescribeLags'),
    }),
  ),
  validator('json', DescribeLagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
