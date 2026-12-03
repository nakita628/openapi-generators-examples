import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ type: v.string() })),
  validator('query', v.partial(v.object({ expand: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
