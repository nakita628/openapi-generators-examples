import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const pvcerHandler = new Hono().post(
  '/pvcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          APPNO: Type.String({ description: 'Application No', examples: ['MMIG1907220002'] }),
          Date_Of_Birth: Type.String({ description: 'Date Of Birth', examples: ['11-11-1990'] }),
          ENROLNO: Type.String({ description: 'Enrollment No', examples: ['MG005M010916003'] }),
          ROLLNO: Type.String({ description: 'Roll No', examples: ['1938805'] }),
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
