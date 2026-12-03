import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _400Response } from '../components'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  describeRoute({
    summary: 'Request remote follow',
    operationId: 'RemoteFollow',
    tags: ['Internal', 'Social'],
    responses: {
      '200': {
        description: 'Contains redirect URL remote follow follow',
        content: { 'application/json': { schema: resolver(type({ 'redirectUrl?': 'string' })) } },
      },
      '400': _400Response,
    },
  }),
  validator('json', type({ 'account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
