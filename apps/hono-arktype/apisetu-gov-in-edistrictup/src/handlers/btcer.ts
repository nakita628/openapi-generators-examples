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
        ApplicationNo: type('string').describe('ApplicationNo'),
        CertificateID: type('string').describe('CertificateID'),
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
