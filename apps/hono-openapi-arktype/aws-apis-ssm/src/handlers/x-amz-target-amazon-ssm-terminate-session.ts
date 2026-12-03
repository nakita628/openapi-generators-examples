import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  TerminateSessionResponseSchema,
  TerminateSessionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmTerminateSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.TerminateSession',
  describeRoute({
    operationId: 'TerminateSession',
    description:
      "Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TerminateSessionResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AmazonSSM.TerminateSession'",
    }),
  ),
  validator('json', TerminateSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
