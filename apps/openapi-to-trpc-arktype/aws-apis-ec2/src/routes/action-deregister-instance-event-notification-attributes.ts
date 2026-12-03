import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterInstanceEventNotificationAttributesRouter = t.router({
  getActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'InstanceTagAttribute?': type({
          'IncludeAllTagsOfInstance?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether to deregister all tag keys in the current Region. Specify <code>false</code> to deregister all tag keys.',
            ),
          ),
          'InstanceTagKeys?': type(InstanceTagKeySetSchema).and(
            type('unknown').describe('Information about the tag keys to deregister.'),
          ),
        }).describe(
          'Information about the tag keys to deregister for the current Region. You can either specify individual tag keys or deregister all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        ),
        Action: "'DeregisterInstanceEventNotificationAttributes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterInstanceEventNotificationAttributes: t.procedure
    .input(
      type({ Action: "'DeregisterInstanceEventNotificationAttributes'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
