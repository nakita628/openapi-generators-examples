import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CertificateCreateSchema,
  CertificateReissueSchema,
  CertificateRenewSchema,
  CertificateRevokeSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/certificates',
    sValidator(
      'header',
      v.object({ 'x-market-id': v.optional(v.string(), 'Default locale for shopper account') }),
    ),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    sValidator(
      'header',
      v.object({ 'x-market-id': v.optional(v.string(), 'Default locale for shopper account') }),
    ),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', v.object({ certificateId: v.string() })),
    sValidator('query', v.object({ callbackUrl: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    sValidator('param', v.object({ certificateId: v.string(), emailAddress: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    sValidator('param', v.object({ certificateId: v.string(), emailId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    sValidator(
      'param',
      v.object({ certificateId: v.string(), emailId: v.string(), emailAddress: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    sValidator('param', v.object({ certificateId: v.string() })),
    sValidator('json', CertificateReissueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    sValidator('param', v.object({ certificateId: v.string() })),
    sValidator('json', CertificateRenewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    sValidator('param', v.object({ certificateId: v.string() })),
    sValidator('json', CertificateRevokeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    sValidator('param', v.object({ certificateId: v.string() })),
    sValidator(
      'query',
      v.object({
        theme: v.optional(v.picklist(['DARK', 'LIGHT']), 'LIGHT'),
        locale: v.optional(v.string(), 'en'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    sValidator('param', v.object({ certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
