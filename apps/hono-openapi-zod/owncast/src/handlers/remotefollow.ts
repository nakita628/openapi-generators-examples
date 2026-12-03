import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: {
          'application/json': {
            schema: resolver(z.object({ redirectUrl: z.string().exactOptional() })),
          },
        },
      },
      '400': _400Response,
    },
  }),
  validator('json', z.object({ account: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
