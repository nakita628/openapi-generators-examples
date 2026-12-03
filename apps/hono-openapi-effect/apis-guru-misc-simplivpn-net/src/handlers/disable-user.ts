import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DisableUserSchema } from '../components'

export const disableUserHandler = new Hono().post(
  '/disable-user',
  describeRoute({
    description: "This route allows you to disable a user's vpn access.",
    operationId: 'DisableUser',
    responses: { '200': { description: 'Success' } },
    summary: 'DisableUser',
    tags: ['SimpliVPNAPI'],
  }),
  validator('json', Schema.toStandardSchemaV1(DisableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
