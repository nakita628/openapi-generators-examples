import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountTicketSchema,
  AccountTreeRequestSchema,
  AccountTreeResponseSchema,
} from '../components'

export const provisioningHandler = new Hono()
  .post(
    '/provisioning/createAccountTicket',
    describeRoute({
      description: 'Creates an account ticket.',
      operationId: 'analytics.provisioning.createAccountTicket',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTicketSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.provision'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.provision'],
        },
      ],
      tags: ['provisioning'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountTicketSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provisioning/createAccountTree',
    describeRoute({
      description: 'Provision account.',
      operationId: 'analytics.provisioning.createAccountTree',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTreeResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.provision'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.provision'],
        },
      ],
      tags: ['provisioning'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountTreeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
