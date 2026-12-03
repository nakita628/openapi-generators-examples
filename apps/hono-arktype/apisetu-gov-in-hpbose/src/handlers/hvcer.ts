import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const hvcerHandler = new Hono().post(
  '/hvcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of Birth'),
        FullName: type('string').describe('Full name'),
        ROLL: type('string').describe('Roll No.'),
        YOP: type('string').describe('Year of Passing'),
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
