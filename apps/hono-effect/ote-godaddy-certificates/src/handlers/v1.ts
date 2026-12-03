import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CertificateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/validate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CertificateCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ callbackUrl: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:certificateId/callback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/email/history',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/resend/:emailAddress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailAddress: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificateId: Schema.String, emailId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/email/:emailId/resend/:emailAddress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String,
          emailId: Schema.String,
          emailAddress: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/reissue',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CertificateReissueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/renew',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CertificateRenewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/revoke',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CertificateRevokeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:certificateId/siteSeal',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.Literals(['DARK', 'LIGHT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('LIGHT')),
          ),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates/:certificateId/verifyDomainControl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
