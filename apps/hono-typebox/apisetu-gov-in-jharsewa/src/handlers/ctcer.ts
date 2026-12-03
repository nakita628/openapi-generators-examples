import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const ctcerHandler = new Hono().post(
  '/ctcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          RefNo: Type.String({
            description: 'Application Reference Number',
            examples: ['Ex. JHRC/2018/236543'],
          }),
          TokenNo: Type.String({
            description: 'Certificate Token Number',
            examples: [
              'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
            ],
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
