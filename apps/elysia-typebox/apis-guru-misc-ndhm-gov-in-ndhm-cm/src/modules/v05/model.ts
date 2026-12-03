import { t, type UnwrapSchema } from 'elysia'

export const V05Model = {
  postV05CareContextsOnDiscoverHeaders: t.Object({ authorization: t.String() }),
  postV05ConsentRequestsInitHeaders: t.Object({ authorization: t.String() }),
  postV05ConsentRequestsStatusHeaders: t.Object({ authorization: t.String() }),
  postV05ConsentsFetchHeaders: t.Object({ authorization: t.String() }),
  postV05ConsentsHipOnNotifyHeaders: t.Object({ authorization: t.String() }),
  postV05ConsentsHiuOnNotifyHeaders: t.Object({ authorization: t.String() }),
  postV05HealthInformationNotifyHeaders: t.Object({ authorization: t.String() }),
  postV05HealthInformationOnRequestHeaders: t.Object({ authorization: t.String() }),
  postV05HealthInformationRequestHeaders: t.Object({ authorization: t.String() }),
  postV05LinksLinkAddContextsHeaders: t.Object({ authorization: t.String() }),
  postV05LinksLinkOnConfirmHeaders: t.Object({ authorization: t.String() }),
  postV05LinksLinkOnInitHeaders: t.Object({ authorization: t.String() }),
  postV05PatientsFindHeaders: t.Object({ authorization: t.String() }),
  postV05PatientsProfileOnShareHeaders: t.Object({ authorization: t.String() }),
  postV05SubscriptionRequestsCmInitHeaders: t.Object({ authorization: t.String() }),
  postV05SubscriptionRequestsHiuOnNotifyHeaders: t.Object({ authorization: t.String() }),
  postV05SubscriptionsHiuOnNotifyHeaders: t.Object({ authorization: t.String() }),
  postV05UsersAuthConfirmHeaders: t.Object({ authorization: t.String() }),
  postV05UsersAuthFetchModesHeaders: t.Object({ authorization: t.String() }),
  postV05UsersAuthInitHeaders: t.Object({ authorization: t.String() }),
  postV05UsersAuthOnNotifyHeaders: t.Object({ authorization: t.String() }),
} as const

export type V05Model = { [k in keyof typeof V05Model]: UnwrapSchema<(typeof V05Model)[k]> }
