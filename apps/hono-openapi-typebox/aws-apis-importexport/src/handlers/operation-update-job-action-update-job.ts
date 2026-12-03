import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UpdateJobOutputSchema)) } },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MissingParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAddressExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidManifestFieldExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingManifestFieldExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchBucketExceptionSchema)) },
          },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MissingCustomsExceptionSchema)) },
          },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidCustomsExceptionSchema)) },
          },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidFileSystemExceptionSchema)) },
          },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MultipleRegionsExceptionSchema)) },
          },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BucketPermissionExceptionSchema)) },
          },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MalformedManifestExceptionSchema)) },
          },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnableToUpdateJobIdExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(UpdateJobOutputSchema)) } },
        },
        '480': {
          description: 'MissingParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MissingParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidAddressException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidAddressExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidManifestFieldExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidJobIdExceptionSchema)) },
          },
        },
        '486': {
          description: 'MissingManifestFieldException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MissingManifestFieldExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NoSuchBucketException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchBucketExceptionSchema)) },
          },
        },
        '488': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ExpiredJobIdExceptionSchema)) },
          },
        },
        '489': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CanceledJobIdExceptionSchema)) },
          },
        },
        '490': {
          description: 'MissingCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MissingCustomsExceptionSchema)) },
          },
        },
        '491': {
          description: 'InvalidCustomsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidCustomsExceptionSchema)) },
          },
        },
        '492': {
          description: 'InvalidFileSystemException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidFileSystemExceptionSchema)) },
          },
        },
        '493': {
          description: 'MultipleRegionsException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MultipleRegionsExceptionSchema)) },
          },
        },
        '494': {
          description: 'BucketPermissionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BucketPermissionExceptionSchema)) },
          },
        },
        '495': {
          description: 'MalformedManifestException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(MalformedManifestExceptionSchema)) },
          },
        },
        '496': {
          description: 'UnableToUpdateJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnableToUpdateJobIdExceptionSchema)),
            },
          },
        },
        '497': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVersionExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
