import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  StringSchema,
  InvalidSubnetSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  CreateDBSubnetGroupResultSchema,
  DBSubnetGroupAlreadyExistsFaultSchema,
  DBSubnetGroupQuotaExceededFaultSchema,
  DBSubnetQuotaExceededFaultSchema,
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

export const actionCreateDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBSubnetGroup',
    describeRoute({
      operationId: 'GET_CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateDBSubnetGroupResultSchema)) },
          },
        },
        '480': {
          description: 'DBSubnetGroupAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBSubnetGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSubnetQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBSubnetGroupName: Type.String(),
          DBSubnetGroupDescription: Type.String(),
          SubnetIds: Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Type.Literal('CreateDBSubnetGroup'),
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
    '/#Action=CreateDBSubnetGroup',
    describeRoute({
      operationId: 'POST_CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateDBSubnetGroupResultSchema)) },
          },
        },
        '480': {
          description: 'DBSubnetGroupAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupAlreadyExistsFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBSubnetGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSubnetQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSubnetQuotaExceededFaultSchema)) },
          },
        },
        '483': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBSubnetGroupDoesNotCoverEnoughAZsSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateDBSubnetGroup'),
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
