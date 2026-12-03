import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        gatewayRouteName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the gateway route.' }),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of a gRPC gateway route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP/2 gateway route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP gateway route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                GatewayRoutePrioritySchema,
                z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that represents a gateway route specification. Specify one gateway route type.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        meshName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the service mesh.' }),
        spec: z
          .object({
            egressFilter: z
              .intersection(
                EgressFilterSchema,
                z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
              )
              .exactOptional(),
            serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a service mesh.' })
          .exactOptional(),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        routeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the route.' }),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a gRPC route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP/2 route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                RoutePrioritySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  }),
              )
              .exactOptional(),
            tcpRoute: z
              .intersection(
                TcpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a TCP route.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents a route specification. Specify one route type.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                VirtualGatewayBackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                VirtualGatewayListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: VirtualGatewayLoggingSchema.exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a service mesh resource.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualGatewayName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual gateway.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                BackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            backends: z
              .intersection(
                BackendsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The backends that the virtual node is expected to send outbound traffic to.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                ListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: z
              .intersection(
                LoggingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The inbound and outbound access logging information for the virtual node.',
                  }),
              )
              .exactOptional(),
            serviceDiscovery: z
              .intersection(
                ServiceDiscoverySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a virtual node.' }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualNodeName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual node.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            listeners: z
              .intersection(
                VirtualRouterListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual router.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualRouterName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name to use for the virtual router.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        meshOwner: z.string().length(12).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            provider: z
              .intersection(
                VirtualServiceProviderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual service.',
          }),
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          })
          .exactOptional(),
        virtualServiceName: z
          .string()
          .meta({ description: 'The name to use for the virtual service.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      z.object({
        gatewayRouteName: z.string().min(1).max(255),
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      z.object({
        gatewayRouteName: z.string().min(1).max(255),
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of a gRPC gateway route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP/2 gateway route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpGatewayRouteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object that represents the specification of an HTTP gateway route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                GatewayRoutePrioritySchema,
                z.any().meta({ description: 'The ordering of the gateway routes spec.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that represents a gateway route specification. Specify one gateway route type.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    sValidator(
      'param',
      z.object({
        gatewayRouteName: z.string().min(1).max(255),
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            egressFilter: z
              .intersection(
                EgressFilterSchema,
                z.any().meta({ description: 'The egress filter rules for the service mesh.' }),
              )
              .exactOptional(),
            serviceDiscovery: MeshServiceDiscoverySchema.exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a service mesh.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName',
    sValidator('param', z.object({ meshName: z.string().min(1).max(255) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            grpcRoute: z
              .intersection(
                GrpcRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a gRPC route.',
                  }),
              )
              .exactOptional(),
            http2Route: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP/2 route.',
                  }),
              )
              .exactOptional(),
            httpRoute: z
              .intersection(
                HttpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of an HTTP route.',
                  }),
              )
              .exactOptional(),
            priority: z
              .intersection(
                RoutePrioritySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                  }),
              )
              .exactOptional(),
            tcpRoute: z
              .intersection(
                TcpRouteSchema,
                z
                  .any()
                  .meta({
                    description: 'An object that represents the specification of a TCP route.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents a route specification. Specify one route type.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        routeName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                VirtualGatewayBackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                VirtualGatewayListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: VirtualGatewayLoggingSchema.exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a service mesh resource.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualGatewayName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualNodeName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualNodeName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            backendDefaults: z
              .intersection(
                BackendDefaultsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A reference to an object that represents the defaults for backends.',
                  }),
              )
              .exactOptional(),
            backends: z
              .intersection(
                BackendsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The backends that the virtual node is expected to send outbound traffic to.',
                  }),
              )
              .exactOptional(),
            listeners: z
              .intersection(
                ListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
            logging: z
              .intersection(
                LoggingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The inbound and outbound access logging information for the virtual node.',
                  }),
              )
              .exactOptional(),
            serviceDiscovery: z
              .intersection(
                ServiceDiscoverySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that represents the specification of a virtual node.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualNodeName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            listeners: z
              .intersection(
                VirtualRouterListenersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual router.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    sValidator(
      'param',
      z.object({
        meshName: z.string().min(1).max(255),
        virtualRouterName: z.string().min(1).max(255),
      }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          })
          .exactOptional(),
        spec: z
          .object({
            provider: z
              .intersection(
                VirtualServiceProviderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'An object that represents the specification of a virtual service.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    sValidator(
      'param',
      z.object({ meshName: z.string().min(1).max(255), virtualServiceName: z.string() }),
    ),
    sValidator('query', z.object({ meshOwner: z.string().length(12).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/tags#resourceArn',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/tag#resourceArn',
    sValidator('query', z.object({ resourceArn: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .array(TagRefSchema)
          .min(0)
          .max(50)
          .meta({
            description:
              'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/untag#resourceArn',
    sValidator('query', z.object({ resourceArn: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tagKeys: z
          .array(TagKeySchema)
          .min(0)
          .max(50)
          .meta({ description: 'The keys of the tags to be removed.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
