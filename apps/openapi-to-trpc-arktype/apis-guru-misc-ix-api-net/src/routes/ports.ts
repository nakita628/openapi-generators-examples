import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortSchema } from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPorts: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'media_type?': 'string',
        'pop?': 'string',
        'name?': 'string',
        'external_ref?': 'string',
        'device?': 'string',
        'speed?': 'string',
        'connection?': 'string',
      }),
    )
    .output(type(PortSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(PortSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
