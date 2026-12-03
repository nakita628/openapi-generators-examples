import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const skcerHandler = new Hono().post(
  '/skcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          COURSE_NO: Type.String({ description: 'CERTIFICATE NO', examples: ['2019/65404/1'] }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          certificate_type: Type.String({
            description: 'CERTIFICATE TYPE',
            examples: ['NIESBUD,PMYUVA'],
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
