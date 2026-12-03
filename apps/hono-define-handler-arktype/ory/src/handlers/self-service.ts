import { Hono } from 'hono'
import {
  getSelfServiceErrorsHandler,
  getSelfServiceFedCmParametersHandler,
  postSelfServiceFedCmTokenHandler,
  postSelfServiceLoginHandler,
  getSelfServiceLoginApiHandler,
  getSelfServiceLoginBrowserHandler,
  getSelfServiceLoginFlowsHandler,
  deleteSelfServiceLoginTestHandler,
  getSelfServiceLogoutHandler,
  deleteSelfServiceLogoutApiHandler,
  getSelfServiceLogoutBrowserHandler,
  postSelfServiceRecoveryHandler,
  getSelfServiceRecoveryApiHandler,
  getSelfServiceRecoveryBrowserHandler,
  getSelfServiceRecoveryFlowsHandler,
  postSelfServiceRegistrationHandler,
  getSelfServiceRegistrationApiHandler,
  getSelfServiceRegistrationBrowserHandler,
  getSelfServiceRegistrationFlowsHandler,
  postSelfServiceSettingsHandler,
  getSelfServiceSettingsApiHandler,
  getSelfServiceSettingsBrowserHandler,
  getSelfServiceSettingsFlowsHandler,
  postSelfServiceVerificationHandler,
  getSelfServiceVerificationApiHandler,
  getSelfServiceVerificationBrowserHandler,
  getSelfServiceVerificationFlowsHandler,
} from '../routes'

export const selfServiceHandler = new Hono()
  .get(
    '/self-service/errors',
    getSelfServiceErrorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/fed-cm/parameters',
    getSelfServiceFedCmParametersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/fed-cm/token',
    postSelfServiceFedCmTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/login',
    postSelfServiceLoginHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/login/api',
    getSelfServiceLoginApiHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/login/browser',
    getSelfServiceLoginBrowserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/login/flows',
    getSelfServiceLoginFlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self-service/login/test',
    deleteSelfServiceLoginTestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/logout',
    getSelfServiceLogoutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self-service/logout/api',
    deleteSelfServiceLogoutApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/logout/browser',
    getSelfServiceLogoutBrowserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/recovery',
    postSelfServiceRecoveryHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/recovery/api',
    getSelfServiceRecoveryApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/recovery/browser',
    getSelfServiceRecoveryBrowserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/recovery/flows',
    getSelfServiceRecoveryFlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/registration',
    postSelfServiceRegistrationHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/registration/api',
    getSelfServiceRegistrationApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/registration/browser',
    getSelfServiceRegistrationBrowserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/registration/flows',
    getSelfServiceRegistrationFlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/settings',
    postSelfServiceSettingsHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/settings/api',
    getSelfServiceSettingsApiHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/settings/browser',
    getSelfServiceSettingsBrowserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/settings/flows',
    getSelfServiceSettingsFlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self-service/verification',
    postSelfServiceVerificationHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/verification/api',
    getSelfServiceVerificationApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/verification/browser',
    getSelfServiceVerificationBrowserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self-service/verification/flows',
    getSelfServiceVerificationFlowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
