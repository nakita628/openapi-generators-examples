import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const cvipcHandler = new Hono().post(
  '/cvipc/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        INSCODE: type('string').describe('INSCODE'),
        POLNO: type('string').describe('POLNO'),
        STARTDT: type('string').describe('STARTDT'),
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
