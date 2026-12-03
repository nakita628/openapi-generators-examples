import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, EmailVerifyResponseSchema } from '../components'

export const emailVerifyHandler = new Hono().get(
  '/email-verify',
  describeRoute({
    deprecated: false,
    description: 'SMTP based email address verification',
    operationId: 'EmailVerify',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EmailVerifyResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Email Verify',
    tags: ['Security and Networking'],
  }),
  validator(
    'query',
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
