import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CertificateSchema } from '../components'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CertificateSchema) } },
        description: 'Successful GET on Certificate resource',
      },
    },
    summary: 'Get the latest certificate of a type',
    tags: ['Authentication'],
  }),
  validator('param', z.object({ type: z.string() })),
  validator('query', z.object({ expand: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
