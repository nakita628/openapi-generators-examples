import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OBDomesticVRPRequestSchema } from '../components'

export const domesticVrpsHandler = new Hono()
  .post(
    '/domestic-vrps',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-jws-signature': Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-idempotency-key': Schema.String.check(
            Schema.isPattern(/^(?!\s)(.*)(\S)$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          'payload-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3.1.11'] }),
          ),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OBDomesticVRPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId/payment-details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'x-client-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
