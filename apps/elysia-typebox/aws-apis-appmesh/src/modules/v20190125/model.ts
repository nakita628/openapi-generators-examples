import { t, type UnwrapSchema } from 'elysia'
import {
  BackendDefaultsSchema,
  BackendsSchema,
  EgressFilterSchema,
  GatewayRoutePrioritySchema,
  GrpcGatewayRouteSchema,
  GrpcRouteSchema,
  HttpGatewayRouteSchema,
  HttpRouteSchema,
  ListenersSchema,
  LoggingSchema,
  MeshServiceDiscoverySchema,
  RoutePrioritySchema,
  ServiceDiscoverySchema,
  TagKeySchema,
  TagRefSchema,
  TcpRouteSchema,
  VirtualGatewayBackendDefaultsSchema,
  VirtualGatewayListenersSchema,
  VirtualGatewayLoggingSchema,
  VirtualRouterListenersSchema,
  VirtualServiceProviderSchema,
} from '../../components/schemas'

export const V20190125Model = {
  ListGatewayRoutesParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  ListGatewayRoutesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListGatewayRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGatewayRouteParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  CreateGatewayRouteQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  CreateGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateGatewayRouteBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    gatewayRouteName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the gateway route.',
    }),
    spec: t.Object(
      {
        grpcRoute: t.Optional(t.Intersect([GrpcGatewayRouteSchema, t.Unknown()])),
        http2Route: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
        httpRoute: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
        priority: t.Optional(t.Intersect([GatewayRoutePrioritySchema, t.Unknown()])),
      },
      {
        description:
          'An object that represents a gateway route specification. Specify one gateway route type.',
      },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
  }),
  ListMeshesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListMeshesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMeshBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    meshName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the service mesh.',
    }),
    spec: t.Optional(
      t.Object(
        {
          egressFilter: t.Optional(t.Intersect([EgressFilterSchema, t.Unknown()])),
          serviceDiscovery: t.Optional(MeshServiceDiscoverySchema),
        },
        { description: 'An object that represents the specification of a service mesh.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
  }),
  ListRoutesParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  ListRoutesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListRoutesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  CreateRouteQuery: t.Object({ meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })) }),
  CreateRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRouteBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    routeName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the route.',
    }),
    spec: t.Object(
      {
        grpcRoute: t.Optional(t.Intersect([GrpcRouteSchema, t.Unknown()])),
        http2Route: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
        httpRoute: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
        priority: t.Optional(t.Intersect([RoutePrioritySchema, t.Unknown()])),
        tcpRoute: t.Optional(t.Intersect([TcpRouteSchema, t.Unknown()])),
      },
      { description: 'An object that represents a route specification. Specify one route type.' },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
  }),
  ListVirtualGatewaysParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  ListVirtualGatewaysQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListVirtualGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualGatewayParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  CreateVirtualGatewayQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  CreateVirtualGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualGatewayBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        backendDefaults: t.Optional(
          t.Intersect([VirtualGatewayBackendDefaultsSchema, t.Unknown()]),
        ),
        listeners: t.Optional(t.Intersect([VirtualGatewayListenersSchema, t.Unknown()])),
        logging: t.Optional(VirtualGatewayLoggingSchema),
      },
      { description: 'An object that represents the specification of a service mesh resource.' },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
    virtualGatewayName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the virtual gateway.',
    }),
  }),
  ListVirtualNodesParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  ListVirtualNodesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListVirtualNodesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualNodeParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  CreateVirtualNodeQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  CreateVirtualNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualNodeBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        backendDefaults: t.Optional(t.Intersect([BackendDefaultsSchema, t.Unknown()])),
        backends: t.Optional(t.Intersect([BackendsSchema, t.Unknown()])),
        listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])),
        logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
        serviceDiscovery: t.Optional(t.Intersect([ServiceDiscoverySchema, t.Unknown()])),
      },
      { description: 'An object that represents the specification of a virtual node.' },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
    virtualNodeName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the virtual node.',
    }),
  }),
  ListVirtualRoutersParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  ListVirtualRoutersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListVirtualRoutersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualRouterParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  CreateVirtualRouterQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  CreateVirtualRouterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualRouterBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      { listeners: t.Optional(t.Intersect([VirtualRouterListenersSchema, t.Unknown()])) },
      { description: 'An object that represents the specification of a virtual router.' },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
    virtualRouterName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name to use for the virtual router.',
    }),
  }),
  ListVirtualServicesParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  ListVirtualServicesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
    nextToken: t.Optional(t.String()),
  }),
  ListVirtualServicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualServiceParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  CreateVirtualServiceQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  CreateVirtualServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualServiceBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      { provider: t.Optional(t.Intersect([VirtualServiceProviderSchema, t.Unknown()])) },
      { description: 'An object that represents the specification of a virtual service.' },
    ),
    tags: t.Optional(
      t.Array(TagRefSchema, {
        minItems: 0,
        maxItems: 50,
        description:
          'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
      }),
    ),
    virtualServiceName: t.String({ description: 'The name to use for the virtual service.' }),
  }),
  DescribeGatewayRouteParams: t.Object({
    gatewayRouteName: t.String({ minLength: 1, maxLength: 255 }),
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DescribeGatewayRouteQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayRouteParams: t.Object({
    gatewayRouteName: t.String({ minLength: 1, maxLength: 255 }),
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  UpdateGatewayRouteQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  UpdateGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayRouteBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        grpcRoute: t.Optional(t.Intersect([GrpcGatewayRouteSchema, t.Unknown()])),
        http2Route: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
        httpRoute: t.Optional(t.Intersect([HttpGatewayRouteSchema, t.Unknown()])),
        priority: t.Optional(t.Intersect([GatewayRoutePrioritySchema, t.Unknown()])),
      },
      {
        description:
          'An object that represents a gateway route specification. Specify one gateway route type.',
      },
    ),
  }),
  DeleteGatewayRouteParams: t.Object({
    gatewayRouteName: t.String({ minLength: 1, maxLength: 255 }),
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteGatewayRouteQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DeleteGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeMeshParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  DescribeMeshQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeMeshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMeshParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  UpdateMeshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMeshBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Optional(
      t.Object(
        {
          egressFilter: t.Optional(t.Intersect([EgressFilterSchema, t.Unknown()])),
          serviceDiscovery: t.Optional(MeshServiceDiscoverySchema),
        },
        { description: 'An object that represents the specification of a service mesh.' },
      ),
    ),
  }),
  DeleteMeshParams: t.Object({ meshName: t.String({ minLength: 1, maxLength: 255 }) }),
  DeleteMeshHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRouteParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    routeName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DescribeRouteQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    routeName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  UpdateRouteQuery: t.Object({ meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })) }),
  UpdateRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRouteBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        grpcRoute: t.Optional(t.Intersect([GrpcRouteSchema, t.Unknown()])),
        http2Route: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
        httpRoute: t.Optional(t.Intersect([HttpRouteSchema, t.Unknown()])),
        priority: t.Optional(t.Intersect([RoutePrioritySchema, t.Unknown()])),
        tcpRoute: t.Optional(t.Intersect([TcpRouteSchema, t.Unknown()])),
      },
      { description: 'An object that represents a route specification. Specify one route type.' },
    ),
  }),
  DeleteRouteParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    routeName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteRouteQuery: t.Object({ meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })) }),
  DeleteRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVirtualGatewayParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DescribeVirtualGatewayQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeVirtualGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualGatewayParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  UpdateVirtualGatewayQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  UpdateVirtualGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualGatewayBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        backendDefaults: t.Optional(
          t.Intersect([VirtualGatewayBackendDefaultsSchema, t.Unknown()]),
        ),
        listeners: t.Optional(t.Intersect([VirtualGatewayListenersSchema, t.Unknown()])),
        logging: t.Optional(VirtualGatewayLoggingSchema),
      },
      { description: 'An object that represents the specification of a service mesh resource.' },
    ),
  }),
  DeleteVirtualGatewayParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualGatewayName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteVirtualGatewayQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DeleteVirtualGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVirtualNodeParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualNodeName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DescribeVirtualNodeQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeVirtualNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualNodeParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualNodeName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  UpdateVirtualNodeQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  UpdateVirtualNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualNodeBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      {
        backendDefaults: t.Optional(t.Intersect([BackendDefaultsSchema, t.Unknown()])),
        backends: t.Optional(t.Intersect([BackendsSchema, t.Unknown()])),
        listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])),
        logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
        serviceDiscovery: t.Optional(t.Intersect([ServiceDiscoverySchema, t.Unknown()])),
      },
      { description: 'An object that represents the specification of a virtual node.' },
    ),
  }),
  DeleteVirtualNodeParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualNodeName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteVirtualNodeQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DeleteVirtualNodeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVirtualRouterParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DescribeVirtualRouterQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeVirtualRouterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualRouterParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  UpdateVirtualRouterQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  UpdateVirtualRouterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualRouterBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      { listeners: t.Optional(t.Intersect([VirtualRouterListenersSchema, t.Unknown()])) },
      { description: 'An object that represents the specification of a virtual router.' },
    ),
  }),
  DeleteVirtualRouterParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualRouterName: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteVirtualRouterQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DeleteVirtualRouterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVirtualServiceParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualServiceName: t.String(),
  }),
  DescribeVirtualServiceQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DescribeVirtualServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualServiceParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualServiceName: t.String(),
  }),
  UpdateVirtualServiceQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  UpdateVirtualServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateVirtualServiceBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
      }),
    ),
    spec: t.Object(
      { provider: t.Optional(t.Intersect([VirtualServiceProviderSchema, t.Unknown()])) },
      { description: 'An object that represents the specification of a virtual service.' },
    ),
  }),
  DeleteVirtualServiceParams: t.Object({
    meshName: t.String({ minLength: 1, maxLength: 255 }),
    virtualServiceName: t.String(),
  }),
  DeleteVirtualServiceQuery: t.Object({
    meshOwner: t.Optional(t.String({ minLength: 12, maxLength: 12 })),
  }),
  DeleteVirtualServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(t.String()),
    resourceArn: t.String(),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceQuery: t.Object({ resourceArn: t.String() }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Array(TagRefSchema, {
      minItems: 0,
      maxItems: 50,
      description:
        'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
    }),
  }),
  UntagResourceQuery: t.Object({ resourceArn: t.String() }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    tagKeys: t.Array(TagKeySchema, {
      minItems: 0,
      maxItems: 50,
      description: 'The keys of the tags to be removed.',
    }),
  }),
} as const

export type V20190125Model = {
  [k in keyof typeof V20190125Model]: UnwrapSchema<(typeof V20190125Model)[k]>
}
