import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListByoipCidrsResponseSchema,
  ListByoipCidrsRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
  describeRoute({
    operationId: 'ListByoipCidrs',
    description:
      'Lists the IP address ranges that were specified in calls to <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/ProvisionByoipCidr.html">ProvisionByoipCidr</a>, including the current state and a history of state changes.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListByoipCidrsResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'GlobalAccelerator_V20180706.ListByoipCidrs'",
    }),
  ),
  validator('json', ListByoipCidrsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
