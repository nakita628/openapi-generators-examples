import { Hono } from 'hono'
import {
  getSubscriptionsGroupHandler,
  getSubscriptionsGroupListHandler,
  getSubscriptionsGroupNextPurchaseDateStrHandler,
  getSubscriptionsGroupSimulateGroupIdHandler,
  getSubscriptionsGroupGroupIdHandler,
  patchSubscriptionsGroupGroupIdHandler,
  postSubscriptionsGroupGroupIdAdditemHandler,
  getSubscriptionsGroupGroupIdAddressesHandler,
  postSubscriptionsGroupGroupIdAddressesHandler,
  patchSubscriptionsGroupGroupIdCancelHandler,
  getSubscriptionsGroupGroupIdConfigHandler,
  getSubscriptionsGroupGroupIdConversationMessageHandler,
  getSubscriptionsGroupGroupIdFrequencyOptionsHandler,
  getSubscriptionsGroupGroupIdPaymentSystemsHandler,
  getSubscriptionsGroupGroupIdWillCreateHandler,
  postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler,
} from '../routes'

export const subscriptionsGroupHandler = new Hono()
  .get(
    '/subscriptions-group',
    getSubscriptionsGroupHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/list',
    getSubscriptionsGroupListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/nextPurchase/:dateStr',
    getSubscriptionsGroupNextPurchaseDateStrHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/simulate/:groupId',
    getSubscriptionsGroupSimulateGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId',
    getSubscriptionsGroupGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions-group/:groupId',
    patchSubscriptionsGroupGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    postSubscriptionsGroupGroupIdAdditemHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    getSubscriptionsGroupGroupIdAddressesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions-group/:groupId/addresses',
    postSubscriptionsGroupGroupIdAddressesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    patchSubscriptionsGroupGroupIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/config',
    getSubscriptionsGroupGroupIdConfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/conversation-message',
    getSubscriptionsGroupGroupIdConversationMessageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/frequency-options',
    getSubscriptionsGroupGroupIdFrequencyOptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/payment-systems',
    getSubscriptionsGroupGroupIdPaymentSystemsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions-group/:groupId/will-create',
    getSubscriptionsGroupGroupIdWillCreateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    postSubscriptionsGroupGroupidInstancesInstanceIdRetryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
