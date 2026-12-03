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
          CNAME: Type.String({ description: 'CANDIDATE NAME', examples: ['RAMESH KUMAR'] }),
          REGNO: Type.String({ description: 'REGN NO', examples: ['8/300001'] }),
          RROLL: Type.String({ description: 'ROLL NO', examples: ['130001'] }),
          YEAR: Type.String({ description: 'YEAR', examples: ['2019,2020'] }),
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
