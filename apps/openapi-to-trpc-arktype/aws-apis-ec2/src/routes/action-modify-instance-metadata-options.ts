import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyInstanceMetadataOptionsRouter = t.router({
  getActionModifyInstanceMetadataOptions: t.procedure
    .input(
      type({
        InstanceId: 'string',
        'HttpTokens?': "'optional' | 'required'",
        'HttpPutResponseHopLimit?': 'number.integer',
        'HttpEndpoint?': "'disabled' | 'enabled'",
        'DryRun?': 'boolean',
        'HttpProtocolIpv6?': "'disabled' | 'enabled'",
        'InstanceMetadataTags?': "'disabled' | 'enabled'",
        Action: "'ModifyInstanceMetadataOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMetadataOptions: t.procedure
    .input(type({ Action: "'ModifyInstanceMetadataOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
