import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateEnclaveCertificateIamRoleRouter = t.router({
  getActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(
      type({
        CertificateArn: 'string',
        RoleArn: 'string',
        'DryRun?': 'boolean',
        Action: "'DisassociateEnclaveCertificateIamRole'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnclaveCertificateIamRole: t.procedure
    .input(type({ Action: "'DisassociateEnclaveCertificateIamRole'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
