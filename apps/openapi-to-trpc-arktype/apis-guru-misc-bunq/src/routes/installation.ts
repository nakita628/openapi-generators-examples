import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationSchema,
  InstallationServerPublicKeyListingSchema,
} from '../components'

const t = initTRPC.create()

export const installationRouter = t.router({
  getInstallation: t.procedure.output(type(InstallationListingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInstallation: t.procedure
    .input(InstallationSchema)
    .output(InstallationCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationInstallationIDServerPublicKey: t.procedure
    .input(type({ installationID: 'number.integer' }))
    .output(type(InstallationServerPublicKeyListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstallationItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(InstallationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
