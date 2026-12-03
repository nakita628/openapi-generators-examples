import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const cripcHandler = new Hono().post(
  '/cripc/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          DOB: Type.String({
            description: 'Date of birth in DD-MM-YYYY format',
            examples: ['31-12-1980'],
          }),
          DocumentNumber: Type.String({
            description: 'Enter Value',
            examples: ['01234567890/12345678901234567/AA11AA1111'],
          }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          GENDER: Type.String({
            description: 'Gender - M for male, F for female and O for other',
            examples: ['M'],
          }),
          PolicyNumber: Type.String({ description: 'PolicyNumber', examples: ['D0123456789'] }),
          SearchDocument: Type.String({
            description: 'Select Any one form the list',
            examples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
          }),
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
