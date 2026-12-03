import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const skmstHandler = new Hono().post(
  '/skmst/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          txt10thRollNo: Type.String({ description: '10thRollNumber', examples: ['eg 000000001'] }),
          txtCandidateAppSeq: Type.String({
            description: 'Registration Number',
            examples: ['0000001'],
          }),
          txtExamDate: Type.String({ description: 'ExamDate', examples: ['yyyy-mm-dd'] }),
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
