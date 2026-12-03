import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const cvipcHandler = new Hono().post(
  '/cvipc/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UDF1: Type.String({ description: 'Policy Number', examples: ['1301002334568097565'] }),
          UDF2: Type.String({ description: 'Customer Id', examples: ['PO98765432'] }),
          UDF3: Type.String({ description: 'Policy Start Date', examples: ['DD/MM/YYYY'] }),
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
