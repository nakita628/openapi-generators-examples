import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorMessageSchema, ResponseMessageSchema } from '../components'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  describeRoute({
    description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
    operationId: 'institution_hrfeed_upload',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ResponseMessageSchema) } },
        description: 'OK',
      },
      '400': { description: 'Bad Request' },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        description: 'Forbidden',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ OAuth2: ['all'] }],
    summary: 'Private Institution HRfeed Upload',
    tags: ['institutions'],
  }),
  validator(
    'form',
    z.object({
      hrfeed: z
        .file()
        .meta({ description: 'You can find an example in the Hr Feed section' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
