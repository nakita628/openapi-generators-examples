import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
  LaunchConfigurationSchema,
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

export const updateLaunchConfigurationHandler = new Hono().post(
  '/UpdateLaunchConfiguration',
  describeRoute({
    operationId: 'UpdateLaunchConfiguration',
    description: 'Updates multiple LaunchConfigurations by Source Server ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LaunchConfigurationSchema)) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '483': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        bootMode: Type.Optional(
          Type.Union([Type.Literal('LEGACY_BIOS'), Type.Literal('UEFI')], {
            description: 'Update Launch configuration boot mode request.',
          }),
        ),
        copyPrivateIp: Type.Optional(
          Type.Boolean({ description: 'Update Launch configuration copy Private IP request.' }),
        ),
        copyTags: Type.Optional(
          Type.Boolean({ description: 'Update Launch configuration copy Tags request.' }),
        ),
        enableMapAutoTagging: Type.Optional(
          Type.Boolean({ description: 'Enable map auto tagging.' }),
        ),
        launchDisposition: Type.Optional(
          Type.Union([Type.Literal('STOPPED'), Type.Literal('STARTED')], {
            description: 'Update Launch configuration launch disposition request.',
          }),
        ),
        licensing: Type.Optional(
          Type.Object(
            {
              osByol: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Configure BYOL OS licensing.' }),
                ]),
              ),
            },
            { description: 'Configure Licensing.' },
          ),
        ),
        mapAutoTaggingMpeID: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'Launch configuration map auto tagging MPE ID.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 128,
            description: 'Update Launch configuration name request.',
          }),
        ),
        postLaunchActions: Type.Optional(
          Type.Object(
            {
              cloudWatchLogGroupName: Type.Optional(
                Type.Intersect([
                  CloudWatchLogGroupNameSchema,
                  Type.Any({
                    description: "AWS Systems Manager Command's CloudWatch log group name.",
                  }),
                ]),
              ),
              deployment: Type.Optional(
                Type.Intersect([
                  PostLaunchActionsDeploymentTypeSchema,
                  Type.Any({
                    description:
                      'Deployment type in which AWS Systems Manager Documents will be executed.',
                  }),
                ]),
              ),
              s3LogBucket: Type.Optional(
                Type.Intersect([
                  S3LogBucketNameSchema,
                  Type.Any({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
                ]),
              ),
              s3OutputKeyPrefix: Type.Optional(
                Type.Intersect([
                  BoundedStringSchema,
                  Type.Any({
                    description: "AWS Systems Manager Command's logs S3 output key prefix.",
                  }),
                ]),
              ),
              ssmDocuments: Type.Optional(
                Type.Intersect([
                  SsmDocumentsSchema,
                  Type.Any({ description: 'AWS Systems Manager Documents.' }),
                ]),
              ),
            },
            { description: 'Post Launch Actions to executed on the Test or Cutover instance.' },
          ),
        ),
        sourceServerID: Type.String({
          pattern: '^s-[0-9a-zA-Z]{17}$',
          minLength: 19,
          maxLength: 19,
          description: 'Update Launch configuration by Source Server ID request.',
        }),
        targetInstanceTypeRightSizingMethod: Type.Optional(
          Type.Union([Type.Literal('NONE'), Type.Literal('BASIC')], {
            description: 'Update Launch configuration Target instance right sizing request.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
