import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LaunchConfigurationTemplateSchema,
  PositiveIntegerSchema,
  VolumeTypeSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
  AccessDeniedExceptionSchema,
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

export const updateLaunchConfigurationTemplateHandler = new Hono().post(
  '/UpdateLaunchConfigurationTemplate',
  describeRoute({
    operationId: 'UpdateLaunchConfigurationTemplate',
    description: 'Updates an existing Launch Configuration Template by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LaunchConfigurationTemplateSchema)),
          },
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
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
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
        associatePublicIpAddress: Type.Optional(
          Type.Boolean({ description: 'Associate public Ip address.' }),
        ),
        bootMode: Type.Optional(
          Type.Union([Type.Literal('LEGACY_BIOS'), Type.Literal('UEFI')], {
            description: 'Launch configuration template boot mode.',
          }),
        ),
        copyPrivateIp: Type.Optional(Type.Boolean({ description: 'Copy private Ip.' })),
        copyTags: Type.Optional(Type.Boolean({ description: 'Copy tags.' })),
        enableMapAutoTagging: Type.Optional(
          Type.Boolean({ description: 'Enable map auto tagging.' }),
        ),
        largeVolumeConf: Type.Optional(
          Type.Object(
            {
              iops: Type.Optional(
                Type.Intersect([
                  PositiveIntegerSchema,
                  Type.Any({ description: 'Launch template disk iops configuration.' }),
                ]),
              ),
              throughput: Type.Optional(
                Type.Intersect([
                  PositiveIntegerSchema,
                  Type.Any({ description: 'Launch template disk throughput configuration.' }),
                ]),
              ),
              volumeType: Type.Optional(
                Type.Intersect([
                  VolumeTypeSchema,
                  Type.Any({ description: 'Launch template disk volume type configuration.' }),
                ]),
              ),
            },
            { description: 'Launch template disk configuration.' },
          ),
        ),
        launchConfigurationTemplateID: Type.String({
          pattern: '^lct-[0-9a-zA-Z]{17}$',
          minLength: 21,
          maxLength: 21,
          description: 'Launch Configuration Template ID.',
        }),
        launchDisposition: Type.Optional(
          Type.Union([Type.Literal('STOPPED'), Type.Literal('STARTED')], {
            description: 'Launch disposition.',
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
            description: 'Launch configuration template map auto tagging MPE ID.',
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
        smallVolumeConf: Type.Optional(
          Type.Object(
            {
              iops: Type.Optional(
                Type.Intersect([
                  PositiveIntegerSchema,
                  Type.Any({ description: 'Launch template disk iops configuration.' }),
                ]),
              ),
              throughput: Type.Optional(
                Type.Intersect([
                  PositiveIntegerSchema,
                  Type.Any({ description: 'Launch template disk throughput configuration.' }),
                ]),
              ),
              volumeType: Type.Optional(
                Type.Intersect([
                  VolumeTypeSchema,
                  Type.Any({ description: 'Launch template disk volume type configuration.' }),
                ]),
              ),
            },
            { description: 'Launch template disk configuration.' },
          ),
        ),
        smallVolumeMaxSize: Type.Optional(
          Type.Integer({ minimum: 0, description: 'Small volume maximum size.' }),
        ),
        targetInstanceTypeRightSizingMethod: Type.Optional(
          Type.Union([Type.Literal('NONE'), Type.Literal('BASIC')], {
            description: 'Target instance type right-sizing method.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
