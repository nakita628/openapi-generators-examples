import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const hpcerHandler = new Hono().post(
  '/hpcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        exsession: type('string').describe('Exam Session'),
        rollnumber: type('string').describe('Seat No'),
        totalmarks: type('string').describe('Total Marks'),
        year: type('string').describe('Year'),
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
