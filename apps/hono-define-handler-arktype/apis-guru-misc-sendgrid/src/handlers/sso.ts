import { Hono } from 'hono'
import {
  postSsoCertificatesHandler,
  getSsoCertificatesCertIdHandler,
  deleteSsoCertificatesCertIdHandler,
  patchSsoCertificatesCertIdHandler,
  getSsoIntegrationsHandler,
  postSsoIntegrationsHandler,
  getSsoIntegrationsIdHandler,
  deleteSsoIntegrationsIdHandler,
  patchSsoIntegrationsIdHandler,
  getSsoIntegrationsIntegrationIdCertificatesHandler,
  postSsoTeammatesHandler,
  patchSsoTeammatesUsernameHandler,
} from '../routes'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    postSsoCertificatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sso/certificates/:cert_id',
    getSsoCertificatesCertIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sso/certificates/:cert_id',
    deleteSsoCertificatesCertIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sso/certificates/:cert_id',
    patchSsoCertificatesCertIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sso/integrations',
    getSsoIntegrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sso/integrations',
    postSsoIntegrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sso/integrations/:id',
    getSsoIntegrationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sso/integrations/:id',
    deleteSsoIntegrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sso/integrations/:id',
    patchSsoIntegrationsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    getSsoIntegrationsIntegrationIdCertificatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sso/teammates',
    postSsoTeammatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sso/teammates/:username',
    patchSsoTeammatesUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
