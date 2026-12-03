import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const micerHandler = new Hono().post(
  '/micer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        APPNO: type('string').describe('Application No'),
        Date_Of_Birth: type('string').describe('Date Of Birth'),
        ENROLNO: type('string').describe('Enrollment No'),
        ROLLNO: type('string').describe('Roll No'),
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
