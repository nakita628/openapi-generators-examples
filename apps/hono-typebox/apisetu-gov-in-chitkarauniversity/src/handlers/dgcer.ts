import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const dgcerHandler = new Hono().post(
  '/dgcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          DEGREE: Type.String({
            description: 'Degree Name',
            examples: [
              'BACHELOR OF ENGINEERING,BACHELOR OF COMPUTER APPLICATIONS,BACHELOR OF JOURNALISM,BACHELOR OF BUSINES',
            ],
          }),
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RROLL: Type.String({ description: 'Roll No.', examples: ['I086010055'] }),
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
