import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  StopBgpFailoverTestResponseSchema,
  StopBgpFailoverTestRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceStopBgpFailoverTestHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.StopBgpFailoverTest',
  describeRoute({
    operationId: 'StopBgpFailoverTest',
    description: 'Stops the virtual interface failover test.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopBgpFailoverTestResponseSchema) } },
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
      'x-amz-target': "'OvertureService.StopBgpFailoverTest'",
    }),
  ),
  validator('json', StopBgpFailoverTestRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
