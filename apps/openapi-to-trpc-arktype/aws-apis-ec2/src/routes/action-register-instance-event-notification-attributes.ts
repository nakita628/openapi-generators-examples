import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, InstanceTagKeySetSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterInstanceEventNotificationAttributesRouter = t.router({
  getActionRegisterInstanceEventNotificationAttributes: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'InstanceTagAttribute?': type({
          'IncludeAllTagsOfInstance?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether to register all tag keys in the current Region. Specify <code>true</code> to register all tag keys.',
            ),
          ),
          'InstanceTagKeys?': type(InstanceTagKeySetSchema).and(
            type('unknown').describe('The tag keys to register.'),
          ),
        }).describe(
          'Information about the tag keys to register for the current Region. You can either specify individual tag keys or register all tag keys in the current Region. You must specify either <code>IncludeAllTagsOfInstance</code> or <code>InstanceTagKeys</code> in the request',
        ),
        Action: "'RegisterInstanceEventNotificationAttributes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterInstanceEventNotificationAttributes: t.procedure
    .input(
      type({ Action: "'RegisterInstanceEventNotificationAttributes'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
