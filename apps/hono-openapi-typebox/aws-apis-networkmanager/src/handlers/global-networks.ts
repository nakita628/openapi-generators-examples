import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  AssociateConnectPeerResponseSchema,
  ServiceQuotaExceededExceptionSchema,
  AssociateCustomerGatewayResponseSchema,
  AssociateLinkResponseSchema,
  AssociateTransitGatewayConnectPeerResponseSchema,
  TagSchema,
  ConstrainedStringSchema,
  CreateConnectionResponseSchema,
  CreateDeviceResponseSchema,
  SubnetArnSchema,
  CreateGlobalNetworkResponseSchema,
  CreateLinkResponseSchema,
  IntegerSchema,
  CreateSiteResponseSchema,
  DeleteConnectionResponseSchema,
  DeleteDeviceResponseSchema,
  DeleteGlobalNetworkResponseSchema,
  DeleteLinkResponseSchema,
  DeleteSiteResponseSchema,
  DeregisterTransitGatewayResponseSchema,
  DescribeGlobalNetworksResponseSchema,
  GlobalNetworkIdSchema,
  DisassociateConnectPeerResponseSchema,
  DisassociateCustomerGatewayResponseSchema,
  DisassociateLinkResponseSchema,
  DisassociateTransitGatewayConnectPeerResponseSchema,
  GetConnectPeerAssociationsResponseSchema,
  ConnectPeerIdSchema,
  GetConnectionsResponseSchema,
  ConnectionIdSchema,
  GetCustomerGatewayAssociationsResponseSchema,
  CustomerGatewayArnSchema,
  GetDevicesResponseSchema,
  DeviceIdSchema,
  GetLinkAssociationsResponseSchema,
  GetLinksResponseSchema,
  LinkIdSchema,
  GetNetworkResourceCountsResponseSchema,
  GetNetworkResourceRelationshipsResponseSchema,
  GetNetworkResourcesResponseSchema,
  GetNetworkRoutesResponseSchema,
  TransitGatewayRouteTableArnSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  RouteStateSchema,
  RouteTypeSchema,
  FilterValuesSchema,
  GetNetworkTelemetryResponseSchema,
  GetRouteAnalysisResponseSchema,
  GetSitesResponseSchema,
  SiteIdSchema,
  GetTransitGatewayConnectPeerAssociationsResponseSchema,
  TransitGatewayConnectPeerArnSchema,
  GetTransitGatewayRegistrationsResponseSchema,
  TransitGatewayArnSchema,
  RegisterTransitGatewayResponseSchema,
  StartRouteAnalysisResponseSchema,
  TransitGatewayAttachmentArnSchema,
  IPAddressSchema,
  UpdateConnectionResponseSchema,
  UpdateDeviceResponseSchema,
  UpdateGlobalNetworkResponseSchema,
  UpdateLinkResponseSchema,
  UpdateNetworkResourceMetadataResponseSchema,
  UpdateSiteResponseSchema,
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

