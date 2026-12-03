import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateInstanceEventWindowRouter = t.router({
  getActionDisassociateInstanceEventWindow: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceEventWindowId: 'string',
        AssociationTarget: type({
          'InstanceIds?': type(InstanceIdListSchema).and(
            type('unknown').describe(
              'The IDs of the instances to disassociate from the event window.',
            ),
          ),
          'InstanceTags?': type(TagListSchema).and(
            type('unknown').describe(
              'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
            ),
          ),
          'DedicatedHostIds?': type(DedicatedHostIdListSchema).and(
            type('unknown').describe(
              'The IDs of the Dedicated Hosts to disassociate from the event window.',
            ),
          ),
        }).describe('The targets to disassociate from the specified event window.'),
        Action: "'DisassociateInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateInstanceEventWindow: t.procedure
    .input(type({ Action: "'DisassociateInstanceEventWindow'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
