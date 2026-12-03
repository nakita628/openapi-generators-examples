import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const formHandler = new Hono().put(
  '/form/primitive',
  describeRoute({
    operationId: 'encoding_form',
    summary: 'Form style serialization',
    description: 'Form style serialization',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'form',
    z.object({
      primitive: z.string().exactOptional(),
      array: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object: z
        .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
