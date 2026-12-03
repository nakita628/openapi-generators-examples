import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdListSchema, InstanceIdListSchema, TagListSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateInstanceEventWindowRouter = t.router({
  getActionAssociateInstanceEventWindow: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceEventWindowId: 'string',
        AssociationTarget: type({
          'InstanceIds?': type(InstanceIdListSchema).and(
            type('unknown').describe(
              "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
            ),
          ),
          'InstanceTags?': type(TagListSchema).and(
            type('unknown').describe(
              'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
            ),
          ),
          'DedicatedHostIds?': type(DedicatedHostIdListSchema).and(
            type('unknown').describe(
              'The IDs of the Dedicated Hosts to associate with the event window.',
            ),
          ),
        }).describe(
          'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
        ),
        Action: "'AssociateInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateInstanceEventWindow: t.procedure
    .input(type({ Action: "'AssociateInstanceEventWindow'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
