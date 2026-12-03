import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BackendDefaultsSchema,
  BackendsSchema,
  CreateGatewayRouteOutputSchema,
  CreateMeshOutputSchema,
  CreateRouteOutputSchema,
  CreateVirtualGatewayOutputSchema,
  CreateVirtualNodeOutputSchema,
  CreateVirtualRouterOutputSchema,
  CreateVirtualServiceOutputSchema,
  DeleteGatewayRouteOutputSchema,
  DeleteMeshOutputSchema,
  DeleteRouteOutputSchema,
  DeleteVirtualGatewayOutputSchema,
  DeleteVirtualNodeOutputSchema,
  DeleteVirtualRouterOutputSchema,
  DeleteVirtualServiceOutputSchema,
  DescribeGatewayRouteOutputSchema,
  DescribeMeshOutputSchema,
  DescribeRouteOutputSchema,
  DescribeVirtualGatewayOutputSchema,
  DescribeVirtualNodeOutputSchema,
  DescribeVirtualRouterOutputSchema,
  DescribeVirtualServiceOutputSchema,
  EgressFilterSchema,
  GatewayRoutePrioritySchema,
  GrpcGatewayRouteSchema,
  GrpcRouteSchema,
  HttpGatewayRouteSchema,
  HttpRouteSchema,
  ListGatewayRoutesOutputSchema,
  ListMeshesOutputSchema,
  ListRoutesOutputSchema,
  ListTagsForResourceOutputSchema,
  ListVirtualGatewaysOutputSchema,
  ListVirtualNodesOutputSchema,
  ListVirtualRoutersOutputSchema,
  ListVirtualServicesOutputSchema,
  ListenersSchema,
  LoggingSchema,
  MeshServiceDiscoverySchema,
  RoutePrioritySchema,
  ServiceDiscoverySchema,
  TagKeySchema,
  TagRefSchema,
  TagResourceOutputSchema,
  TcpRouteSchema,
  UntagResourceOutputSchema,
  UpdateGatewayRouteOutputSchema,
  UpdateMeshOutputSchema,
  UpdateRouteOutputSchema,
  UpdateVirtualGatewayOutputSchema,
  UpdateVirtualNodeOutputSchema,
  UpdateVirtualRouterOutputSchema,
  UpdateVirtualServiceOutputSchema,
  VirtualGatewayBackendDefaultsSchema,
  VirtualGatewayListenersSchema,
  VirtualGatewayLoggingSchema,
  VirtualRouterListenersSchema,
  VirtualServiceProviderSchema,
} from '../components'

const t = initTRPC.create()

