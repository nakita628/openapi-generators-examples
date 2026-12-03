import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVolumeAttributeRouter = t.router({
  getActionModifyVolumeAttribute: t.procedure
    .input(
      type({
        'AutoEnableIO?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        VolumeId: 'string',
        'DryRun?': 'boolean',
        Action: "'ModifyVolumeAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolumeAttribute: t.procedure
    .input(type({ Action: "'ModifyVolumeAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
