import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const cvipcHandler = new Hono().post(
  '/cvipc/certificate',
  sValidator(
    'json',
    type({
      'certificateParameters?': type({
        customer_Id: type('string').describe('Customer No'),
        policy_Number: type('string').describe('Policy Number'),
        policy_StartDate: type('string').describe('Policy Start Date'),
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
