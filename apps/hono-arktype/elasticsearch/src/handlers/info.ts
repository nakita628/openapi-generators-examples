import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesClusterInfoTargetSchema } from '../components'

export const infoHandler = new Hono().get(
  '/_info/:target',
  sValidator(
    'param',
    type({
      target: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          TypesClusterInfoTargetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(TypesClusterInfoTargetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
