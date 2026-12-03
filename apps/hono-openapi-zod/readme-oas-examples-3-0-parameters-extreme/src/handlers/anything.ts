import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  describeRoute({
    summary: 'Utilizes all available parameter types.',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'param',
    z.object({ id: z.coerce.bigint().pipe(z.int64()), id2: z.coerce.bigint().pipe(z.int64()) }),
  ),
  validator(
    'query',
    z.object({ queryParam: z.string().exactOptional(), queryParam2: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-header-value': z.string().exactOptional(),
      'x-header-data': z.string().exactOptional(),
    }),
  ),
  validator(
    'cookie',
    z.object({
      cookieString: z.string().exactOptional(),
      cookieInt: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
