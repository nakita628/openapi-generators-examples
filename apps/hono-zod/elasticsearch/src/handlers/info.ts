import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesClusterInfoTargetSchema } from '../components'

export const infoHandler = new Hono().get(
  '/_info/:target',
  sValidator(
    'param',
    z.object({
      target: z.union([
        TypesClusterInfoTargetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesClusterInfoTargetSchema),
        ),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
