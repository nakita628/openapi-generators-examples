import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetAssociatedEnclaveCertificateIamRolesRouter = t.router({
  getActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(
      type({
        CertificateArn: 'string',
        'DryRun?': 'boolean',
        Action: "'GetAssociatedEnclaveCertificateIamRoles'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAssociatedEnclaveCertificateIamRoles: t.procedure
    .input(type({ Action: "'GetAssociatedEnclaveCertificateIamRoles'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
