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
  postV05ConsentsHipNotifyHeaders: t.Object({ authorization: t.String(), 'x-hip-id': t.String() }),
  postV05ConsentsHipOnNotifyHeaders: t.Object({ authorization: t.String(), 'x-cm-id': t.String() }),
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
  postV05HealthInformationTransferHeaders: t.Object({ authorization: t.String() }),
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
