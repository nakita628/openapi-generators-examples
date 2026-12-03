import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAssociateEnclaveCertificateIamRoleRouter = t.router({
  getActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(
      type({
        CertificateArn: 'string',
        RoleArn: 'string',
        'DryRun?': 'boolean',
        Action: "'AssociateEnclaveCertificateIamRole'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnclaveCertificateIamRole: t.procedure
    .input(type({ Action: "'AssociateEnclaveCertificateIamRole'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
