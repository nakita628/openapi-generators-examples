import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FilterSchema,
  DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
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

export const actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler =
  new Hono()
    .get(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      describeRoute({
        operationId: 'GET_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        responses: {
          '200': {
            description: 'Success',
            content: {
              'text/xml': {
                schema: resolver(
                  toStandardSchemaV1(
                    DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
                  ),
                ),
              },
            },
          },
        },
      }),
      validator(
        'query',
        toStandardSchemaV1(
          Type.Object({
            LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: Type.Optional(
              Type.Array(
                Type.Intersect([
                  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
                  Type.Any(),
                ]),
              ),
            ),
            Filter: Type.Optional(Type.Array(Type.Intersect([FilterSchema, Type.Any()]))),
            MaxResults: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 5,
                    () => 'must be >= 5',
                  ),
                  (value) => Number(value) <= 1000,
                  () => 'must be <= 1000',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            NextToken: Type.Optional(Type.String()),
            DryRun: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            Action: Type.Literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
            Version: Type.Literal('2016-11-15'),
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
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      describeRoute({
        operationId: 'POST_DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
        description:
          'Describes the associations between virtual interface groups and local gateway route tables.',
        responses: {
          '200': {
            description: 'Success',
            content: {
              'text/xml': {
                schema: resolver(
                  toStandardSchemaV1(
                    DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsResultSchema,
                  ),
                ),
              },
            },
          },
        },
      }),
      validator(
        'query',
        toStandardSchemaV1(
          Type.Object({
            MaxResults: Type.Optional(Type.String()),
            NextToken: Type.Optional(Type.String()),
            Action: Type.Literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
            Version: Type.Literal('2016-11-15'),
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
