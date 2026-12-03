import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BlockDeviceMappingSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterImageRouter = t.router({
  getActionRegisterImage: t.procedure
    .input(
      type({
        'ImageLocation?': 'string',
        'Architecture?': "'i386' | 'x86_64' | 'arm64' | 'x86_64_mac' | 'arm64_mac'",
        'BlockDeviceMapping?': type(type(BlockDeviceMappingSchema).and('unknown')).array(),
        'Description?': 'string',
        'DryRun?': 'boolean',
        'EnaSupport?': 'boolean',
        'KernelId?': 'string',
        Name: 'string',
        'BillingProduct?': type(type(StringSchema).and('unknown')).array(),
        'RamdiskId?': 'string',
        'RootDeviceName?': 'string',
        'SriovNetSupport?': 'string',
        'VirtualizationType?': 'string',
        'BootMode?': "'legacy-bios' | 'uefi' | 'uefi-preferred'",
        'TpmSupport?': "'v2.0'",
        'UefiData?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 64000 || ctx.mustBe('at most 64000 characters'),
          ),
        'ImdsSupport?': "'v2.0'",
        Action: "'RegisterImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterImage: t.procedure
    .input(type({ Action: "'RegisterImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
