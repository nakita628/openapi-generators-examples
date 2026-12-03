import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        primitive: v.string(),
        array: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        object: v.partial(v.object({ foo: v.string(), bar: v.string() })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
