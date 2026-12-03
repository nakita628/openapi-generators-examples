import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesClusterInfoTargetSchema } from '../components'

export const infoHandler = new Hono().get(
  '/_info/:target',
  sValidator(
    'param',
    v.object({
      target: v.union([
        TypesClusterInfoTargetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesClusterInfoTargetSchema),
        ),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
