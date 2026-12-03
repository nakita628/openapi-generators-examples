import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const spcerHandler = new Hono().post(
  '/spcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        CUID: type('string').describe('Candidate ID'),
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        IDXN: type('string').describe('Index Number'),
        UID: type('string').describe('Aadhaar number'),
        YOE: type('string').describe('Year Of Examination -YYYY'),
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
