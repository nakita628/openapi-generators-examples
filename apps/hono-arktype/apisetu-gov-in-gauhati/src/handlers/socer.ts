import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const socerHandler = new Hono().post(
  '/socer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        APPL_NO: type('string').describe('Application No'),
        DOB: type('string').describe('Date of birth'),
        FullName: type('string').describe('Name'),
        SESSION: type('string').describe('Session'),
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
