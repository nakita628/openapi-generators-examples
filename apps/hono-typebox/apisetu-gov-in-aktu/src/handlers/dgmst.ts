import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const dgmstHandler = new Hono().post(
  '/dgmst/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          DOB: Type.String({
            description: 'Date of birth in DD-MM-YYYY format',
            examples: ['31-12-1980'],
          }),
          EnrollmentNo: Type.String({ description: 'Enrollment No', examples: ['123456789012'] }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RollNo: Type.String({ description: 'Roll No', examples: ['1234567890'] }),
          UID: Type.String({ description: 'Aadhaar number', examples: ['123412341234'] }),
          Year: Type.String({ description: 'Year', examples: ['1,2,3,4,5'] }),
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
