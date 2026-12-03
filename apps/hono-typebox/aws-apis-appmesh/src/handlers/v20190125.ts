import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        gatewayRouteName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the gateway route.',
        }),
        spec: Type.Object(
          {
            grpcRoute: Type.Optional(
              Type.Intersect([
                GrpcGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of a gRPC gateway route.',
                }),
              ]),
            ),
            http2Route: Type.Optional(
              Type.Intersect([
                HttpGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of an HTTP/2 gateway route.',
                }),
              ]),
            ),
            httpRoute: Type.Optional(
              Type.Intersect([
                HttpGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of an HTTP gateway route.',
                }),
              ]),
            ),
            priority: Type.Optional(
              Type.Intersect([
                GatewayRoutePrioritySchema,
                Type.Any({ description: 'The ordering of the gateway routes spec.' }),
              ]),
            ),
          },
          {
            description:
              'An object that represents a gateway route specification. Specify one gateway route type.',
          },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the gateway route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes',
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        meshName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the service mesh.',
        }),
        spec: Type.Optional(
          Type.Object(
            {
              egressFilter: Type.Optional(
                Type.Intersect([
                  EgressFilterSchema,
                  Type.Any({ description: 'The egress filter rules for the service mesh.' }),
                ]),
              ),
              serviceDiscovery: Type.Optional(MeshServiceDiscoverySchema),
            },
            { description: 'An object that represents the specification of a service mesh.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the service mesh to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        routeName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the route.',
        }),
        spec: Type.Object(
          {
            grpcRoute: Type.Optional(
              Type.Intersect([
                GrpcRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of a gRPC route.',
                }),
              ]),
            ),
            http2Route: Type.Optional(
              Type.Intersect([
                HttpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of an HTTP/2 route.',
                }),
              ]),
            ),
            httpRoute: Type.Optional(
              Type.Intersect([
                HttpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of an HTTP route.',
                }),
              ]),
            ),
            priority: Type.Optional(
              Type.Intersect([
                RoutePrioritySchema,
                Type.Any({
                  description:
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                }),
              ]),
            ),
            tcpRoute: Type.Optional(
              Type.Intersect([
                TcpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of a TCP route.',
                }),
              ]),
            ),
          },
          {
            description: 'An object that represents a route specification. Specify one route type.',
          },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the route to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateways',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualGateways',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            backendDefaults: Type.Optional(
              Type.Intersect([
                VirtualGatewayBackendDefaultsSchema,
                Type.Any({
                  description:
                    'A reference to an object that represents the defaults for backends.',
                }),
              ]),
            ),
            listeners: Type.Optional(
              Type.Intersect([
                VirtualGatewayListenersSchema,
                Type.Any({
                  description:
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
            logging: Type.Optional(VirtualGatewayLoggingSchema),
          },
          {
            description: 'An object that represents the specification of a service mesh resource.',
          },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the virtual gateway to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
        virtualGatewayName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the virtual gateway.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualNodes',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualNodes',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            backendDefaults: Type.Optional(
              Type.Intersect([
                BackendDefaultsSchema,
                Type.Any({
                  description:
                    'A reference to an object that represents the defaults for backends.',
                }),
              ]),
            ),
            backends: Type.Optional(
              Type.Intersect([
                BackendsSchema,
                Type.Any({
                  description:
                    'The backends that the virtual node is expected to send outbound traffic to.',
                }),
              ]),
            ),
            listeners: Type.Optional(
              Type.Intersect([
                ListenersSchema,
                Type.Any({
                  description:
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
            logging: Type.Optional(
              Type.Intersect([
                LoggingSchema,
                Type.Any({
                  description:
                    'The inbound and outbound access logging information for the virtual node.',
                }),
              ]),
            ),
            serviceDiscovery: Type.Optional(
              Type.Intersect([
                ServiceDiscoverySchema,
                Type.Any({
                  description:
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual node.' },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the virtual node to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
        virtualNodeName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the virtual node.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualRouters',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualRouters',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            listeners: Type.Optional(
              Type.Intersect([
                VirtualRouterListenersSchema,
                Type.Any({
                  description:
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual router.' },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the virtual router to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
        virtualRouterName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name to use for the virtual router.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualServices',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })),
        nextToken: Type.Optional(Type.String()),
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
  .put(
    '/v20190125/meshes/:meshName/virtualServices',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            provider: Type.Optional(
              Type.Intersect([
                VirtualServiceProviderSchema,
                Type.Any({
                  description:
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual service.' },
        ),
        tags: Type.Optional(
          Type.Array(TagRefSchema, {
            minItems: 0,
            maxItems: 50,
            description:
              'Optional metadata that you can apply to the virtual service to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          }),
        ),
        virtualServiceName: Type.String({
          description: 'The name to use for the virtual service.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    tbValidator(
      'param',
      Type.Object({
        gatewayRouteName: Type.String({ minLength: 1, maxLength: 255 }),
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    tbValidator(
      'param',
      Type.Object({
        gatewayRouteName: Type.String({ minLength: 1, maxLength: 255 }),
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            grpcRoute: Type.Optional(
              Type.Intersect([
                GrpcGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of a gRPC gateway route.',
                }),
              ]),
            ),
            http2Route: Type.Optional(
              Type.Intersect([
                HttpGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of an HTTP/2 gateway route.',
                }),
              ]),
            ),
            httpRoute: Type.Optional(
              Type.Intersect([
                HttpGatewayRouteSchema,
                Type.Any({
                  description:
                    'An object that represents the specification of an HTTP gateway route.',
                }),
              ]),
            ),
            priority: Type.Optional(
              Type.Intersect([
                GatewayRoutePrioritySchema,
                Type.Any({ description: 'The ordering of the gateway routes spec.' }),
              ]),
            ),
          },
          {
            description:
              'An object that represents a gateway route specification. Specify one gateway route type.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName',
    tbValidator(
      'param',
      Type.Object({
        gatewayRouteName: Type.String({ minLength: 1, maxLength: 255 }),
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/meshes/:meshName',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Optional(
          Type.Object(
            {
              egressFilter: Type.Optional(
                Type.Intersect([
                  EgressFilterSchema,
                  Type.Any({ description: 'The egress filter rules for the service mesh.' }),
                ]),
              ),
              serviceDiscovery: Type.Optional(MeshServiceDiscoverySchema),
            },
            { description: 'An object that represents the specification of a service mesh.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName',
    tbValidator('param', Type.Object({ meshName: Type.String({ minLength: 1, maxLength: 255 }) })),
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
  .get(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        routeName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        routeName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            grpcRoute: Type.Optional(
              Type.Intersect([
                GrpcRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of a gRPC route.',
                }),
              ]),
            ),
            http2Route: Type.Optional(
              Type.Intersect([
                HttpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of an HTTP/2 route.',
                }),
              ]),
            ),
            httpRoute: Type.Optional(
              Type.Intersect([
                HttpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of an HTTP route.',
                }),
              ]),
            ),
            priority: Type.Optional(
              Type.Intersect([
                RoutePrioritySchema,
                Type.Any({
                  description:
                    'The priority for the route. Routes are matched based on the specified value, where 0 is the highest priority.',
                }),
              ]),
            ),
            tcpRoute: Type.Optional(
              Type.Intersect([
                TcpRouteSchema,
                Type.Any({
                  description: 'An object that represents the specification of a TCP route.',
                }),
              ]),
            ),
          },
          {
            description: 'An object that represents a route specification. Specify one route type.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        routeName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            backendDefaults: Type.Optional(
              Type.Intersect([
                VirtualGatewayBackendDefaultsSchema,
                Type.Any({
                  description:
                    'A reference to an object that represents the defaults for backends.',
                }),
              ]),
            ),
            listeners: Type.Optional(
              Type.Intersect([
                VirtualGatewayListenersSchema,
                Type.Any({
                  description:
                    'The listeners that the mesh endpoint is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
            logging: Type.Optional(VirtualGatewayLoggingSchema),
          },
          {
            description: 'An object that represents the specification of a service mesh resource.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualGatewayName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualNodeName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualNodeName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            backendDefaults: Type.Optional(
              Type.Intersect([
                BackendDefaultsSchema,
                Type.Any({
                  description:
                    'A reference to an object that represents the defaults for backends.',
                }),
              ]),
            ),
            backends: Type.Optional(
              Type.Intersect([
                BackendsSchema,
                Type.Any({
                  description:
                    'The backends that the virtual node is expected to send outbound traffic to.',
                }),
              ]),
            ),
            listeners: Type.Optional(
              Type.Intersect([
                ListenersSchema,
                Type.Any({
                  description:
                    'The listener that the virtual node is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
            logging: Type.Optional(
              Type.Intersect([
                LoggingSchema,
                Type.Any({
                  description:
                    'The inbound and outbound access logging information for the virtual node.',
                }),
              ]),
            ),
            serviceDiscovery: Type.Optional(
              Type.Intersect([
                ServiceDiscoverySchema,
                Type.Any({
                  description:
                    'The service discovery information for the virtual node. If your virtual node does not expect ingress traffic, you can omit this parameter. If you specify a <code>listener</code>, then you must specify service discovery information.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual node.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualNodeName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            listeners: Type.Optional(
              Type.Intersect([
                VirtualRouterListenersSchema,
                Type.Any({
                  description:
                    'The listeners that the virtual router is expected to receive inbound traffic from. You can specify one listener.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual router.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualRouterName: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualServiceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .put(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualServiceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. Up to 36 letters, numbers, hyphens, and underscores are allowed.',
          }),
        ),
        spec: Type.Object(
          {
            provider: Type.Optional(
              Type.Intersect([
                VirtualServiceProviderSchema,
                Type.Any({
                  description:
                    'The App Mesh object that is acting as the provider for a virtual service. You can specify a single virtual node or virtual router.',
                }),
              ]),
            ),
          },
          { description: 'An object that represents the specification of a virtual service.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20190125/meshes/:meshName/virtualServices/:virtualServiceName',
    tbValidator(
      'param',
      Type.Object({
        meshName: Type.String({ minLength: 1, maxLength: 255 }),
        virtualServiceName: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ meshOwner: Type.Optional(Type.String({ minLength: 12, maxLength: 12 })) }),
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
  .get(
    '/v20190125/tags#resourceArn',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        resourceArn: Type.String(),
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
  .put(
    '/v20190125/tag#resourceArn',
    tbValidator('query', Type.Object({ resourceArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Array(TagRefSchema, {
          minItems: 0,
          maxItems: 50,
          description:
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20190125/untag#resourceArn',
    tbValidator('query', Type.Object({ resourceArn: Type.String() })),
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
    tbValidator(
      'json',
      Type.Object({
        tagKeys: Type.Array(TagKeySchema, {
          minItems: 0,
          maxItems: 50,
          description: 'The keys of the tags to be removed.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
