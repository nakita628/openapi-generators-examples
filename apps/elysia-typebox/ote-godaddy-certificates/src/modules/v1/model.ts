import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  certificate_createHeaders: t.Object({
    'x-market-id': t.Optional(t.String({ default: 'Default locale for shopper account' })),
  }),
  certificate_validateHeaders: t.Object({
    'x-market-id': t.Optional(t.String({ default: 'Default locale for shopper account' })),
  }),
  certificate_getParams: t.Object({ certificateId: t.String() }),
  certificate_action_retrieveParams: t.Object({ certificateId: t.String() }),
  certificate_callback_getParams: t.Object({ certificateId: t.String() }),
  certificate_callback_replaceParams: t.Object({ certificateId: t.String() }),
  certificate_callback_replaceQuery: t.Object({ callbackUrl: t.String() }),
  certificate_callback_deleteParams: t.Object({ certificateId: t.String() }),
  certificate_cancelParams: t.Object({ certificateId: t.String() }),
  certificate_downloadParams: t.Object({ certificateId: t.String() }),
  certificate_email_historyParams: t.Object({ certificateId: t.String() }),
  certificate_alternate_email_addressParams: t.Object({
    certificateId: t.String(),
    emailAddress: t.String(),
  }),
  certificate_resend_emailParams: t.Object({ certificateId: t.String(), emailId: t.String() }),
  certificate_resend_email_addressParams: t.Object({
    certificateId: t.String(),
    emailId: t.String(),
    emailAddress: t.String(),
  }),
  certificate_reissueParams: t.Object({ certificateId: t.String() }),
  certificate_renewParams: t.Object({ certificateId: t.String() }),
  certificate_revokeParams: t.Object({ certificateId: t.String() }),
  certificate_siteseal_getParams: t.Object({ certificateId: t.String() }),
  certificate_siteseal_getQuery: t.Object({
    theme: t.Optional(t.UnionEnum(['DARK', 'LIGHT'], { default: 'LIGHT' })),
    locale: t.Optional(t.String({ default: 'en' })),
  }),
  certificate_verifydomaincontrolParams: t.Object({ certificateId: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
