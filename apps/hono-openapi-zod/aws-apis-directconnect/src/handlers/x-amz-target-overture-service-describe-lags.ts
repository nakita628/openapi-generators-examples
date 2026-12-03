import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DescribeLags'),
    }),
  ),
  validator('json', DescribeLagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
