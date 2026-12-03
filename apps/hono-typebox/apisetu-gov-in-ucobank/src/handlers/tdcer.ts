import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const tdcerHandler = new Hono().post(
  '/tdcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          CustID: Type.String({
            description: 'Account Number',
            examples: [
              'Enter 14 Digit A/c No - TDS Information will be generated for all A/cs associated with Customer ID.',
            ],
          }),
          DOB: Type.String({
            description: 'Date of birth in DD-MM-YYYY format',
            examples: ['31-12-1980'],
          }),
          finYr: Type.String({ description: 'Financial Year', examples: ['2018-2019'] }),
        }),
      ),
      consentArtifact: Type.Optional(ConsentArtifactSchemaSchema),
      format: Type.Literal('pdf', { description: 'The format of the certificate in response.' }),
      txnId: Type.String({
        format: 'uuid',
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
