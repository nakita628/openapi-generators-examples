import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const mrcerHandler = new Hono().post(
  '/mrcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        CERT_TYPE: type('string').describe('Type of Certificate'),
        FullName: type('string').describe('Full name'),
        RROLL: type('string').describe('Roll No.'),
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
