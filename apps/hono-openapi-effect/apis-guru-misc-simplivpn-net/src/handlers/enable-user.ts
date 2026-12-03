import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnableUserSchema } from '../components'

export const enableUserHandler = new Hono().post(
  '/enable-user',
  describeRoute({
    description:
      "This route allows you to enable a user's vpn access. This route can only be called using your user's Bearer Auth token.",
    operationId: 'EnableUser',
    responses: { '200': { description: 'Success' } },
    summary: 'EnableUser',
    tags: ['SimpliVPNAPI'],
  }),
  validator('json', Schema.toStandardSchemaV1(EnableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
