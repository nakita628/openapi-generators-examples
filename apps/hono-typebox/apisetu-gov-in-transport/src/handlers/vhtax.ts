import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const vhtaxHandler = new Hono().post(
  '/vhtax/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UID: Type.String({ description: 'Aadhaar number', examples: ['123412341234'] }),
          chasis_no: Type.String({
            description: 'Chassis No',
            examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
          }),
          reg_no: Type.String({
            description: 'Vehicle Registration No',
            examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
          }),
          swd_name: Type.String({
            description: 'Son / Wife / Daughter of',
            examples: ['Person Name. As per your Vehicle Registration Certificate'],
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
