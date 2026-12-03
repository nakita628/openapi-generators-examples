import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReuseOnScaleInSchema } from '../components'

const t = initTRPC.create()

export const ActionPutWarmPoolRouter = t.router({
  getActionPutWarmPool: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MaxGroupPreparedCapacity?': 'number.integer >= -1',
        'MinSize?': 'number.integer >= 0',
        'PoolState?': "'Stopped' | 'Running' | 'Hibernated'",
        'InstanceReusePolicy?': type({
          'ReuseOnScaleIn?': type(ReuseOnScaleInSchema).and(
            type('unknown').describe(
              'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
            ),
          ),
        }).describe(
          '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        ),
        Action: "'PutWarmPool'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutWarmPool: t.procedure
    .input(type({ Action: "'PutWarmPool'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
