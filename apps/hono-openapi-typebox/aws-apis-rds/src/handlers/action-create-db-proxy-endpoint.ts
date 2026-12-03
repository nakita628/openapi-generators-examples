import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  DBProxyNotFoundFaultSchema,
  StringSchema,
  InvalidSubnetSchema,
  CreateDBProxyEndpointResponseSchema,
  DBProxyEndpointAlreadyExistsFaultSchema,
  DBProxyEndpointQuotaExceededFaultSchema,
  InvalidDBProxyStateFaultSchema,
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

export const actionCreateDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '481': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBProxyEndpointQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBProxyStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBProxyName: Type.String({
            pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
            minLength: 1,
            maxLength: 63,
          }),
          DBProxyEndpointName: Type.String({
            pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
            minLength: 1,
            maxLength: 63,
          }),
          VpcSubnetIds: Type.Array(StringSchema),
          VpcSecurityGroupIds: Type.Optional(Type.Array(StringSchema)),
          TargetRole: Type.Optional(
            Type.Union([Type.Literal('READ_WRITE'), Type.Literal('READ_ONLY')]),
          ),
          Tags: Type.Optional(
            Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Type.Literal('CreateDBProxyEndpoint'),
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
    '/#Action=CreateDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '481': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBProxyEndpointQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DBProxyEndpointQuotaExceededFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidDBProxyStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateDBProxyEndpoint'),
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
