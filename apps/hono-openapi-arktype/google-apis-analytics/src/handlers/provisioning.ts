import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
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
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', AccountTreeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
