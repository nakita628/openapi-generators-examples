import { t, type UnwrapSchema } from 'elysia'
import { ReuseOnScaleInSchema } from '../../components/schemas'

export const ActionPutwarmpoolModel = {
  GET_PutWarmPoolQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    MaxGroupPreparedCapacity: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    MinSize: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    PoolState: t.Optional(
      t.UnionEnum(['Stopped', 'Running', 'Hibernated'], { default: undefined }),
    ),
    InstanceReusePolicy: t.Optional(
      t.ObjectString(
        { ReuseOnScaleIn: t.Optional(t.Intersect([ReuseOnScaleInSchema, t.Unknown()])) },
        {
          description:
            '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        },
      ),
    ),
    Action: t.Literal('PutWarmPool'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_PutWarmPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutWarmPoolQuery: t.Object({
    Action: t.Literal('PutWarmPool'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_PutWarmPoolHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutwarmpoolModel = {
  [k in keyof typeof ActionPutwarmpoolModel]: UnwrapSchema<(typeof ActionPutwarmpoolModel)[k]>
}