export const v20190125Router = t.router({
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(ListGatewayRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the gateway route.'),
        spec: type({
          'grpcRoute?': type(GrpcGatewayRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of a gRPC gateway route.',
            ),
          ),
          'http2Route?': type(HttpGatewayRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP/2 gateway route.',
            ),
          ),
          'httpRoute?': type(HttpGatewayRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP gateway route.',
            ),
          ),
          'priority?': type(GatewayRoutePrioritySchema).and(
            type('unknown').describe('The ordering of the gateway routes spec.'),
          ),
        }).describe(
          'An object that represents a gateway route specification. Specify one gateway route type.',
        ),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
      }),
    )
    .output(CreateGatewayRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125Meshes: t.procedure
    .input(
      type({ 'limit?': 'number.integer >= 1 & number.integer <= 100', 'nextToken?': 'string' }),
    )
    .output(ListMeshesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125Meshes: t.procedure
    .input(
      type({
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the service mesh.'),
        'spec?': type({
          'egressFilter?': type(EgressFilterSchema).and(
            type('unknown').describe('The egress filter rules for the service mesh.'),
          ),
          'serviceDiscovery?': MeshServiceDiscoverySchema,
        }).describe('An object that represents the specification of a service mesh.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
      }),
    )
    .output(CreateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(ListRoutesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the route.'),
        spec: type({
          'grpcRoute?': type(GrpcRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of a gRPC route.',
            ),
          ),
          'http2Route?': type(HttpRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP/2 route.',
            ),
          ),
          'httpRoute?': type(HttpRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP route.',
            ),
          ),
          'priority?': type(RoutePrioritySchema).and(
            type('unknown').describe(
              'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
            ),
          ),
          'tcpRoute?': type(TcpRouteSchema).and(
            type('unknown').describe('An object that represents the specification of a TCP route.'),
          ),
        }).describe('An object that represents a route specification. Specify one route type.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
      }),
    )
    .output(CreateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    )
    .output(ListVirtualGatewaysOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGateways: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'backendDefaults?': type(VirtualGatewayBackendDefaultsSchema).and(
            type('unknown').describe(
              'A reference to an object that represents the defaults for backends.',
            ),
          ),
          'listeners?': type(VirtualGatewayListenersSchema).and(
            type('unknown').describe(
              'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
          'logging?': VirtualGatewayLoggingSchema,
        }).describe('An object that represents the specification of a service mesh resource.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the virtual gateway.'),
      }),
    )
    .output(CreateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    )
    .output(ListVirtualNodesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodes: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'backendDefaults?': type(BackendDefaultsSchema).and(
            type('unknown').describe(
              'A reference to an object that represents the defaults for backends.',
            ),
          ),
          'backends?': type(BackendsSchema).and(
            type('unknown').describe(
              'The backends that the virtual node is expected to send outbound traffic to.',
            ),
          ),
          'listeners?': type(ListenersSchema).and(
            type('unknown').describe(
              'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
          'logging?': type(LoggingSchema).and(
            type('unknown').describe(
              'The inbound and outbound access logging information for the virtual node.',
            ),
          ),
          'serviceDiscovery?': type(ServiceDiscoverySchema).and(
            type('unknown').describe(
              'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual node.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the virtual node.'),
      }),
    )
    .output(CreateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    )
    .output(ListVirtualRoutersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouters: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'listeners?': type(VirtualRouterListenersSchema).and(
            type('unknown').describe(
              'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual router.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name to use for the virtual router.'),
      }),
    )
    .output(CreateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    )
    .output(ListVirtualServicesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServices: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'provider?': type(VirtualServiceProviderSchema).and(
            type('unknown').describe(
              'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual service.'),
        'tags?': type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        virtualServiceName: type('string').describe('The name to use for the virtual service.'),
      }),
    )
    .output(CreateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        type({
          gatewayRouteName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          meshName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'meshOwner?': type('string').narrow(
            (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
          ),
          virtualGatewayName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        }),
      )
      .output(DescribeGatewayRouteOutputSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        type({
          gatewayRouteName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          meshName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'meshOwner?': type('string').narrow(
            (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
          ),
          virtualGatewayName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'clientToken?': type('string').describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          ),
          spec: type({
            'grpcRoute?': type(GrpcGatewayRouteSchema).and(
              type('unknown').describe(
                'An object that represents the specification of a gRPC gateway route.',
              ),
            ),
            'http2Route?': type(HttpGatewayRouteSchema).and(
              type('unknown').describe(
                'An object that represents the specification of an HTTP/2 gateway route.',
              ),
            ),
            'httpRoute?': type(HttpGatewayRouteSchema).and(
              type('unknown').describe(
                'An object that represents the specification of an HTTP gateway route.',
              ),
            ),
            'priority?': type(GatewayRoutePrioritySchema).and(
              type('unknown').describe('The ordering of the gateway routes spec.'),
            ),
          }).describe(
            'An object that represents a gateway route specification. Specify one gateway route type.',
          ),
        }),
      )
      .output(UpdateGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName:
    t.procedure
      .input(
        type({
          gatewayRouteName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          meshName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          'meshOwner?': type('string').narrow(
            (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
          ),
          virtualGatewayName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        }),
      )
      .output(DeleteGatewayRouteOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV20190125MeshesMeshName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    )
    .output(DescribeMeshOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        'spec?': type({
          'egressFilter?': type(EgressFilterSchema).and(
            type('unknown').describe('The egress filter rules for the service mesh.'),
          ),
          'serviceDiscovery?': MeshServiceDiscoverySchema,
        }).describe('An object that represents the specification of a service mesh.'),
      }),
    )
    .output(UpdateMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteMeshOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeRouteOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'grpcRoute?': type(GrpcRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of a gRPC route.',
            ),
          ),
          'http2Route?': type(HttpRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP/2 route.',
            ),
          ),
          'httpRoute?': type(HttpRouteSchema).and(
            type('unknown').describe(
              'An object that represents the specification of an HTTP route.',
            ),
          ),
          'priority?': type(RoutePrioritySchema).and(
            type('unknown').describe(
              'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
            ),
          ),
          'tcpRoute?': type(TcpRouteSchema).and(
            type('unknown').describe('An object that represents the specification of a TCP route.'),
          ),
        }).describe('An object that represents a route specification. Specify one route type.'),
      }),
    )
    .output(UpdateRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteRouteOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeVirtualGatewayOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'backendDefaults?': type(VirtualGatewayBackendDefaultsSchema).and(
            type('unknown').describe(
              'A reference to an object that represents the defaults for backends.',
            ),
          ),
          'listeners?': type(VirtualGatewayListenersSchema).and(
            type('unknown').describe(
              'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
          'logging?': VirtualGatewayLoggingSchema,
        }).describe('An object that represents the specification of a service mesh resource.'),
      }),
    )
    .output(UpdateVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteVirtualGatewayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeVirtualNodeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'backendDefaults?': type(BackendDefaultsSchema).and(
            type('unknown').describe(
              'A reference to an object that represents the defaults for backends.',
            ),
          ),
          'backends?': type(BackendsSchema).and(
            type('unknown').describe(
              'The backends that the virtual node is expected to send outbound traffic to.',
            ),
          ),
          'listeners?': type(ListenersSchema).and(
            type('unknown').describe(
              'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
          'logging?': type(LoggingSchema).and(
            type('unknown').describe(
              'The inbound and outbound access logging information for the virtual node.',
            ),
          ),
          'serviceDiscovery?': type(ServiceDiscoverySchema).and(
            type('unknown').describe(
              'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual node.'),
      }),
    )
    .output(UpdateVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteVirtualNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DescribeVirtualRouterOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'listeners?': type(VirtualRouterListenersSchema).and(
            type('unknown').describe(
              'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual router.'),
      }),
    )
    .output(UpdateVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteVirtualRouterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualServiceName: 'string',
      }),
    )
    .output(DescribeVirtualServiceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualServiceName: 'string',
        'clientToken?': type('string').describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
        ),
        spec: type({
          'provider?': type(VirtualServiceProviderSchema).and(
            type('unknown').describe(
              'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
            ),
          ),
        }).describe('An object that represents the specification of a virtual service.'),
      }),
    )
    .output(UpdateVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20190125MeshesMeshNameVirtualServicesVirtualServiceName: t.procedure
    .input(
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        virtualServiceName: 'string',
      }),
    )
    .output(DeleteVirtualServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20190125TagsResourceArn: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': 'string',
        resourceArn: 'string',
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125TagResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        tags: type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
      }),
    )
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20190125UntagResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        tagKeys: type(type(TagKeySchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The keys of the tags to be removed.'),
      }),
    )
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
