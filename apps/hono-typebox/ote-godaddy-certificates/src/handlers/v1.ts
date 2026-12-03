import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CertificateCreateSchema,
  CertificateReissueSchema,
  CertificateRenewSchema,
  CertificateRevokeSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/certificates',
    tbValidator(
      'header',
      Type.Object({
        'x-market-id': Type.Optional(
          Type.String({ default: 'Default locale for shopper account' }),
        ),
      }),
    ),
    tbValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    tbValidator(
      'header',
      Type.Object({
        'x-market-id': Type.Optional(
          Type.String({ default: 'Default locale for shopper account' }),
        ),
      }),
    ),
    tbValidator('json', CertificateCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    tbValidator('query', Type.Object({ callbackUrl: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    tbValidator(
      'param',
      Type.Object({ certificateId: Type.String(), emailAddress: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    tbValidator('param', Type.Object({ certificateId: Type.String(), emailId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    tbValidator(
      'param',
      Type.Object({
        certificateId: Type.String(),
        emailId: Type.String(),
        emailAddress: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    tbValidator('json', CertificateReissueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    tbValidator('json', CertificateRenewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    tbValidator('json', CertificateRevokeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        theme: Type.Optional(
          Type.Union([Type.Literal('DARK'), Type.Literal('LIGHT')], { default: 'LIGHT' }),
        ),
        locale: Type.Optional(Type.String({ default: 'en' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    tbValidator('param', Type.Object({ certificateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
