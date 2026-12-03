import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpSettingsApiDeclarativeValue: t.procedure
    .input(
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpSettingsApiDeclarativeValueSensitive: t.procedure
    .input(
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSettingsApiDeclarativeForms: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DeclarativeFormSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
