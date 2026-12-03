import { t, type UnwrapSchema } from 'elysia'

export const V05Model = {
  postV05CareContextsDiscoverHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
  }),
  postV05CareContextsOnDiscoverHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05ConsentRequestsInitHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05ConsentRequestsOnInitHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05ConsentRequestsOnStatusHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05ConsentRequestsStatusHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05ConsentsFetchHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05ConsentsHipNotifyHeaders: t.Object({ authorization: t.String(), 'x-hip-id': t.String() }),
  postV05ConsentsHipOnNotifyHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05ConsentsHiuNotifyHeaders: t.Object({ authorization: t.String(), 'x-hiu-id': t.String() }),
  postV05ConsentsHiuOnNotifyHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05ConsentsOnFetchHeaders: t.Object({ authorization: t.String(), 'x-hiu-id': t.String() }),
  postV05HealthInformationCmOnRequestHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05HealthInformationCmRequestHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05HealthInformationHipOnRequestHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05HealthInformationHipRequestHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
  }),
  postV05HealthInformationNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  getV05HiServicesByServiceIdParams: t.Object({ 'service-id': t.String() }),
  getV05HiServicesByServiceIdHeaders: t.Object({ authorization: t.String() }),
  postV05LinksLinkAddContextsHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05LinksLinkConfirmHeaders: t.Object({ authorization: t.String(), 'x-hip-id': t.String() }),
  postV05LinksLinkInitHeaders: t.Object({ authorization: t.String(), 'x-hip-id': t.String() }),
  postV05LinksLinkOnAddContextsHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
  }),
  postV05LinksLinkOnConfirmHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05LinksLinkOnInitHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05PatientsFindHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05PatientsOnFindHeaders: t.Object({ authorization: t.String() }),
  postV05PatientsProfileOnShareHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05PatientsProfileShareHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
  }),
  postV05PatientsSmsNotifyHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05PatientsSmsOnNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
  }),
  postV05SubscriptionRequestsCmInitHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05SubscriptionRequestsCmOnInitHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05SubscriptionRequestsHiuNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05SubscriptionRequestsHiuOnNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05SubscriptionsHiuNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05SubscriptionsHiuOnNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-cm-id': t.String(),
  }),
  postV05UsersAuthConfirmHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05UsersAuthFetchModesHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05UsersAuthInitHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
  postV05UsersAuthNotifyHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05UsersAuthOnConfirmHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05UsersAuthOnFetchModesHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05UsersAuthOnInitHeaders: t.Object({
    authorization: t.String(),
    'x-hip-id': t.String(),
    'x-hiu-id': t.String(),
  }),
  postV05UsersAuthOnNotifyHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
} as const

export type V05Model = { [k in keyof typeof V05Model]: UnwrapSchema<(typeof V05Model)[k]> }
