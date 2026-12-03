import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const sscerHandler = new Hono().post(
  '/sscer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        Cent: type('string').describe('Roll'),
        MName: type('string').describe('Mother Name'),
        Name: type('string').describe('Name'),
        RROLL: type('string').describe('No.'),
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
