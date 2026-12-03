import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnableUserSchema } from '../components'

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  describeRoute({
    description:
      "This route allows VPN Admin user's to check if a specific username is available before registering an account username. This route can only be called using your api key supplied to you from SimpliVPN.",
    operationId: 'UsernameAvailable',
    responses: { '200': { description: 'Success' } },
    summary: 'UsernameAvailable',
    tags: ['SimpliVPNAPI'],
  }),
  validator('json', Schema.toStandardSchemaV1(EnableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
