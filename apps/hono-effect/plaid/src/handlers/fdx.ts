import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  FDXConsentRevocationSchema,
  FDXConsentGrantStatusSchema,
  FDXNotificationSchema,
} from '../components'

export const fdxHandler = new Hono()
  .post(
    '/fdx/notifications',
    sValidator('json', Schema.toStandardSchemaV1(FDXNotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fdx/recipients', (c) => { throw new Error('Not implemented') })
  .get(
    '/fdx/consents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          status: Schema.optionalKey(FDXConsentGrantStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fdx/consents/:consentId/revocation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FDXConsentRevocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/consents/:consentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fdx/recipient/:recipientId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ recipientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'oauth-state-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
