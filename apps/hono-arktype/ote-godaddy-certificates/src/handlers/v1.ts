import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CertificateCreateSchema,
  CertificateReissueSchema,
  CertificateRenewSchema,
  CertificateRevokeSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/certificates',
    sValidator('header', type({ 'x-market-id?': 'string' })),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    sValidator('header', type({ 'x-market-id?': 'string' })),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', type({ certificateId: 'string' })),
    sValidator('query', type({ callbackUrl: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    sValidator('param', type({ certificateId: 'string', emailAddress: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    sValidator('param', type({ certificateId: 'string', emailId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    sValidator(
      'param',
      type({ certificateId: 'string', emailId: 'string', emailAddress: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    sValidator('param', type({ certificateId: 'string' })),
    sValidator('json', CertificateReissueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    sValidator('param', type({ certificateId: 'string' })),
    sValidator('json', CertificateRenewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    sValidator('param', type({ certificateId: 'string' })),
    sValidator('json', CertificateRevokeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    sValidator('param', type({ certificateId: 'string' })),
    sValidator('query', type({ 'theme?': "'DARK' | 'LIGHT'", 'locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    sValidator('param', type({ certificateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
