import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  StsAuthRequestSchema,
  AuthenticationTokenSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  BadRequestResponse,
} from '../components'

export const stsHandler = new Hono().post(
  '/sts/login',
  describeRoute({
    tags: ['experimental'],
    operationId: 'stsLogin',
    summary: 'perform a login with STS',
    security: [],
    responses: {
      '200': {
        description: 'successful STS login',
        content: { 'application/json': { schema: resolver(AuthenticationTokenSchema) } },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  validator('json', StsAuthRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
