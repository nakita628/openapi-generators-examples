import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const fitcerHandler = new Hono().post(
  '/fitcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        UID: type('string').describe('Aadhaar number'),
        chasis_no: type('string').describe('Chassis No'),
        reg_no: type('string').describe('Vehicle Registration No'),
        swd_name: type('string').describe('Son / Wife / Daughter of'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
