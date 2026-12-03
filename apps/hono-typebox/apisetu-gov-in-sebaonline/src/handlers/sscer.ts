import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const sscerHandler = new Hono().post(
  '/sscer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          Cent: Type.String({ description: 'Roll', examples: ['B18-006'] }),
          MName: Type.String({ description: 'Mother Name', examples: ['Sana Khan'] }),
          Name: Type.String({ description: 'Name', examples: ['Abdul Khan'] }),
          RROLL: Type.String({ description: 'No.', examples: ['XXX6'] }),
          YEAR: Type.String({ description: 'Year', examples: ['2018'] }),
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