export const globalNetworksHandler = new Hono()
  .get(
    '/global-networks/:globalNetworkId/connect-peer-associations',
    describeRoute({
      operationId: 'GetConnectPeerAssociations',
      description: 'Returns information about a core network Connect peer associations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConnectPeerAssociationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connectPeerIds: Type.Optional(Type.Array(ConnectPeerIdSchema)),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/connect-peer-associations',
    describeRoute({
      operationId: 'AssociateConnectPeer',
      description:
        '<p>Associates a core network Connect peer with a device and optionally, with a link. </p> <p>If you specify a link, it must be associated with the specified device. You can only associate core network Connect peers that have been created on a core network Connect attachment on a core network. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssociateConnectPeerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ConnectPeerId: Type.String({
            pattern: '^connect-peer-([0-9a-f]{8,17})$',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the Connect peer.',
          }),
          DeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the device.',
          }),
          LinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    describeRoute({
      operationId: 'GetCustomerGatewayAssociations',
      description:
        'Gets the association information for customer gateways that are associated with devices and links in your global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCustomerGatewayAssociationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customerGatewayArns: Type.Optional(Type.Array(CustomerGatewayArnSchema)),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/customer-gateway-associations',
    describeRoute({
      operationId: 'AssociateCustomerGateway',
      description:
        '<p>Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. </p> <p>You can only associate customer gateways that are connected to a VPN attachment on a transit gateway or core network registered in your global network. When you register a transit gateway or core network, customer gateways that are connected to the transit gateway are automatically included in the global network. To list customer gateways that are connected to a transit gateway, use the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeVpnConnections.html">DescribeVpnConnections</a> EC2 API and filter by <code>transit-gateway-id</code>.</p> <p>You cannot associate a customer gateway with more than one device and link. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssociateCustomerGatewayResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          CustomerGatewayArn: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 500,
            description: 'The Amazon Resource Name (ARN) of the customer gateway.',
          }),
          DeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the device.',
          }),
          LinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/link-associations',
    describeRoute({
      operationId: 'GetLinkAssociations',
      description:
        'Gets the link associations for a device or a link. Either the device ID or the link ID must be specified.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetLinkAssociationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          ),
          linkId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/link-associations',
    describeRoute({
      operationId: 'AssociateLink',
      description:
        'Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssociateLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the device.',
          }),
          LinkId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the link.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    describeRoute({
      operationId: 'GetTransitGatewayConnectPeerAssociations',
      description:
        'Gets information about one or more of your transit gateway Connect peer associations in a global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetTransitGatewayConnectPeerAssociationsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transitGatewayConnectPeerArns: Type.Optional(
            Type.Array(TransitGatewayConnectPeerArnSchema),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations',
    describeRoute({
      operationId: 'AssociateTransitGatewayConnectPeer',
      description:
        "<p>Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. </p> <p>You can only associate transit gateway Connect peers that have been created on a transit gateway that's registered in your global network.</p> <p>You cannot associate a transit gateway Connect peer with more than one device and link. </p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AssociateTransitGatewayConnectPeerResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TransitGatewayConnectPeerArn: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 500,
            description: 'The Amazon Resource Name (ARN) of the Connect peer.',
          }),
          DeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the device.',
          }),
          LinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/connections',
    describeRoute({
      operationId: 'GetConnections',
      description: 'Gets information about one or more of your connections in a global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetConnectionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connectionIds: Type.Optional(Type.Array(ConnectionIdSchema)),
          deviceId: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/connections',
    describeRoute({
      operationId: 'CreateConnection',
      description:
        'Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateConnectionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the first device in the connection.',
          }),
          ConnectedDeviceId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the second device in the connection.',
          }),
          LinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link for the first device.',
            }),
          ),
          ConnectedLinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link for the second device.',
            }),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'The tags to apply to the resource during creation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/devices',
    describeRoute({
      operationId: 'GetDevices',
      description: 'Gets information about one or more of your devices in a global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetDevicesResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deviceIds: Type.Optional(Type.Array(DeviceIdSchema)),
          siteId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/devices',
    describeRoute({
      operationId: 'CreateDevice',
      description:
        'Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AWSLocation: Type.Optional(
            Type.Object(
              {
                Zone: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({
                      description:
                        'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                    }),
                  ]),
                ),
                SubnetArn: Type.Optional(
                  Type.Intersect([
                    SubnetArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies a location in Amazon Web Services.' },
            ),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Type: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description: 'The type of the device.',
            }),
          ),
          Vendor: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          Model: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          SerialNumber: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          Location: Type.Optional(
            Type.Object(
              {
                Address: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The physical address.' }),
                  ]),
                ),
                Latitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The latitude.' }),
                  ]),
                ),
                Longitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The longitude.' }),
                  ]),
                ),
              },
              { description: 'Describes a location.' },
            ),
          ),
          SiteId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the site.',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'The tags to apply to the resource during creation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks',
    describeRoute({
      operationId: 'DescribeGlobalNetworks',
      description:
        'Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate <code>Get*</code> action. For example, to list the transit gateways in your global network, use <a>GetTransitGatewayRegistrations</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeGlobalNetworksResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkIds: Type.Optional(Type.Array(GlobalNetworkIdSchema)),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks',
    describeRoute({
      operationId: 'CreateGlobalNetwork',
      description: 'Creates a new, empty global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateGlobalNetworkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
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
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'The tags to apply to the resource during creation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/links',
    describeRoute({
      operationId: 'GetLinks',
      description:
        '<p>Gets information about one or more links in a specified global network.</p> <p>If you specify the site ID, you cannot specify the type or provider in the same request. You can specify the type and provider in the same request.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetLinksResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          linkIds: Type.Optional(Type.Array(LinkIdSchema)),
          siteId: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 })),
          type: Type.Optional(Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 })),
          provider: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/links',
    describeRoute({
      operationId: 'CreateLink',
      description: 'Creates a new link for a specified site.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateLinkResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Type: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            }),
          ),
          Bandwidth: Type.Object(
            {
              UploadSpeed: Type.Optional(
                Type.Intersect([IntegerSchema, Type.Any({ description: 'Upload speed in Mbps.' })]),
              ),
              DownloadSpeed: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({ description: 'Download speed in Mbps.' }),
                ]),
              ),
            },
            { description: 'Describes bandwidth information.' },
          ),
          Provider: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            }),
          ),
          SiteId: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 50,
            description: 'The ID of the site.',
          }),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'The tags to apply to the resource during creation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/sites',
    describeRoute({
      operationId: 'GetSites',
      description: 'Gets information about one or more of your sites in a global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSitesResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          siteIds: Type.Optional(Type.Array(SiteIdSchema)),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/sites',
    describeRoute({
      operationId: 'CreateSite',
      description: 'Creates a new site in a global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateSiteResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Location: Type.Optional(
            Type.Object(
              {
                Address: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The physical address.' }),
                  ]),
                ),
                Latitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The latitude.' }),
                  ]),
                ),
                Longitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The longitude.' }),
                  ]),
                ),
              },
              { description: 'Describes a location.' },
            ),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              description: 'The tags to apply to the resource during creation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    describeRoute({
      operationId: 'DeleteConnection',
      description: 'Deletes the specified connection in your global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteConnectionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          connectionId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .patch(
    '/global-networks/:globalNetworkId/connections/:connectionId',
    describeRoute({
      operationId: 'UpdateConnection',
      description:
        'Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateConnectionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          connectionId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          LinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link for the first device in the connection.',
            }),
          ),
          ConnectedLinkId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the link for the second device in the connection.',
            }),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    describeRoute({
      operationId: 'DeleteDevice',
      description:
        'Deletes an existing device. You must first disassociate the device from any links and customer gateways.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .patch(
    '/global-networks/:globalNetworkId/devices/:deviceId',
    describeRoute({
      operationId: 'UpdateDevice',
      description:
        'Updates the details for an existing device. To remove information for any of the parameters, specify an empty string.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AWSLocation: Type.Optional(
            Type.Object(
              {
                Zone: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({
                      description:
                        'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                    }),
                  ]),
                ),
                SubnetArn: Type.Optional(
                  Type.Intersect([
                    SubnetArnSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies a location in Amazon Web Services.' },
            ),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Type: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description: 'The type of the device.',
            }),
          ),
          Vendor: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          Model: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          SerialNumber: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          Location: Type.Optional(
            Type.Object(
              {
                Address: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The physical address.' }),
                  ]),
                ),
                Latitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The latitude.' }),
                  ]),
                ),
                Longitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The longitude.' }),
                  ]),
                ),
              },
              { description: 'Describes a location.' },
            ),
          ),
          SiteId: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 50,
              description: 'The ID of the site.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId',
    describeRoute({
      operationId: 'DeleteGlobalNetwork',
      description:
        'Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteGlobalNetworkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .patch(
    '/global-networks/:globalNetworkId',
    describeRoute({
      operationId: 'UpdateGlobalNetwork',
      description:
        'Updates an existing global network. To remove information for any of the parameters, specify an empty string.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateGlobalNetworkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/links/:linkId',
    describeRoute({
      operationId: 'DeleteLink',
      description:
        'Deletes an existing link. You must first disassociate the link from any devices and customer gateways.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteLinkResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .patch(
    '/global-networks/:globalNetworkId/links/:linkId',
    describeRoute({
      operationId: 'UpdateLink',
      description:
        'Updates the details for an existing link. To remove information for any of the parameters, specify an empty string.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateLinkResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '486': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Type: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
          Bandwidth: Type.Optional(
            Type.Object(
              {
                UploadSpeed: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'Upload speed in Mbps.' }),
                  ]),
                ),
                DownloadSpeed: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'Download speed in Mbps.' }),
                  ]),
                ),
              },
              { description: 'Describes bandwidth information.' },
            ),
          ),
          Provider: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/sites/:siteId',
    describeRoute({
      operationId: 'DeleteSite',
      description:
        'Deletes an existing site. The site cannot be associated with any device or link.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteSiteResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          siteId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .patch(
    '/global-networks/:globalNetworkId/sites/:siteId',
    describeRoute({
      operationId: 'UpdateSite',
      description:
        'Updates the information for an existing site. To remove information for any of the parameters, specify an empty string.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateSiteResponseSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          siteId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(
            Type.String({
              pattern: '[\\s\\S]*',
              minLength: 0,
              maxLength: 256,
              description:
                '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            }),
          ),
          Location: Type.Optional(
            Type.Object(
              {
                Address: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The physical address.' }),
                  ]),
                ),
                Latitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The latitude.' }),
                  ]),
                ),
                Longitude: Type.Optional(
                  Type.Intersect([
                    ConstrainedStringSchema,
                    Type.Any({ description: 'The longitude.' }),
                  ]),
                ),
              },
              { description: 'Describes a location.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-registrations/:transitGatewayArn',
    describeRoute({
      operationId: 'DeregisterTransitGateway',
      description:
        'Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeregisterTransitGatewayResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          transitGatewayArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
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
  .delete(
    '/global-networks/:globalNetworkId/connect-peer-associations/:connectPeerId',
    describeRoute({
      operationId: 'DisassociateConnectPeer',
      description: 'Disassociates a core network Connect peer from a device and a link. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisassociateConnectPeerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          connectPeerId: Type.String({
            pattern: '^connect-peer-([0-9a-f]{8,17})$',
            minLength: 0,
            maxLength: 50,
          }),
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
  .delete(
    '/global-networks/:globalNetworkId/customer-gateway-associations/:customerGatewayArn',
    describeRoute({
      operationId: 'DisassociateCustomerGateway',
      description: 'Disassociates a customer gateway from a device and a link.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisassociateCustomerGatewayResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          customerGatewayArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 500 }),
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
  .delete(
    '/global-networks/:globalNetworkId/link-associations#deviceId&linkId',
    describeRoute({
      operationId: 'DisassociateLink',
      description:
        'Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisassociateLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          deviceId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          linkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
  .delete(
    '/global-networks/:globalNetworkId/transit-gateway-connect-peer-associations/:transitGatewayConnectPeerArn',
    describeRoute({
      operationId: 'DisassociateTransitGatewayConnectPeer',
      description: 'Disassociates a transit gateway Connect peer from a device and link.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DisassociateTransitGatewayConnectPeerResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          transitGatewayConnectPeerArn: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 500,
          }),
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
  .get(
    '/global-networks/:globalNetworkId/network-resource-count',
    describeRoute({
      operationId: 'GetNetworkResourceCounts',
      description:
        'Gets the count of network resources, by resource type, for the specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkResourceCountsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          resourceType: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .get(
    '/global-networks/:globalNetworkId/network-resource-relationships',
    describeRoute({
      operationId: 'GetNetworkResourceRelationships',
      description: 'Gets the network resource relationships for the specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkResourceRelationshipsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coreNetworkId: Type.Optional(
            Type.String({
              pattern: '^core-network-([0-9a-f]{8,17})$',
              minLength: 0,
              maxLength: 50,
            }),
          ),
          registeredGatewayArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          awsRegion: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
          ),
          accountId: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
          ),
          resourceType: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
          ),
          resourceArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .get(
    '/global-networks/:globalNetworkId/network-resources',
    describeRoute({
      operationId: 'GetNetworkResources',
      description:
        '<p>Describes the network resources for the specified global network.</p> <p>The results include information from the corresponding Describe call for the resource, minus any sensitive information such as pre-shared keys.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkResourcesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coreNetworkId: Type.Optional(
            Type.String({
              pattern: '^core-network-([0-9a-f]{8,17})$',
              minLength: 0,
              maxLength: 50,
            }),
          ),
          registeredGatewayArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          awsRegion: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
          ),
          accountId: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
          ),
          resourceType: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
          ),
          resourceArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/network-routes',
    describeRoute({
      operationId: 'GetNetworkRoutes',
      description: 'Gets the network routes of the specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkRoutesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          RouteTableIdentifier: Type.Object(
            {
              TransitGatewayRouteTableArn: Type.Optional(
                Type.Intersect([
                  TransitGatewayRouteTableArnSchema,
                  Type.Any({ description: 'The ARN of the transit gateway route table.' }),
                ]),
              ),
              CoreNetworkSegmentEdge: Type.Optional(
                Type.Intersect([
                  CoreNetworkSegmentEdgeIdentifierSchema,
                  Type.Any({ description: 'The segment edge in a core network.' }),
                ]),
              ),
            },
            { description: 'Describes a route table.' },
          ),
          ExactCidrMatches: Type.Optional(
            Type.Array(ConstrainedStringSchema, { description: 'An exact CIDR block.' }),
          ),
          LongestPrefixMatches: Type.Optional(
            Type.Array(ConstrainedStringSchema, {
              description:
                'The most specific route that matches the traffic (longest prefix match).',
            }),
          ),
          SubnetOfMatches: Type.Optional(
            Type.Array(ConstrainedStringSchema, {
              description: 'The routes with a subnet that match the specified CIDR filter.',
            }),
          ),
          SupernetOfMatches: Type.Optional(
            Type.Array(ConstrainedStringSchema, {
              description:
                'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
            }),
          ),
          PrefixListIds: Type.Optional(
            Type.Array(ConstrainedStringSchema, { description: 'The IDs of the prefix lists.' }),
          ),
          States: Type.Optional(Type.Array(RouteStateSchema, { description: 'The route states.' })),
          Types: Type.Optional(Type.Array(RouteTypeSchema, { description: 'The route types.' })),
          DestinationFilters: Type.Optional(
            Type.Record(Type.String(), FilterValuesSchema, {
              description:
                'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/global-networks/:globalNetworkId/network-telemetry',
    describeRoute({
      operationId: 'GetNetworkTelemetry',
      description: 'Gets the network telemetry of the specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNetworkTelemetryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coreNetworkId: Type.Optional(
            Type.String({
              pattern: '^core-network-([0-9a-f]{8,17})$',
              minLength: 0,
              maxLength: 50,
            }),
          ),
          registeredGatewayArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          awsRegion: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 }),
          ),
          accountId: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 12, maxLength: 12 }),
          ),
          resourceType: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
          ),
          resourceArn: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
  .get(
    '/global-networks/:globalNetworkId/route-analyses/:routeAnalysisId',
    describeRoute({
      operationId: 'GetRouteAnalysis',
      description: 'Gets information about the specified route analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRouteAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          routeAnalysisId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 256 }),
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
  .get(
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    describeRoute({
      operationId: 'GetTransitGatewayRegistrations',
      description:
        'Gets information about the transit gateway registrations in a specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTransitGatewayRegistrationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          transitGatewayArns: Type.Optional(Type.Array(TransitGatewayArnSchema)),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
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
    '/global-networks/:globalNetworkId/transit-gateway-registrations',
    describeRoute({
      operationId: 'RegisterTransitGateway',
      description:
        'Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see <a href="https://docs.aws.amazon.com/network-manager/latest/tgwnm/what-are-global-networks.html#nm-available-regions">Region Availability</a> in the <i>Amazon Web Services Transit Gateways for Global Networks User Guide</i>. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterTransitGatewayResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TransitGatewayArn: Type.String({
            pattern: '[\\s\\S]*',
            minLength: 0,
            maxLength: 500,
            description: 'The Amazon Resource Name (ARN) of the transit gateway.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/global-networks/:globalNetworkId/route-analyses',
    describeRoute({
      operationId: 'StartRouteAnalysis',
      description:
        'Starts analyzing the routing path between the specified source and destination. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/route-analyzer.html">Route Analyzer</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartRouteAnalysisResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Source: Type.Object(
            {
              TransitGatewayAttachmentArn: Type.Optional(
                Type.Intersect([
                  TransitGatewayAttachmentArnSchema,
                  Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
                ]),
              ),
              IpAddress: Type.Optional(
                Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
              ),
            },
            { description: 'Describes a source or a destination.' },
          ),
          Destination: Type.Object(
            {
              TransitGatewayAttachmentArn: Type.Optional(
                Type.Intersect([
                  TransitGatewayAttachmentArnSchema,
                  Type.Any({ description: 'The ARN of the transit gateway attachment.' }),
                ]),
              ),
              IpAddress: Type.Optional(
                Type.Intersect([IPAddressSchema, Type.Any({ description: 'The IP address.' })]),
              ),
            },
            { description: 'Describes a source or a destination.' },
          ),
          IncludeReturnPath: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether to analyze the return path. The default is <code>false</code>.',
            }),
          ),
          UseMiddleboxes: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/global-networks/:globalNetworkId/network-resources/:resourceArn/metadata',
    describeRoute({
      operationId: 'UpdateNetworkResourceMetadata',
      description: 'Updates the resource metadata for the specified global network.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateNetworkResourceMetadataResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          globalNetworkId: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 50 }),
          resourceArn: Type.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 1500 }),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Metadata: Type.Record(Type.String(), ConstrainedStringSchema, {
            description: 'The resource metadata.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
