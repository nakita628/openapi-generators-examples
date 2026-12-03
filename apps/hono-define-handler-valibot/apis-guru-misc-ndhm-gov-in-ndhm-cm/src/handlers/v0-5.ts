import { Hono } from 'hono'
import {
  postV05CareContextsOnDiscoverHandler,
  postV05ConsentRequestsInitHandler,
  postV05ConsentRequestsStatusHandler,
  postV05ConsentsFetchHandler,
  postV05ConsentsHipOnNotifyHandler,
  postV05ConsentsHiuOnNotifyHandler,
  postV05HealthInformationNotifyHandler,
  postV05HealthInformationOnRequestHandler,
  postV05HealthInformationRequestHandler,
  getV05HeartbeatHandler,
  postV05LinksLinkAddContextsHandler,
  postV05LinksLinkOnConfirmHandler,
  postV05LinksLinkOnInitHandler,
  postV05PatientsFindHandler,
  postV05PatientsProfileOnShareHandler,
  postV05SubscriptionRequestsCmInitHandler,
  postV05SubscriptionRequestsHiuOnNotifyHandler,
  postV05SubscriptionsHiuOnNotifyHandler,
  postV05UsersAuthConfirmHandler,
  postV05UsersAuthFetchModesHandler,
  postV05UsersAuthInitHandler,
  postV05UsersAuthOnNotifyHandler,
} from '../routes'

export const v05Handler = new Hono()
  .post(
    '/v0.5/care-contexts/on-discover',
    postV05CareContextsOnDiscoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consent-requests/init',
    postV05ConsentRequestsInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/consents/hip/on-notify',
    postV05ConsentsHipOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/hiu/on-notify',
    postV05ConsentsHiuOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/notify',
    postV05HealthInformationNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/on-request',
    postV05HealthInformationOnRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/request',
    postV05HealthInformationRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0.5/heartbeat',
    getV05HeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/add-contexts',
    postV05LinksLinkAddContextsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/on-confirm',
    postV05LinksLinkOnConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/on-init',
    postV05LinksLinkOnInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/find',
    postV05PatientsFindHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/profile/on-share',
    postV05PatientsProfileOnShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/cm/init',
    postV05SubscriptionRequestsCmInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/hiu/on-notify',
    postV05SubscriptionRequestsHiuOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/users/auth/on-notify',
    postV05UsersAuthOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
