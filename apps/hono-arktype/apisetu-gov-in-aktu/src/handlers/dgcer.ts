import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const dgcerHandler = new Hono().post(
  '/dgcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        EnrollmentNo: type('string').describe('Enrollment No'),
        FullName: type('string').describe('Full name'),
        RollNo: type('string').describe('Roll No'),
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
