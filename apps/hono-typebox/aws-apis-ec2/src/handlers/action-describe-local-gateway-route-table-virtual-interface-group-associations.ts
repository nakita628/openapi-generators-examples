import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

export const actionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsHandler =
  new Hono()
    .get(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      tbValidator(
        'query',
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
      tbValidator(
        'header',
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
      (c) => { throw new Error('Not implemented') },
    )
    .post(
      '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
      tbValidator(
        'query',
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
          Action: Type.Literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
      tbValidator(
        'header',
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
      (c) => { throw new Error('Not implemented') },
    )
