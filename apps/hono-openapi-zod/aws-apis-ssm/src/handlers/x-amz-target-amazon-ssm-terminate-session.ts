import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.TerminateSession'),
    }),
  ),
  validator('json', TerminateSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
