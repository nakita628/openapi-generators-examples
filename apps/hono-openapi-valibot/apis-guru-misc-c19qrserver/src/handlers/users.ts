import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { UserRecordSchema, UnauthorizedResponse } from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    description: "Retrieve the information associated with all team members' user records\n",
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(UserRecordSchema)) } },
        description: 'Success',
      },
      '401': UnauthorizedResponse,
    },
    summary: "Retrieve the information associated with all team members' user records",
    tags: ['Team Members'],
  }),
  (c) => { throw new Error('Not implemented') },
)
