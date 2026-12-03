import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OvertureService.DescribeLags'",
    }),
  ),
  validator('json', DescribeLagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
