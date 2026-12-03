import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddNotificationChannelResponseSchema,
  ListNotificationChannelsResponseSchema,
  NotificationFilterConfigSchema,
  RemoveNotificationChannelResponseSchema,
  SnsChannelConfigSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannels: t.procedure
    .input(
      type({
        Config: type({
          'Sns?': type(SnsChannelConfigSchema).and(
            type('unknown').describe(
              '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
            ),
          ),
          'Filters?': type(NotificationFilterConfigSchema).and(
            type('unknown').describe(
              ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
            ),
          ),
        }).describe(
          ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
        ),
      }),
    )
    .output(AddNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(type({ 'NextToken?': 'string' }))
    .output(ListNotificationChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(RemoveNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
