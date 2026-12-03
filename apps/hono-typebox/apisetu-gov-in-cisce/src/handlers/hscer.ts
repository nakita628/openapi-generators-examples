import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const hscerHandler = new Hono().post(
  '/hscer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          CUID: Type.String({ description: 'Candidate ID', examples: ['6374638'] }),
          DOB: Type.String({
            description: 'Date of birth in DD-MM-YYYY format',
            examples: ['31-12-1980'],
          }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          IDXN: Type.String({ description: 'Index Number', examples: ['1234567/001'] }),
          UID: Type.String({ description: 'Aadhaar number', examples: ['123412341234'] }),
          YOE: Type.String({ description: 'Year Of Examination -YYYY', examples: ['2016'] }),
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
