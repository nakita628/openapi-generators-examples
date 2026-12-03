import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const rfcerHandler = new Hono().post(
  '/rfcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        cert_type: type('string').describe('cert_type'),
        company_name: type('string').describe('company_name'),
        reg_no: type('string').describe('reg_no'),
        sector: type('string').describe('sector'),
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
