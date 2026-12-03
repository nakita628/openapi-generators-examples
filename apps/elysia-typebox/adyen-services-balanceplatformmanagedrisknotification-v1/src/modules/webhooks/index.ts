import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalancePlatformNotificationResponseSchema,
  ManagedRiskBalanceBlockReleasedNotificationRequestSchema,
  ManagedRiskReserveWaiverAppliedNotificationRequestSchema,
  ManagedRiskReserveWaiverRemovedNotificationRequestSchema,
  ManagedRiskRollingReserveAppliedNotificationRequestSchema,
  ManagedRiskRollingReserveLiftedNotificationRequestSchema,
  ManagedRiskRollingReserveUpdatedNotificationRequestSchema,
  ManagedRiskSettlementDelayLiftedNotificationRequestSchema,
  ManagedRiskSettlementDelayNotificationRequestSchema,
  ReleaseBlockedBalanceNotificationDataSchema,
  ReserveWaiverAppliedNotificationResourceSchema,
  ReserveWaiverRemovedNotificationResourceSchema,
  ResourceReferenceSchema,
  RollingReserveLiftedNotificationResourceSchema,
  RollingReserveNotificationResourceSchema,
  SettlementDelayConfigurationSchema,
  SettlementDelayLiftedNotificationResourceSchema,
  SettlementDelayNotificationResourceSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    ManagedRiskBalanceBlockReleasedNotificationRequest:
      ManagedRiskBalanceBlockReleasedNotificationRequestSchema,
    ManagedRiskReserveWaiverAppliedNotificationRequest:
      ManagedRiskReserveWaiverAppliedNotificationRequestSchema,
    ManagedRiskReserveWaiverRemovedNotificationRequest:
      ManagedRiskReserveWaiverRemovedNotificationRequestSchema,
    ManagedRiskRollingReserveAppliedNotificationRequest:
      ManagedRiskRollingReserveAppliedNotificationRequestSchema,
    ManagedRiskRollingReserveLiftedNotificationRequest:
      ManagedRiskRollingReserveLiftedNotificationRequestSchema,
    ManagedRiskRollingReserveUpdatedNotificationRequest:
      ManagedRiskRollingReserveUpdatedNotificationRequestSchema,
    ManagedRiskSettlementDelayLiftedNotificationRequest:
      ManagedRiskSettlementDelayLiftedNotificationRequestSchema,
    ManagedRiskSettlementDelayNotificationRequest:
      ManagedRiskSettlementDelayNotificationRequestSchema,
    ReleaseBlockedBalanceNotificationData: ReleaseBlockedBalanceNotificationDataSchema,
    ReserveWaiverAppliedNotificationResource: ReserveWaiverAppliedNotificationResourceSchema,
    ReserveWaiverRemovedNotificationResource: ReserveWaiverRemovedNotificationResourceSchema,
    ResourceReference: ResourceReferenceSchema,
    RollingReserveLiftedNotificationResource: RollingReserveLiftedNotificationResourceSchema,
    RollingReserveNotificationResource: RollingReserveNotificationResourceSchema,
    SettlementDelayConfiguration: SettlementDelayConfigurationSchema,
    SettlementDelayLiftedNotificationResource: SettlementDelayLiftedNotificationResourceSchema,
    SettlementDelayNotificationResource: SettlementDelayNotificationResourceSchema,
  })
  .post('/webhooks/balancePlatform.managedRisk.balance.block.released', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskBalanceBlockReleasedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Blocked funds released',
      description:
        'Adyen sends this webhook when funds that were previously blocked are released, making them available.',
      operationId: 'post-balancePlatform.managedRisk.balance.block.released',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.reserveWaiver.applied', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskReserveWaiverAppliedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Reserve waiver applied',
      description:
        'Adyen sends this webhook when we apply a reserve waiver to your account holder, so that reserves are no longer withheld from their payouts.',
      operationId: 'post-balancePlatform.managedRisk.reserveWaiver.applied',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.reserveWaiver.removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskReserveWaiverRemovedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Reserve waiver removed',
      description:
        'Adyen sends this webhook when we remove a reserve waiver from your account holder, so that reserves are withheld from their payouts again.',
      operationId: 'post-balancePlatform.managedRisk.reserveWaiver.removed',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.rollingReserve.applied', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskRollingReserveAppliedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Rolling reserve applied',
      description:
        "Adyen sends this webhook when we apply a rolling reserve policy to your account holder's payouts, because of their risk level.",
      operationId: 'post-balancePlatform.managedRisk.rollingReserve.applied',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.rollingReserve.lifted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskRollingReserveLiftedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Rolling reserve lifted',
      description:
        "Adyen sends this webhook when we lift a rolling reserve policy from your account holder's payouts.",
      operationId: 'post-balancePlatform.managedRisk.rollingReserve.lifted',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.rollingReserve.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskRollingReserveUpdatedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Rolling reserve updated',
      description:
        "Adyen sends this webhook when we update a rolling reserve policy applied to your account holder's payouts, because of their risk level.",
      operationId: 'post-balancePlatform.managedRisk.rollingReserve.updated',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.settlementDelay.lifted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskSettlementDelayLiftedNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Settlement delay lifted',
      description:
        "Adyen sends this webhook when we lift a settlement delay from your account holder's payouts after their risk review period has passed.",
      operationId: 'post-balancePlatform.managedRisk.settlementDelay.lifted',
    },
  })
  .post('/webhooks/balancePlatform.managedRisk.settlementDelay.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagedRiskSettlementDelayNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Managed Risk'],
      summary: 'Settlement delay updated',
      description:
        "Adyen sends this webhook when we update the settlement delay for your account holder's payouts, because of their risk level.",
      operationId: 'post-balancePlatform.managedRisk.settlementDelay.updated',
    },
  })
