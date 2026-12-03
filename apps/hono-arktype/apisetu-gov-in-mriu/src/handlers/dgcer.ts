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
        CNAME: type('string').describe('CANDIDATE NAME'),
        REGNO: type('string').describe('REGN NO'),
        RROLL: type('string').describe('ROLL NO'),
        YEAR: type('string').describe('YEAR'),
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
