import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const btcerHandler = new Hono().post(
  '/btcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          Cert_Type: Type.String({
            description: 'Type of Certificate',
            examples: ['Birth_Certificate,Still_Birth_Certificate'],
          }),
          DateofEvent: Type.String({ description: 'Date of Birth', examples: ['dd-mm-yyyy'] }),
          RegisNumber: Type.String({
            description: 'Registration Number',
            examples: ['081290010000006003XX'],
          }),
          Year: Type.String({
            description: 'Year of Registration',
            examples: ['2015,2016,2017,2018,2019,2020'],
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
