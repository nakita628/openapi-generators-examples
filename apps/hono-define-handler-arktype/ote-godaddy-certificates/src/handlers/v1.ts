import { Hono } from 'hono'
import {
  postV1CertificatesHandler,
  postV1CertificatesValidateHandler,
  getV1CertificatesCertificateIdHandler,
  getV1CertificatesCertificateIdActionsHandler,
  getV1CertificatesCertificateIdCallbackHandler,
  putV1CertificatesCertificateIdCallbackHandler,
  deleteV1CertificatesCertificateIdCallbackHandler,
  postV1CertificatesCertificateIdCancelHandler,
  getV1CertificatesCertificateIdDownloadHandler,
  getV1CertificatesCertificateIdEmailHistoryHandler,
  postV1CertificatesCertificateIdEmailResendEmailAddressHandler,
  postV1CertificatesCertificateIdEmailEmailIdResendHandler,
  postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler,
  postV1CertificatesCertificateIdReissueHandler,
  postV1CertificatesCertificateIdRenewHandler,
  postV1CertificatesCertificateIdRevokeHandler,
  getV1CertificatesCertificateIdSiteSealHandler,
  postV1CertificatesCertificateIdVerifyDomainControlHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/certificates',
    postV1CertificatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/validate',
    postV1CertificatesValidateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId',
    getV1CertificatesCertificateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    getV1CertificatesCertificateIdActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    getV1CertificatesCertificateIdCallbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    putV1CertificatesCertificateIdCallbackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    deleteV1CertificatesCertificateIdCallbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    postV1CertificatesCertificateIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId/download',
    getV1CertificatesCertificateIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    getV1CertificatesCertificateIdEmailHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    postV1CertificatesCertificateIdEmailResendEmailAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    postV1CertificatesCertificateIdEmailEmailIdResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    postV1CertificatesCertificateIdReissueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    postV1CertificatesCertificateIdRenewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    postV1CertificatesCertificateIdRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    getV1CertificatesCertificateIdSiteSealHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    postV1CertificatesCertificateIdVerifyDomainControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
