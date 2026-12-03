import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const pancrHandler = new Hono().post(
  '/pancr/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          DOB: Type.String({
            description: 'Date of birth in DD-MM-YYYY format',
            examples: ['31-12-1980'],
          }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          GENDER: Type.String({
            description: 'Gender - M for male, F for female and O for other',
            examples: ['M'],
          }),
          PANFullName: Type.String({
            description: 'Name as in PAN Card',
            examples: ['RAMESHWAR KUMAR SINGH'],
          }),
          UID: Type.String({ description: 'Aadhaar number', examples: ['123412341234'] }),
          panno: Type.String({ description: 'PAN No.', examples: ['ABCD123EF'] }),
        }),
      ),
      consentArtifact: Type.Optional(ConsentArtifactSchemaSchema),
      format: Type.Union([Type.Literal('xml'), Type.Literal('pdf')], {
        description: 'The format of the certificate in response.',
      }),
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
