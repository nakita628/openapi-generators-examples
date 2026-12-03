import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, EmailValidateResponseSchema } from '../components'

export const emailValidateHandler = new Hono().get(
  '/email-validate',
  describeRoute({
    deprecated: false,
    description: 'Parse, validate and clean an email address',
    operationId: 'EmailValidate',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EmailValidateResponseSchema) } },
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
    summary: 'Email Validate',
    tags: ['Data Tools'],
  }),
  validator(
    'query',
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
