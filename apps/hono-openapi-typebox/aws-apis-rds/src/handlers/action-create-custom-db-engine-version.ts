import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  KMSKeyNotAccessibleFaultSchema,
  DBEngineVersionSchema,
  CustomDBEngineVersionAlreadyExistsFaultSchema,
  CustomDBEngineVersionQuotaExceededFaultSchema,
  Ec2ImagePropertiesNotSupportedFaultSchema,
  CreateCustomDBEngineVersionFaultSchema,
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

export const actionCreateCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=CreateCustomDBEngineVersion',
    describeRoute({
      operationId: 'GET_CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(DBEngineVersionSchema)) } },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Ec2ImagePropertiesNotSupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateCustomDBEngineVersionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
          EngineVersion: Type.String({
            pattern: '^[a-z0-9_.-]{1,60}$',
            minLength: 1,
            maxLength: 60,
          }),
          DatabaseInstallationFilesS3BucketName: Type.Optional(
            Type.String({ pattern: '.*', minLength: 3, maxLength: 63 }),
          ),
          DatabaseInstallationFilesS3Prefix: Type.Optional(
            Type.String({ pattern: '.*', minLength: 1, maxLength: 255 }),
          ),
          ImageId: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 255 })),
          KMSKeyId: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9_:\\-\\/]+', minLength: 1, maxLength: 2048 }),
          ),
          Description: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
          Manifest: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 51000 }),
          ),
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Type.Literal('CreateCustomDBEngineVersion'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateCustomDBEngineVersion',
    describeRoute({
      operationId: 'POST_CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(DBEngineVersionSchema)) } },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CustomDBEngineVersionQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Ec2ImagePropertiesNotSupportedFaultSchema)),
            },
          },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)) },
          },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateCustomDBEngineVersionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateCustomDBEngineVersion'),
          Version: Type.Literal('2014-10-31'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
