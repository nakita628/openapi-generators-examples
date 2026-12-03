import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const ror1bHandler = new Hono().post(
  '/ror1b/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        khatano: type('string').describe('Khata No.'),
        level1: type('string').describe('District'),
        level2: type('string').describe('Tahasil'),
        level3: type('string').describe('Village'),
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
