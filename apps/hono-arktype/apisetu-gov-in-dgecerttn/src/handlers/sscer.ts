import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const sscerHandler = new Hono().post(
  '/sscer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        CertificateType: type('string').describe('CERTIFICATE TYPE'),
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        RROLL: type('string').describe('Roll No'),
        month: type('string').describe('MONTH'),
        year: type('string').describe('YEAR'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
