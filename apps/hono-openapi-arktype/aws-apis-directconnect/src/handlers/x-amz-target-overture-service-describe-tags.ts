import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DescribeTagsResponseSchema,
  DescribeTagsRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeTags',
  describeRoute({
    operationId: 'DescribeTags',
    description: 'Describes the tags associated with the specified Direct Connect resources.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTagsResponseSchema) } },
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
      'x-amz-target': "'OvertureService.DescribeTags'",
    }),
  ),
  validator('json', DescribeTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
