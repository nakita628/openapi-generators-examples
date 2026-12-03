import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const operationUpdateJobActionUpdateJobHandler = new Hono()
  .get(
    '/#Operation=UpdateJob&Action=UpdateJob',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('UpdateJob'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        JobId: Type.String({
          description: 'A unique identifier which refers to a particular job.',
        }),
        Manifest: Type.String({ description: 'The UTF-8 encoded text of the manifest file.' }),
        JobType: Type.Union([Type.Literal('Import'), Type.Literal('Export')], {
          description: 'Specifies whether the job to initiate is an import or export job.',
        }),
        ValidateOnly: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        APIVersion: Type.Optional(
          Type.String({ description: 'Specifies the version of the client tool.' }),
        ),
        Operation: Type.Literal('UpdateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=UpdateJob&Action=UpdateJob',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('UpdateJob'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        Operation: Type.Literal('UpdateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
