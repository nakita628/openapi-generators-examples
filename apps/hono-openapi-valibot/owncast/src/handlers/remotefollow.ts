import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ redirectUrl: v.string() }))),
          },
        },
      },
      '400': _400Response,
    },
  }),
  validator('json', v.partial(v.object({ account: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
