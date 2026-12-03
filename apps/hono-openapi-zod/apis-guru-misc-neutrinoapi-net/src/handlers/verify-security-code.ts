import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, VerifySecurityCodeResponseSchema } from '../components'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  describeRoute({
    deprecated: false,
    description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
    operationId: 'VerifySecurityCode',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(VerifySecurityCodeResponseSchema) } },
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
    summary: 'Verify Security Code',
    tags: ['Telephony'],
  }),
  validator(
    'query',
    z.object({ 'security-code': z.string(), 'limit-by': z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
