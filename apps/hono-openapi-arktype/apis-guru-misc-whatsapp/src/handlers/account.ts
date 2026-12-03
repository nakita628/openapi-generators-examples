import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  RequestCodeResponseSchema,
  SetShardsRequestBodySchema,
} from '../components'

export const accountHandler = new Hono()
  .post(
    '/account',
    describeRoute({
      deprecated: false,
      operationId: 'RequestCode',
      responses: {
        '201': {
          description:
            'Created: the account already exists. You are already registered, so you do not need to do anything else.',
        },
        '202': {
          content: { 'application/json': { schema: resolver(RequestCodeResponseSchema) } },
          description:
            'Created: the account does not exist. Depending on the method selected in the request, check your SMS or voice number for the registration code.',
        },
      },
      summary: 'Request-Code',
      tags: ['Registration'],
    }),
    validator('json', RequestCodeRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/shards',
    describeRoute({
      deprecated: false,
      operationId: 'SetShards',
      responses: { '200': { description: '' } },
      summary: 'Set-Shards',
      tags: ['Application'],
    }),
    validator('json', SetShardsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verify',
    describeRoute({
      deprecated: false,
      operationId: 'RegisterAccount',
      responses: { '200': { description: '' } },
      summary: 'Register-Account',
      tags: ['Registration'],
    }),
    validator('json', RegisterAccountRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
