import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const pvcerHandler = new Hono().post(
  '/pvcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        ENROL_NO: type('string').describe('Enrollment No'),
        FullName: type('string').describe('Full name'),
        YEAR: type('string').describe('Year'),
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
