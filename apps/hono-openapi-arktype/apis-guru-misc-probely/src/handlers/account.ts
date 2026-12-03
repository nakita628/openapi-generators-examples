import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { AccountResponse, UnauthorizedErrorResponse } from '../components'

export const accountHandler = new Hono().get(
  '/account/',
  describeRoute({
    responses: { '200': AccountResponse, '401': UnauthorizedErrorResponse },
    summary: 'Retrieve account information',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
