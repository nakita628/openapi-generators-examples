import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const btcerHandler = new Hono().post(
  '/btcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        Cert_Type: type('string').describe('Type of Certificate'),
        DateofEvent: type('string').describe('Date of Birth'),
        RegisNumber: type('string').describe('Registration Number'),
        Year: type('string').describe('Year of Registration'),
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
