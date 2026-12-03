import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GrpcGatewayRouteSchema,
  HttpGatewayRouteSchema,
  GatewayRoutePrioritySchema,
  TagRefSchema,
  EgressFilterSchema,
  MeshServiceDiscoverySchema,
  GrpcRouteSchema,
  HttpRouteSchema,
  RoutePrioritySchema,
  TcpRouteSchema,
  VirtualGatewayBackendDefaultsSchema,
  VirtualGatewayListenersSchema,
  VirtualGatewayLoggingSchema,
  BackendDefaultsSchema,
  BackendsSchema,
  ListenersSchema,
  LoggingSchema,
  ServiceDiscoverySchema,
  VirtualRouterListenersSchema,
  VirtualServiceProviderSchema,
  TagKeySchema,
} from '../components'

export const v20190125Handler = new Hono()
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      type({
        gatewayRouteName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        routeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualGatewayName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualNodeName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualRouterName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualServiceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualServiceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      type({
        meshName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        virtualServiceName: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'meshOwner?': type('string').narrow(
          (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/tags#resourceArn',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'nextToken?': 'string',
        resourceArn: 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/tag#resourceArn',
    sValidator('query', type({ resourceArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        tags: type(type(TagRefSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/untag#resourceArn',
    sValidator('query', type({ resourceArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        tagKeys: type(type(TagKeySchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe('The keys of the tags to be removed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
