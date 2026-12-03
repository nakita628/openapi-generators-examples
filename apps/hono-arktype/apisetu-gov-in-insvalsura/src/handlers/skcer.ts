import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const skcerHandler = new Hono().post(
  '/skcer/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        coursename: type('string').describe('coursename'),
        personalno: type('string').describe('Personal No'),
        unit: type('string').describe('Unit Name'),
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
