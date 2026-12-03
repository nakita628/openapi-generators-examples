import { Hono } from 'hono'
import {
  getV05WellKnownOpenidConfigurationHandler,
  postV05CareContextsDiscoverHandler,
  postV05CareContextsOnDiscoverHandler,
  getV05CertsHandler,
  postV05ConsentRequestsInitHandler,
  postV05ConsentRequestsOnInitHandler,
  postV05ConsentRequestsOnStatusHandler,
  postV05ConsentRequestsStatusHandler,
  postV05ConsentsFetchHandler,
  postV05ConsentsHipNotifyHandler,
  postV05ConsentsHipOnNotifyHandler,
  postV05ConsentsHiuNotifyHandler,
  postV05ConsentsHiuOnNotifyHandler,
  postV05ConsentsOnFetchHandler,
  postV05HealthInformationCmOnRequestHandler,
  postV05HealthInformationCmRequestHandler,
  postV05HealthInformationHipOnRequestHandler,
  postV05HealthInformationHipRequestHandler,
  postV05HealthInformationNotifyHandler,
  getV05HeartbeatHandler,
  getV05HiServicesServiceIdHandler,
  postV05LinksLinkAddContextsHandler,
  postV05LinksLinkConfirmHandler,
  postV05LinksLinkInitHandler,
  postV05LinksLinkOnAddContextsHandler,
  postV05LinksLinkOnConfirmHandler,
  postV05LinksLinkOnInitHandler,
  postV05PatientsFindHandler,
  postV05PatientsOnFindHandler,
  postV05PatientsProfileOnShareHandler,
  postV05PatientsProfileShareHandler,
  postV05PatientsSmsNotifyHandler,
  postV05PatientsSmsOnNotifyHandler,
  postV05SessionsHandler,
  postV05SubscriptionRequestsCmInitHandler,
  postV05SubscriptionRequestsCmOnInitHandler,
  postV05SubscriptionRequestsHiuNotifyHandler,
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
  .post(
    '/v0.5/care-contexts/discover',
    postV05CareContextsDiscoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/care-contexts/on-discover',
    postV05CareContextsOnDiscoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/consents/hip/notify',
    postV05ConsentsHipNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/consents/hip/on-notify',
    postV05ConsentsHipOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/health-information/cm/on-request',
    postV05HealthInformationCmOnRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/cm/request',
    postV05HealthInformationCmRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/hip/on-request',
    postV05HealthInformationHipOnRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/hip/request',
    postV05HealthInformationHipRequestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/health-information/notify',
    postV05HealthInformationNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0.5/heartbeat',
    getV05HeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v0.5/hi-services/:service-id',
    getV05HiServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/add-contexts',
    postV05LinksLinkAddContextsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/confirm',
    postV05LinksLinkConfirmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/init',
    postV05LinksLinkInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/links/link/on-add-contexts',
    postV05LinksLinkOnAddContextsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/patients/on-find',
    postV05PatientsOnFindHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/profile/on-share',
    postV05PatientsProfileOnShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/profile/share',
    postV05PatientsProfileShareHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/sms/notify',
    postV05PatientsSmsNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/patients/sms/on-notify',
    postV05PatientsSmsOnNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
    '/v0.5/subscription-requests/cm/on-init',
    postV05SubscriptionRequestsCmOnInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v0.5/subscription-requests/hiu/notify',
    postV05SubscriptionRequestsHiuNotifyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
