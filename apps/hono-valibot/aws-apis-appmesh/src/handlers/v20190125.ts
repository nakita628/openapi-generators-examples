import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        gatewayRouteName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the gateway route.'),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of a gRPC gateway route.',
                  ),
                ),
              ]),
              http2Route: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP/2 gateway route.',
                  ),
                ),
              ]),
              httpRoute: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP gateway route.',
                  ),
                ),
              ]),
              priority: v.intersect([
                GatewayRoutePrioritySchema,
                v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
              ]),
            }),
          ),
          v.description(
            'An object that represents a gateway route specification. Specify one gateway route type.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        meshName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the service mesh.'),
        ),
        spec: v.optional(
          v.pipe(
            v.partial(
              v.object({
                egressFilter: v.intersect([
                  EgressFilterSchema,
                  v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
                ]),
                serviceDiscovery: MeshServiceDiscoverySchema,
              }),
            ),
            v.description('An object that represents the specification of a service mesh.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        routeName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the route.'),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a gRPC route.'),
                ),
              ]),
              http2Route: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP/2 route.'),
                ),
              ]),
              httpRoute: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP route.'),
                ),
              ]),
              priority: v.intersect([
                RoutePrioritySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  ),
                ),
              ]),
              tcpRoute: v.intersect([
                TcpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a TCP route.'),
                ),
              ]),
            }),
          ),
          v.description('An object that represents a route specification. Specify one route type.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                VirtualGatewayBackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                VirtualGatewayListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: VirtualGatewayLoggingSchema,
            }),
          ),
          v.description('An object that represents the specification of a service mesh resource.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualGatewayName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual gateway.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                BackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              backends: v.intersect([
                BackendsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The backends that the virtual node is expected to send outbound traffic to.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                ListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: v.intersect([
                LoggingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The inbound and outbound access logging information for the virtual node.',
                  ),
                ),
              ]),
              serviceDiscovery: v.intersect([
                ServiceDiscoverySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual node.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualNodeName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual node.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              listeners: v.intersect([
                VirtualRouterListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual router.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualRouterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name to use for the virtual router.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          meshOwner: v.pipe(v.string(), v.codePoints(12)),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              provider: v.intersect([
                VirtualServiceProviderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual service.'),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
            ),
          ),
        ),
        virtualServiceName: v.pipe(
          v.string(),
          v.description('The name to use for the virtual service.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      v.object({
        gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      v.object({
        gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of a gRPC gateway route.',
                  ),
                ),
              ]),
              http2Route: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP/2 gateway route.',
                  ),
                ),
              ]),
              httpRoute: v.intersect([
                HttpGatewayRouteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An object that represents the specification of an HTTP gateway route.',
                  ),
                ),
              ]),
              priority: v.intersect([
                GatewayRoutePrioritySchema,
                v.pipe(v.any(), v.description('The ordering of the gateway routes spec.')),
              ]),
            }),
          ),
          v.description(
            'An object that represents a gateway route specification. Specify one gateway route type.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      v.object({
        gatewayRouteName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
          spec: v.pipe(
            v.partial(
              v.object({
                egressFilter: v.intersect([
                  EgressFilterSchema,
                  v.pipe(v.any(), v.description('The egress filter rules for the service mesh.')),
                ]),
                serviceDiscovery: MeshServiceDiscoverySchema,
              }),
            ),
            v.description('An object that represents the specification of a service mesh.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName',
    sValidator(
      'param',
      v.object({ meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              grpcRoute: v.intersect([
                GrpcRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a gRPC route.'),
                ),
              ]),
              http2Route: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP/2 route.'),
                ),
              ]),
              httpRoute: v.intersect([
                HttpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of an HTTP route.'),
                ),
              ]),
              priority: v.intersect([
                RoutePrioritySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  ),
                ),
              ]),
              tcpRoute: v.intersect([
                TcpRouteSchema,
                v.pipe(
                  v.any(),
                  v.description('An object that represents the specification of a TCP route.'),
                ),
              ]),
            }),
          ),
          v.description('An object that represents a route specification. Specify one route type.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        routeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                VirtualGatewayBackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                VirtualGatewayListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: VirtualGatewayLoggingSchema,
            }),
          ),
          v.description('An object that represents the specification of a service mesh resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualGatewayName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              backendDefaults: v.intersect([
                BackendDefaultsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A reference to an object that represents the defaults for backends.',
                  ),
                ),
              ]),
              backends: v.intersect([
                BackendsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The backends that the virtual node is expected to send outbound traffic to.',
                  ),
                ),
              ]),
              listeners: v.intersect([
                ListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
              logging: v.intersect([
                LoggingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The inbound and outbound access logging information for the virtual node.',
                  ),
                ),
              ]),
              serviceDiscovery: v.intersect([
                ServiceDiscoverySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual node.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualNodeName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              listeners: v.intersect([
                VirtualRouterListenersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual router.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualRouterName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualServiceName: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualServiceName: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
            ),
          ),
        ),
        spec: v.pipe(
          v.partial(
            v.object({
              provider: v.intersect([
                VirtualServiceProviderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('An object that represents the specification of a virtual service.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      v.object({
        meshName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        virtualServiceName: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ meshOwner: v.pipe(v.string(), v.codePoints(12)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/tags#resourceArn',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        resourceArn: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/tag#resourceArn',
    sValidator('query', v.object({ resourceArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.pipe(v.array(TagRefSchema), v.minLength(0), v.maxLength(50)),
          v.description(
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/untag#resourceArn',
    sValidator('query', v.object({ resourceArn: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        tagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
          v.description('The keys of the tags to be removed.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
