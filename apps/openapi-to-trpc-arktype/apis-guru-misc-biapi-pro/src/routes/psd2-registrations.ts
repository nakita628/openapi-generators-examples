import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Psd2RegistrationLogSchema, Psd2RegistrationSchema } from '../components'

const t = initTRPC.create()

export const psd2RegistrationsRouter = t.router({
  getPsd2Registrations: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        psd2registrations: type(Psd2RegistrationSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2Registration: t.procedure
    .input(type({ 'id_psd2-registration': 'number.integer', 'expand?': 'string' }))
    .output(Psd2RegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPsd2RegistrationsIdPsd2registrationLogs: t.procedure
    .input(
      type({
        id_psd2registration: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    )
    .output(
      type({
        psd2registrationlogs: type(Psd2RegistrationLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
