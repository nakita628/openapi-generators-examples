import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const prcptHandler = new Hono().post(
  '/prcpt/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        PI_DOB: type('string').describe('Date of Birth'),
        PI_FIN_YEAR: type('string').describe('Financial Year'),
        PI_POLICYNBR: type('string').describe('Policy No'),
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
