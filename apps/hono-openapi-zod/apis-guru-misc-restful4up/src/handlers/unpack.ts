import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const unpackHandler = new Hono().post(
  '/unpack',
  describeRoute({
    description: 'try to unpack the given file',
    operationId: 'unpack',
    responses: {
      '200': { content: { '*/*': { schema: resolver(z.file()) } }, description: 'Ok' },
      '400': {
        content: { '*/*': { schema: resolver(ErrorSchema) } },
        description: 'request error',
      },
      '500': { content: { '*/*': { schema: resolver(ErrorSchema) } }, description: 'server error' },
    },
  }),
  validator('form', z.object({ file: z.file().meta({ description: 'file' }) })),
  (c) => { throw new Error('Not implemented') },
)
