import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionsSchema, CISOrgSettingsSchema, OrganisationsSchema } from '../components'

const t = initTRPC.create()

export const OrganisationRouter = t.router({
  getOrganisation: t.procedure.output(OrganisationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationActions: t.procedure.output(ActionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationOrganisationIDCISSettings: t.procedure
    .input(type({ OrganisationID: 'string.uuid' }))
    .output(CISOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
