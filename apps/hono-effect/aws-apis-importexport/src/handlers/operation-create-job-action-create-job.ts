import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const operationCreateJobActionCreateJobHandler = new Hono()
  .get(
    '/#Operation=CreateJob&Action=CreateJob',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobType: Schema.Literals(['Import', 'Export']).annotate({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
          Manifest: Schema.String.annotate({
            description: 'The UTF-8 encoded text of the manifest file.',
          }),
          ManifestAddendum: Schema.optionalKey(
            Schema.String.annotate({ description: 'For internal use only.' }),
          ),
          ValidateOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Validate the manifest and parameter values in the request but do not actually create a job.',
            }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('CreateJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CreateJob&Action=CreateJob',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('CreateJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
