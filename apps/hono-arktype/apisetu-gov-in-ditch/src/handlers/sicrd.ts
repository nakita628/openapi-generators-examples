import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const sicrdHandler = new Hono().post(
  '/sicrd/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        CERTNO: type('string').describe('Certificate No'),
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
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
