import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
  MissingParameterExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidAddressExceptionSchema,
  InvalidManifestFieldExceptionSchema,
  MissingManifestFieldExceptionSchema,
  NoSuchBucketExceptionSchema,
  MissingCustomsExceptionSchema,
  InvalidCustomsExceptionSchema,
  InvalidFileSystemExceptionSchema,
  MultipleRegionsExceptionSchema,
  BucketPermissionExceptionSchema,
  MalformedManifestExceptionSchema,
  UpdateJobOutputSchema,
  UnableToUpdateJobIdExceptionSchema,
} from '../components'

export const operationUpdateJobActionUpdateJobHandler = new Hono()
  .get(
    '/#Operation=UpdateJob&Action=UpdateJob',
    describeRoute({
      operationId: 'GET_UpdateJob',
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UpdateJobOutputSchema)) },
          },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAddressExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidManifestFieldExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingManifestFieldExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchBucketExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingCustomsExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidCustomsExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidFileSystemExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MultipleRegionsExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BucketPermissionExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MalformedManifestExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnableToUpdateJobIdExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('UpdateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobId: Schema.String.annotate({
            description: 'A unique identifier which refers to a particular job.',
          }),
          Manifest: Schema.String.annotate({
            description: 'The UTF-8 encoded text of the manifest file.',
          }),
          JobType: Schema.Literals(['Import', 'Export']).annotate({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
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
          Operation: Schema.Literal('UpdateJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=UpdateJob&Action=UpdateJob',
    describeRoute({
      operationId: 'POST_UpdateJob',
      description:
        'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UpdateJobOutputSchema)) },
          },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAddressExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidManifestFieldExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingManifestFieldExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchBucketExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MissingCustomsExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidCustomsExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidFileSystemExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MultipleRegionsExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BucketPermissionExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MalformedManifestExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnableToUpdateJobIdExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('UpdateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('UpdateJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
