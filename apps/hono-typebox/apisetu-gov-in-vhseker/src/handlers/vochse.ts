import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const vochseHandler = new Hono().post(
  '/vochse/certificate',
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
          Regno: Type.String({ description: 'Enter Regno', examples: ['123456'] }),
          Year: Type.String({ description: 'Enter Year', examples: ['2020'] }),
          type: Type.String({ description: 'Enter Exam Type', examples: ['MARCH,SAY'] }),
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
