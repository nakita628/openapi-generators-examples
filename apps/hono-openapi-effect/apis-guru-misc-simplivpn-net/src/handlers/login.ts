import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserLoginSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description:
      'This route allows you to login a user. The response will give you a Bearer auth token to use with all rquests pertaining to the user. This token expires in 7 days, so for every request you should check if you get an unauthorized responsve and re-validate the login if needed.',
    operationId: 'Login',
    responses: { '200': { description: 'Success' } },
    summary: 'Login',
    tags: ['SimpliVPNAPI'],
  }),
  validator('json', Schema.toStandardSchemaV1(UserLoginSchema)),
  (c) => { throw new Error('Not implemented') },
)
