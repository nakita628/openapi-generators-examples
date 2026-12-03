import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'x-market-id': z.string().default('Default locale for shopper account').exactOptional(),
      }),
    ),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    sValidator(
      'header',
      z.object({
        'x-market-id': z.string().default('Default locale for shopper account').exactOptional(),
      }),
    ),
    sValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', z.object({ certificateId: z.string() })),
    sValidator('query', z.object({ callbackUrl: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    sValidator('param', z.object({ certificateId: z.string(), emailAddress: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    sValidator('param', z.object({ certificateId: z.string(), emailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    sValidator(
      'param',
      z.object({ certificateId: z.string(), emailId: z.string(), emailAddress: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    sValidator('param', z.object({ certificateId: z.string() })),
    sValidator('json', CertificateReissueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    sValidator('param', z.object({ certificateId: z.string() })),
    sValidator('json', CertificateRenewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    sValidator('param', z.object({ certificateId: z.string() })),
    sValidator('json', CertificateRevokeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    sValidator('param', z.object({ certificateId: z.string() })),
    sValidator(
      'query',
      z.object({
        theme: z.enum(['DARK', 'LIGHT']).default('LIGHT').exactOptional(),
        locale: z.string().default('en').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    sValidator('param', z.object({ certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
