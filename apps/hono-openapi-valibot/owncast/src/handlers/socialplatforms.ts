import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { SocialHandleSchema, _500Response } from '../components'

export const socialplatformsHandler = new Hono().get(
  '/socialplatforms',
  describeRoute({
    summary: 'Get all social platforms',
    operationId: 'GetAllSocialPlatforms',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'The list of social platforms',
        content: {
          'application/json': { schema: resolver(v.record(v.string(), SocialHandleSchema)) },
        },
      },
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
