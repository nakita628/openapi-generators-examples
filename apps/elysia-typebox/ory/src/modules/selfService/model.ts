import { t, type UnwrapSchema } from 'elysia'

export const SelfServiceModel = {
  getFlowErrorQuery: t.Object({ id: t.String() }),
  updateLoginFlowQuery: t.Object({ flow: t.String() }),
  updateLoginFlowHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  createNativeLoginFlowQuery: t.Object({
    refresh: t.Optional(t.Boolean()),
    aal: t.Optional(t.String()),
    return_session_token_exchange_code: t.Optional(t.Boolean()),
    return_to: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    via: t.Optional(t.String()),
    identity_schema: t.Optional(t.String()),
  }),
  createNativeLoginFlowHeaders: t.Object({ 'x-session-token': t.Optional(t.String()) }),
  createBrowserLoginFlowQuery: t.Object({
    refresh: t.Optional(t.Boolean()),
    aal: t.Optional(t.String()),
    return_to: t.Optional(t.String()),
    login_challenge: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    via: t.Optional(t.String()),
    identity_schema: t.Optional(t.String()),
  }),
  createBrowserLoginFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  getLoginFlowQuery: t.Object({ id: t.String() }),
  getLoginFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  deleteTestLoginFlowQuery: t.Object({ id: t.String() }),
  deleteTestLoginFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  updateLogoutFlowQuery: t.Object({
    token: t.Optional(t.String()),
    return_to: t.Optional(t.String()),
  }),
  updateLogoutFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  createBrowserLogoutFlowQuery: t.Object({ return_to: t.Optional(t.String()) }),
  createBrowserLogoutFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  updateRecoveryFlowQuery: t.Object({ flow: t.String(), token: t.Optional(t.String()) }),
  updateRecoveryFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  createBrowserRecoveryFlowQuery: t.Object({
    return_to: t.Optional(t.String()),
    skip_settings: t.Optional(t.String()),
  }),
  getRecoveryFlowQuery: t.Object({ id: t.String() }),
  getRecoveryFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  updateRegistrationFlowQuery: t.Object({ flow: t.String() }),
  updateRegistrationFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  createNativeRegistrationFlowQuery: t.Object({
    return_session_token_exchange_code: t.Optional(t.Boolean()),
    return_to: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    identity_schema: t.Optional(t.String()),
  }),
  createBrowserRegistrationFlowQuery: t.Object({
    return_to: t.Optional(t.String()),
    login_challenge: t.Optional(t.String()),
    after_verification_return_to: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    identity_schema: t.Optional(t.String()),
  }),
  getRegistrationFlowQuery: t.Object({ id: t.String() }),
  getRegistrationFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  updateSettingsFlowQuery: t.Object({ flow: t.String() }),
  updateSettingsFlowHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  createNativeSettingsFlowQuery: t.Object({ organization: t.Optional(t.String()) }),
  createNativeSettingsFlowHeaders: t.Object({ 'x-session-token': t.Optional(t.String()) }),
  createBrowserSettingsFlowQuery: t.Object({
    return_to: t.Optional(t.String()),
    organization: t.Optional(t.String()),
  }),
  createBrowserSettingsFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  getSettingsFlowQuery: t.Object({ id: t.String() }),
  getSettingsFlowHeaders: t.Object({
    'x-session-token': t.Optional(t.String()),
    cookie: t.Optional(t.String()),
  }),
  updateVerificationFlowQuery: t.Object({ flow: t.String(), token: t.Optional(t.String()) }),
  updateVerificationFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  createNativeVerificationFlowQuery: t.Object({ return_to: t.Optional(t.String()) }),
  createBrowserVerificationFlowQuery: t.Object({ return_to: t.Optional(t.String()) }),
  getVerificationFlowQuery: t.Object({ id: t.String() }),
  getVerificationFlowHeaders: t.Object({ cookie: t.Optional(t.String()) }),
} as const

export type SelfServiceModel = {
  [k in keyof typeof SelfServiceModel]: UnwrapSchema<(typeof SelfServiceModel)[k]>
}
