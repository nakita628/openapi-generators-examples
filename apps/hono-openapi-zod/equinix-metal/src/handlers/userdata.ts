import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  describeRoute({
    description: 'Validates user data (Userdata)',
    operationId: 'validateUserdata',
    responses: {
      '204': { description: 'no content' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unauthorized',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'unprocessable entity',
      },
    },
    summary: 'Validate user data',
    tags: ['Userdata'],
  }),
  validator('query', z.object({ userdata: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
