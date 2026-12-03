import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphSubscriptionCollectionResponseSchema,
  MicrosoftGraphSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      type({
        '$search?': 'string',
        '$select?': type(
          "'id' | 'applicationId' | 'changeType' | 'clientState' | 'creatorId' | 'encryptionCertificate' | 'encryptionCertificateId' | 'expirationDateTime' | 'includeResourceData' | 'latestSupportedTlsVersion' | 'lifecycleNotificationUrl' | 'notificationQueryOptions' | 'notificationUrl' | 'notificationUrlAppId' | 'resource'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubscriptionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(MicrosoftGraphSubscriptionSchema)
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        '$select?': type(
          "'id' | 'applicationId' | 'changeType' | 'clientState' | 'creatorId' | 'encryptionCertificate' | 'encryptionCertificateId' | 'expirationDateTime' | 'includeResourceData' | 'latestSupportedTlsVersion' | 'lifecycleNotificationUrl' | 'notificationQueryOptions' | 'notificationUrl' | 'notificationUrlAppId' | 'resource'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'subscription-id': 'string', body: MicrosoftGraphSubscriptionSchema }))
    .output(MicrosoftGraphSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMicrosoftGraphReauthorize: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
