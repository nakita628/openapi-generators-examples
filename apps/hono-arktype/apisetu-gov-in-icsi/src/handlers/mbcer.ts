import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const mbcerHandler = new Hono().post(
  '/mbcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        CertType: type('string').describe('Type of Certificate'),
        FullName: type('string').describe('Full name'),
        Membership_No: type('string').describe('Membership No.'),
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
