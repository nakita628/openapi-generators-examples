import { Hono } from 'hono'
import {
  getV05WellKnownOpenidConfigurationHandler,
  getV05CertsHandler,
  postV05ConsentRequestsInitHandler,
  postV05ConsentRequestsOnInitHandler,
  postV05ConsentRequestsOnStatusHandler,
  postV05ConsentRequestsStatusHandler,
  postV05ConsentsFetchHandler,
  postV05ConsentsHiuNotifyHandler,
  postV05ConsentsHiuOnNotifyHandler,
  postV05ConsentsOnFetchHandler,
  postV05HealthInformationCmRequestHandler,
  postV05HealthInformationHiuOnRequestHandler,
  postV05HealthInformationNotifyHandler,
  postV05HealthInformationTransferHandler,
  getV05HeartbeatHandler,
  postV05PatientsFindHandler,
  postV05PatientsOnFindHandler,
  postV05SessionsHandler,
  postV05SubscriptionRequestsCmInitHandler,
  postV05SubscriptionRequestsHiuNotifyHandler,
  postV05SubscriptionRequestsHiuOnInitHandler,
  postV05SubscriptionRequestsHiuOnNotifyHandler,
  postV05SubscriptionsHiuNotifyHandler,
  postV05SubscriptionsHiuOnNotifyHandler,
  postV05UsersAuthConfirmHandler,
  postV05UsersAuthFetchModesHandler,
  postV05UsersAuthInitHandler,
  postV05UsersAuthNotifyHandler,
  postV05UsersAuthOnConfirmHandler,
  postV05UsersAuthOnFetchModesHandler,
  postV05UsersAuthOnInitHandler,
  postV05UsersAuthOnNotifyHandler,
} from '../routes'

export const v05Handler = new Hono()
  .get(
    '/v0.5/.well-known/openid-configuration',
    getV05WellKnownOpenidConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0.5/certs',
    getV05CertsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consent-requests/init',
    postV05ConsentRequestsInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consent-requests/on-init',
    postV05ConsentRequestsOnInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consent-requests/on-status',
    postV05ConsentRequestsOnStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consent-requests/status',
    postV05ConsentRequestsStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/fetch',
    postV05ConsentsFetchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/hiu/notify',
    postV05ConsentsHiuNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    postV05ConsentsHiuOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/on-fetch',
    postV05ConsentsOnFetchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/cm/request',
    postV05HealthInformationCmRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/hiu/on-request',
    postV05HealthInformationHiuOnRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/notify',
    postV05HealthInformationNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/transfer',
    postV05HealthInformationTransferHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0.5/heartbeat',
    getV05HeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/find',
    postV05PatientsFindHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/on-find',
    postV05PatientsOnFindHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/sessions',
    postV05SessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    postV05SubscriptionRequestsCmInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    postV05SubscriptionRequestsHiuNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-init',
    postV05SubscriptionRequestsHiuOnInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    postV05SubscriptionRequestsHiuOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscriptions/hiu/notify',
    postV05SubscriptionsHiuNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscriptions/hiu/on-notify',
    postV05SubscriptionsHiuOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/confirm',
    postV05UsersAuthConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/fetch-modes',
    postV05UsersAuthFetchModesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/init',
    postV05UsersAuthInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/notify',
    postV05UsersAuthNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/on-confirm',
    postV05UsersAuthOnConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/on-fetch-modes',
    postV05UsersAuthOnFetchModesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/on-init',
    postV05UsersAuthOnInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/users/auth/on-notify',
    postV05UsersAuthOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
