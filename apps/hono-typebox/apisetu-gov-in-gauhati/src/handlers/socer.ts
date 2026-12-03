import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const socerHandler = new Hono().post(
  '/socer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          APPL_NO: Type.String({ description: 'Application No', examples: ['A18xxxxxx'] }),
          DOB: Type.String({ description: 'Date of birth', examples: ['01-01-2001'] }),
          FullName: Type.String({ description: 'Name', examples: ['Ashish Ranjan'] }),
          SESSION: Type.String({ description: 'Session', examples: ['2018 - 2019'] }),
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
