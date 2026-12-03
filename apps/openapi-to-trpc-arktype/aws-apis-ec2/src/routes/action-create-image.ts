import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BlockDeviceMappingSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateImageRouter = t.router({
  getActionCreateImage: t.procedure
    .input(
      type({
        'BlockDeviceMapping?': type(type(BlockDeviceMappingSchema).and('unknown')).array(),
        'Description?': 'string',
        'DryRun?': 'boolean',
        InstanceId: 'string',
        Name: 'string',
        'NoReboot?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateImage: t.procedure
    .input(type({ Action: "'CreateImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
