import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const twipcHandler = new Hono().post(
  '/twipc/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          PolicyNo: Type.String({ description: 'PolicyNo', examples: ['PolicyNo'] }),
          Val: Type.String({
            description: 'Enter Value',
            examples: [
              'Please enter EngineNumber and ChasisNumber for motor cases and MobileNumber for health cases',
            ],
          }),
          Verification: Type.String({
            description: 'Verification Field',
            examples: ['EngineNumber,ChasisNumber, MobileNumber'],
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
