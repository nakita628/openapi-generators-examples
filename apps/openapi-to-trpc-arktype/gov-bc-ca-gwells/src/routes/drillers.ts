import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PersonListSchema, PersonNameSchema } from '../components'

const t = initTRPC.create()

export const drillersRouter = t.router({
  getDrillers: t.procedure
    .input(
      type({
        'search?': 'string',
        'ordering?': 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(type(PersonListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersNames: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(PersonNameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDrillersPersonGuidFiles: t.procedure
    .input(type({ person_guid: 'string' }))
    .output(
      type({
        'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
        'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
