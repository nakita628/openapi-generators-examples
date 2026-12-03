import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const lhcerHandler = new Hono().post(
  '/lhcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        RefNo: type('string').describe('Reference No'),
        TokenNo: type('string').describe('Token No'),
        UID: type('string').describe('Aadhaar number'),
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
