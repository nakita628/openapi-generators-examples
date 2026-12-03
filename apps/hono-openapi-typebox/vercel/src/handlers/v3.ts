import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserEventSchema,
  NamedSandboxSchema,
  SandboxPublicRouteSchema,
  SessionSchema,
  SnapshotSchema,
  AuthTokenSchema,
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

export const v3Handler = new Hono()
  .get(
    '/v3/deployments/:idOrUrl/events',
    describeRoute({
      description:
        'Get the build logs of a deployment by deployment ID and build ID. It can work as an infinite stream of logs or as a JSON endpoint depending on the input parameters.',
      operationId: 'getDeploymentEvents',
      security: [{ bearerToken: [] }],
      summary: 'Get deployment events',
      tags: ['deployments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          created: Type.Optional(Type.Number()),
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Optional(
                            Type.Object({
                              entrypoint: Type.Optional(Type.String()),
                              name: Type.String(),
                              path: Type.Optional(Type.String()),
                              readyState: Type.Optional(Type.String()),
                              serviceName: Type.Optional(Type.String()),
                              step: Type.Optional(Type.String()),
                              type: Type.String(),
                            }),
                          ),
                          proxy: Type.Optional(
                            Type.Object({
                              cacheId: Type.Optional(Type.String()),
                              clientIp: Type.Optional(Type.String()),
                              host: Type.String(),
                              lambdaRegion: Type.Optional(Type.String()),
                              method: Type.String(),
                              path: Type.Optional(Type.String()),
                              pathType: Type.Optional(Type.String()),
                              pathTypeVariant: Type.Optional(Type.String()),
                              referer: Type.Optional(Type.String()),
                              region: Type.Optional(Type.String()),
                              responseByteSize: Type.Optional(Type.Number()),
                              scheme: Type.Optional(Type.String()),
                              statusCode: Type.Optional(Type.Number()),
                              timestamp: Type.Number(),
                              userAgent: Type.Optional(Type.Array(Type.String())),
                              vercelCache: Type.Optional(
                                Type.Union([
                                  Type.Literal('BYPASS'),
                                  Type.Literal('HIT'),
                                  Type.Literal('MISS'),
                                  Type.Literal('PRERENDER'),
                                  Type.Literal('REVALIDATED'),
                                  Type.Literal('STALE'),
                                ]),
                              ),
                              vercelId: Type.Optional(Type.String()),
                              wafAction: Type.Optional(
                                Type.Union([
                                  Type.Literal('bypass'),
                                  Type.Literal('challenge'),
                                  Type.Literal('deny'),
                                  Type.Literal('log'),
                                  Type.Literal('rate_limit'),
                                ]),
                              ),
                              wafRuleId: Type.Optional(Type.String()),
                            }),
                          ),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          statusCode: Type.Optional(Type.Number()),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Union([
                          Type.Literal('command'),
                          Type.Literal('delimiter'),
                          Type.Literal('deployment-state'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('exit'),
                          Type.Literal('fatal'),
                          Type.Literal('metric'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('report'),
                          Type.Literal('stderr'),
                          Type.Literal('stdout'),
                        ]),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          readyState: Type.Optional(Type.String()),
                          serviceName: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        level: Type.Optional(
                          Type.Union([Type.Literal('error'), Type.Literal('warning')]),
                        ),
                        serial: Type.String(),
                        text: Type.Optional(Type.String()),
                        type: Type.Union([
                          Type.Literal('command'),
                          Type.Literal('delimiter'),
                          Type.Literal('deployment-state'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('exit'),
                          Type.Literal('fatal'),
                          Type.Literal('metric'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('report'),
                          Type.Literal('stderr'),
                          Type.Literal('stdout'),
                        ]),
                      }),
                      Type.Union([
                        Type.Object({
                          created: Type.Number(),
                          payload: Type.Object({
                            created: Type.Optional(Type.Number()),
                            date: Type.Number(),
                            deploymentId: Type.String(),
                            id: Type.String(),
                            info: Type.Optional(
                              Type.Object({
                                entrypoint: Type.Optional(Type.String()),
                                name: Type.String(),
                                path: Type.Optional(Type.String()),
                                readyState: Type.Optional(Type.String()),
                                serviceName: Type.Optional(Type.String()),
                                step: Type.Optional(Type.String()),
                                type: Type.String(),
                              }),
                            ),
                            proxy: Type.Optional(
                              Type.Object({
                                cacheId: Type.Optional(Type.String()),
                                clientIp: Type.Optional(Type.String()),
                                host: Type.String(),
                                lambdaRegion: Type.Optional(Type.String()),
                                method: Type.String(),
                                path: Type.Optional(Type.String()),
                                pathType: Type.Optional(Type.String()),
                                pathTypeVariant: Type.Optional(Type.String()),
                                referer: Type.Optional(Type.String()),
                                region: Type.Optional(Type.String()),
                                responseByteSize: Type.Optional(Type.Number()),
                                scheme: Type.Optional(Type.String()),
                                statusCode: Type.Optional(Type.Number()),
                                timestamp: Type.Number(),
                                userAgent: Type.Optional(Type.Array(Type.String())),
                                vercelCache: Type.Optional(
                                  Type.Union([
                                    Type.Literal('BYPASS'),
                                    Type.Literal('HIT'),
                                    Type.Literal('MISS'),
                                    Type.Literal('PRERENDER'),
                                    Type.Literal('REVALIDATED'),
                                    Type.Literal('STALE'),
                                  ]),
                                ),
                                vercelId: Type.Optional(Type.String()),
                                wafAction: Type.Optional(
                                  Type.Union([
                                    Type.Literal('bypass'),
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                    Type.Literal('log'),
                                    Type.Literal('rate_limit'),
                                  ]),
                                ),
                                wafRuleId: Type.Optional(Type.String()),
                              }),
                            ),
                            requestId: Type.Optional(Type.String()),
                            serial: Type.String(),
                            statusCode: Type.Optional(Type.Number()),
                            text: Type.Optional(Type.String()),
                          }),
                          type: Type.Union([
                            Type.Literal('command'),
                            Type.Literal('delimiter'),
                            Type.Literal('deployment-state'),
                            Type.Literal('edge-function-invocation'),
                            Type.Literal('exit'),
                            Type.Literal('fatal'),
                            Type.Literal('metric'),
                            Type.Literal('middleware'),
                            Type.Literal('middleware-invocation'),
                            Type.Literal('report'),
                            Type.Literal('stderr'),
                            Type.Literal('stdout'),
                          ]),
                        }),
                        Type.Object({
                          created: Type.Number(),
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            readyState: Type.Optional(Type.String()),
                            serviceName: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                          level: Type.Optional(
                            Type.Union([Type.Literal('error'), Type.Literal('warning')]),
                          ),
                          serial: Type.String(),
                          text: Type.Optional(Type.String()),
                          type: Type.Union([
                            Type.Literal('command'),
                            Type.Literal('delimiter'),
                            Type.Literal('deployment-state'),
                            Type.Literal('edge-function-invocation'),
                            Type.Literal('exit'),
                            Type.Literal('fatal'),
                            Type.Literal('metric'),
                            Type.Literal('middleware'),
                            Type.Literal('middleware-invocation'),
                            Type.Literal('report'),
                            Type.Literal('stderr'),
                            Type.Literal('stdout'),
                          ]),
                        }),
                        Type.Object({
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          type: Type.Literal('alias-assigned'),
                          alias: Type.Array(Type.String()),
                          aliasError: Type.Union([
                            Type.Object({ code: Type.String(), message: Type.String() }),
                            Type.Null(),
                          ]),
                          aliasWarning: Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        }),
                      ]),
                    ]),
                  ),
                ),
              ),
            },
            'application/stream+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      created: Type.Number(),
                      payload: Type.Object({
                        created: Type.Optional(Type.Number()),
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Optional(
                          Type.Object({
                            entrypoint: Type.Optional(Type.String()),
                            name: Type.String(),
                            path: Type.Optional(Type.String()),
                            readyState: Type.Optional(Type.String()),
                            serviceName: Type.Optional(Type.String()),
                            step: Type.Optional(Type.String()),
                            type: Type.String(),
                          }),
                        ),
                        proxy: Type.Optional(
                          Type.Object({
                            cacheId: Type.Optional(Type.String()),
                            clientIp: Type.Optional(Type.String()),
                            host: Type.String(),
                            lambdaRegion: Type.Optional(Type.String()),
                            method: Type.String(),
                            path: Type.Optional(Type.String()),
                            pathType: Type.Optional(Type.String()),
                            pathTypeVariant: Type.Optional(Type.String()),
                            referer: Type.Optional(Type.String()),
                            region: Type.Optional(Type.String()),
                            responseByteSize: Type.Optional(Type.Number()),
                            scheme: Type.Optional(Type.String()),
                            statusCode: Type.Optional(Type.Number()),
                            timestamp: Type.Number(),
                            userAgent: Type.Optional(Type.Array(Type.String())),
                            vercelCache: Type.Optional(
                              Type.Union([
                                Type.Literal('BYPASS'),
                                Type.Literal('HIT'),
                                Type.Literal('MISS'),
                                Type.Literal('PRERENDER'),
                                Type.Literal('REVALIDATED'),
                                Type.Literal('STALE'),
                              ]),
                            ),
                            vercelId: Type.Optional(Type.String()),
                            wafAction: Type.Optional(
                              Type.Union([
                                Type.Literal('bypass'),
                                Type.Literal('challenge'),
                                Type.Literal('deny'),
                                Type.Literal('log'),
                                Type.Literal('rate_limit'),
                              ]),
                            ),
                            wafRuleId: Type.Optional(Type.String()),
                          }),
                        ),
                        requestId: Type.Optional(Type.String()),
                        serial: Type.String(),
                        statusCode: Type.Optional(Type.Number()),
                        text: Type.Optional(Type.String()),
                      }),
                      type: Type.Union([
                        Type.Literal('command'),
                        Type.Literal('delimiter'),
                        Type.Literal('deployment-state'),
                        Type.Literal('edge-function-invocation'),
                        Type.Literal('exit'),
                        Type.Literal('fatal'),
                        Type.Literal('metric'),
                        Type.Literal('middleware'),
                        Type.Literal('middleware-invocation'),
                        Type.Literal('report'),
                        Type.Literal('stderr'),
                        Type.Literal('stdout'),
                      ]),
                    }),
                    Type.Object({
                      created: Type.Number(),
                      date: Type.Number(),
                      deploymentId: Type.String(),
                      id: Type.String(),
                      info: Type.Object({
                        entrypoint: Type.Optional(Type.String()),
                        name: Type.String(),
                        path: Type.Optional(Type.String()),
                        readyState: Type.Optional(Type.String()),
                        serviceName: Type.Optional(Type.String()),
                        step: Type.Optional(Type.String()),
                        type: Type.String(),
                      }),
                      level: Type.Optional(
                        Type.Union([Type.Literal('error'), Type.Literal('warning')]),
                      ),
                      serial: Type.String(),
                      text: Type.Optional(Type.String()),
                      type: Type.Union([
                        Type.Literal('command'),
                        Type.Literal('delimiter'),
                        Type.Literal('deployment-state'),
                        Type.Literal('edge-function-invocation'),
                        Type.Literal('exit'),
                        Type.Literal('fatal'),
                        Type.Literal('metric'),
                        Type.Literal('middleware'),
                        Type.Literal('middleware-invocation'),
                        Type.Literal('report'),
                        Type.Literal('stderr'),
                        Type.Literal('stdout'),
                      ]),
                    }),
                    Type.Union([
                      Type.Object({
                        created: Type.Number(),
                        payload: Type.Object({
                          created: Type.Optional(Type.Number()),
                          date: Type.Number(),
                          deploymentId: Type.String(),
                          id: Type.String(),
                          info: Type.Optional(
                            Type.Object({
                              entrypoint: Type.Optional(Type.String()),
                              name: Type.String(),
                              path: Type.Optional(Type.String()),
                              readyState: Type.Optional(Type.String()),
                              serviceName: Type.Optional(Type.String()),
                              step: Type.Optional(Type.String()),
                              type: Type.String(),
                            }),
                          ),
                          proxy: Type.Optional(
                            Type.Object({
                              cacheId: Type.Optional(Type.String()),
                              clientIp: Type.Optional(Type.String()),
                              host: Type.String(),
                              lambdaRegion: Type.Optional(Type.String()),
                              method: Type.String(),
                              path: Type.Optional(Type.String()),
                              pathType: Type.Optional(Type.String()),
                              pathTypeVariant: Type.Optional(Type.String()),
                              referer: Type.Optional(Type.String()),
                              region: Type.Optional(Type.String()),
                              responseByteSize: Type.Optional(Type.Number()),
                              scheme: Type.Optional(Type.String()),
                              statusCode: Type.Optional(Type.Number()),
                              timestamp: Type.Number(),
                              userAgent: Type.Optional(Type.Array(Type.String())),
                              vercelCache: Type.Optional(
                                Type.Union([
                                  Type.Literal('BYPASS'),
                                  Type.Literal('HIT'),
                                  Type.Literal('MISS'),
                                  Type.Literal('PRERENDER'),
                                  Type.Literal('REVALIDATED'),
                                  Type.Literal('STALE'),
                                ]),
                              ),
                              vercelId: Type.Optional(Type.String()),
                              wafAction: Type.Optional(
                                Type.Union([
                                  Type.Literal('bypass'),
                                  Type.Literal('challenge'),
                                  Type.Literal('deny'),
                                  Type.Literal('log'),
                                  Type.Literal('rate_limit'),
                                ]),
                              ),
                              wafRuleId: Type.Optional(Type.String()),
                            }),
                          ),
                          requestId: Type.Optional(Type.String()),
                          serial: Type.String(),
                          statusCode: Type.Optional(Type.Number()),
                          text: Type.Optional(Type.String()),
                        }),
                        type: Type.Union([
                          Type.Literal('command'),
                          Type.Literal('delimiter'),
                          Type.Literal('deployment-state'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('exit'),
                          Type.Literal('fatal'),
                          Type.Literal('metric'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('report'),
                          Type.Literal('stderr'),
                          Type.Literal('stdout'),
                        ]),
                      }),
                      Type.Object({
                        created: Type.Number(),
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        id: Type.String(),
                        info: Type.Object({
                          entrypoint: Type.Optional(Type.String()),
                          name: Type.String(),
                          path: Type.Optional(Type.String()),
                          readyState: Type.Optional(Type.String()),
                          serviceName: Type.Optional(Type.String()),
                          step: Type.Optional(Type.String()),
                          type: Type.String(),
                        }),
                        level: Type.Optional(
                          Type.Union([Type.Literal('error'), Type.Literal('warning')]),
                        ),
                        serial: Type.String(),
                        text: Type.Optional(Type.String()),
                        type: Type.Union([
                          Type.Literal('command'),
                          Type.Literal('delimiter'),
                          Type.Literal('deployment-state'),
                          Type.Literal('edge-function-invocation'),
                          Type.Literal('exit'),
                          Type.Literal('fatal'),
                          Type.Literal('metric'),
                          Type.Literal('middleware'),
                          Type.Literal('middleware-invocation'),
                          Type.Literal('report'),
                          Type.Literal('stderr'),
                          Type.Literal('stdout'),
                        ]),
                      }),
                      Type.Object({
                        date: Type.Number(),
                        deploymentId: Type.String(),
                        type: Type.Literal('alias-assigned'),
                        alias: Type.Array(Type.String()),
                        aliasError: Type.Union([
                          Type.Object({ code: Type.String(), message: Type.String() }),
                          Type.Null(),
                        ]),
                        aliasWarning: Type.Union([
                          Type.Object({
                            action: Type.Optional(Type.String()),
                            code: Type.String(),
                            link: Type.Optional(Type.String()),
                            message: Type.String(),
                          }),
                          Type.Null(),
                        ]),
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrUrl: Type.String({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('backward'), Type.Literal('forward')], {
              description: 'Order of the returned events based on the timestamp.',
              examples: ['backward'],
              default: 'forward',
            }),
          ),
          follow: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], {
              description: 'When enabled, this endpoint will return live events as they happen.',
              examples: [1],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({ description: 'Deployment build ID.', examples: ['bld_cotnkcr76'] }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          statusCode: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.String(),
              ],
              { description: 'HTTP status code range to filter events by.', examples: ['5xx'] },
            ),
          ),
          delimiter: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] }),
          ),
          builds: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] })),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v3/domains/:domain',
    describeRoute({
      description:
        'Update or move apex domain. Note: This endpoint is no longer used for updating auto-renew or nameservers. For this, please use the endpoints [Update auto-renew for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-auto-renew-for-a-domain) and [Update nameservers for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-nameservers-for-a-domain).',
      operationId: 'patchDomain',
      security: [{ bearerToken: [] }],
      summary: 'Update or move apex domain',
      tags: ['domains'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ moved: Type.Union([Type.Literal(false), Type.Literal(true)]) }),
                    Type.Object({
                      moved: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      token: Type.String(),
                    }),
                    Type.Object({
                      customNameservers: Type.Optional(Type.Array(Type.String())),
                      echMode: Type.Union([
                        Type.Literal('auto'),
                        Type.Literal('disabled'),
                        Type.Literal('enabled'),
                      ]),
                      renew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                      zone: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              op: Type.Optional(Type.String({ examples: ['update'] })),
              renew: Type.Optional(
                Type.Boolean({
                  description:
                    'This field is deprecated. Please use PATCH /v1/registrar/domains/{domainName}/auto-renew instead.',
                  deprecated: true,
                }),
              ),
              customNameservers: Type.Optional(
                Type.Array(Type.String(), {
                  minItems: 0,
                  maxItems: 4,
                  uniqueItems: true,
                  description:
                    'This field is deprecated. Please use PATCH /v1/registrar/domains/{domainName}/nameservers instead.',
                  deprecated: true,
                }),
              ),
              zone: Type.Optional(
                Type.Boolean({
                  description:
                    "Specifies whether this is a DNS zone that intends to use Vercel's nameservers.",
                }),
              ),
              echMode: Type.Optional(
                Type.Union([Type.Literal('auto'), Type.Literal('disabled')], {
                  description:
                    "Encrypted Client Hello enrollment. 'auto' leaves it to Vercel, 'disabled' never enrolls and opts out of automatic enrollment.",
                }),
              ),
            },
            { additionalProperties: false, description: 'update' },
          ),
          Type.Object(
            {
              op: Type.Optional(Type.String({ examples: ['move-out'] })),
              destination: Type.Optional(
                Type.String({ description: 'User or team to move domain to' }),
              ),
            },
            { additionalProperties: false, description: 'move-out' },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events',
    describeRoute({
      description:
        'Retrieves a list of "events" generated by the User on Vercel. Events are generated when the User performs a particular action, such as logging in, creating a deployment, and joining a Team (just to name a few). When the `teamId` parameter is supplied, then the events that are returned will be in relation to the Team that was specified.',
      operationId: 'listUserEvents',
      security: [{ bearerToken: [] }],
      summary: 'List User Events',
      tags: ['user'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      events: Type.Array(UserEventSchema, {
                        description: 'Array of events generated by the User.',
                      }),
                    },
                    { description: 'Successful response.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Type.String({
              description: 'Timestamp to only include items created since then.',
              examples: ['2019-12-08T10:00:38.976Z'],
            }),
          ),
          until: Type.Optional(
            Type.String({
              description: 'Timestamp to only include items created until then.',
              examples: ['2019-12-09T23:00:38.976Z'],
            }),
          ),
          types: Type.Optional(
            Type.String({
              description: 'Comma-delimited list of event "types" to filter the results by.',
              examples: ['login,team-member-join,domain-buy'],
            }),
          ),
          userId: Type.Optional(
            Type.String({
              description:
                'Deprecated. Use `principalId` instead. If `principalId` and `userId` both exist, `principalId` will be used.',
              examples: ['aeIInYVk59zbFF2SxfyxxmuO'],
            }),
          ),
          principalId: Type.Optional(
            Type.String({
              description:
                'When retrieving events for a Team, the `principalId` parameter may be specified to filter events generated by a specific principal.',
              examples: ['aeIInYVk59zbFF2SxfyxxmuO'],
            }),
          ),
          projectIds: Type.Optional(
            Type.String({
              description: 'Comma-delimited list of project IDs to filter the results by.',
              examples: ['aeIInYVk59zbFF2SxfyxxmuO'],
            }),
          ),
          entityId: Type.Optional(
            Type.String({
              description:
                'Filters events to those associated with a specific entity (matched against `payload.id`). For example, a connector ID.',
              examples: ['scl_123'],
            }),
          ),
          withPayload: Type.Optional(
            Type.String({
              description:
                'When set to `true`, the response will include the `payload` field for each event.',
              examples: ['true'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sandboxes',
    describeRoute({
      description:
        'Creates a named sandbox environment. Named sandboxes have a unique name within a project and support automatic snapshotting on shutdown. Unlike v2, this version has no `runtime` parameter: when no `image` is provided (and the sandbox is not restored from a snapshot), the sandbox is created from the default universal image.',
      operationId: 'createSandboxesV3',
      security: [{ bearerToken: [] }],
      summary: 'Create a named sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    routes: Type.Array(SandboxPublicRouteSchema),
                    sandbox: NamedSandboxSchema,
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: 'The concurrency limit has been exceeded.' },
        '500': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networkPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mode: Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('custom'),
                        Type.Literal('default-allow'),
                        Type.Literal('default-deny'),
                      ],
                      {
                        description:
                          'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                        examples: ['custom'],
                      },
                    ),
                    allowedDomains: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                        }),
                        {
                          description:
                            'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                          examples: [['api.github.com', '*.npmjs.org']],
                        },
                      ),
                    ),
                    allowedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                          examples: [['35.192.0.0/12', '104.16.0.0/12']],
                        },
                      ),
                    ),
                    deniedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'An IP address range in CIDR notation to block.',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                          examples: [['35.192.0.0/12']],
                        },
                      ),
                    ),
                    injectionRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String({
                              description:
                                'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                            }),
                            headers: Type.Record(Type.String(), Type.String(), {
                              description:
                                'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                            }),
                            match: Type.Optional(
                              Type.Object(
                                {
                                  path: Type.Optional(
                                    Type.Object(
                                      {
                                        exact: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match values that start with the given prefix.',
                                          }),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description:
                                          'Match on the request path. Comparison is case-sensitive.',
                                      },
                                    ),
                                  ),
                                  method: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'HTTP methods to match. Any single match succeeds (OR semantics).',
                                    }),
                                  ),
                                  queryString: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          description:
                            'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
                  },
                ),
                Type.Object(
                  {
                    allow: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String()),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              {
                                match: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Object(
                                          {
                                            exact: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                              }),
                                            ),
                                            startsWith: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match values that start with the given prefix.',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description:
                                              'Match on the request path. Comparison is case-sensitive.',
                                          },
                                        ),
                                      ),
                                      method: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                                        }),
                                      ),
                                      queryString: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                      headers: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                    },
                                  ),
                                ),
                                transform: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                ),
                                forwardURL: Type.Optional(
                                  Type.String({
                                    description:
                                      'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                                  }),
                                ),
                                response: Type.Optional(
                                  Type.Object(
                                    {
                                      statusCode: Type.Integer({
                                        minimum: 200,
                                        maximum: 599,
                                        description: 'HTTP status code returned to the sandbox.',
                                      }),
                                      headers: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                        }),
                                      ),
                                      body: Type.Optional(
                                        Type.String({
                                          description:
                                            'UTF-8 response body. Requires `contentType`.',
                                        }),
                                      ),
                                      contentType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Value of the `Content-Type` response header. Required when `body` is set.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                                    },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          {
                            description:
                              'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                          },
                        ),
                      ]),
                    ),
                    subnets: Type.Optional(
                      Type.Object(
                        {
                          allow: Type.Optional(Type.Array(Type.String())),
                          deny: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ),
            architecture: Type.Optional(
              Type.Union([Type.Literal('amd64'), Type.Literal('arm64')], { examples: ['arm64'] }),
            ),
            resources: Type.Optional(
              Type.Object(
                {
                  vcpus: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      description:
                        'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                      examples: [2],
                      default: 2,
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Integer({
                      minimum: 2048,
                      description:
                        'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
                      examples: [4096],
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Resources to define the VM' },
              ),
            ),
            source: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a Git repository.' }),
                      url: Type.String({
                        format: 'uri',
                        description: 'The URL of the Git repository to clone.',
                        examples: ['https://github.com/vercel/next.js.git'],
                      }),
                      username: Type.Optional(
                        Type.String({
                          description:
                            'Username for Git authentication. Required together with password for private repositories.',
                        }),
                      ),
                      password: Type.Optional(
                        Type.String({
                          description:
                            'Password or personal access token for Git authentication. Required together with username for private repositories.',
                        }),
                      ),
                      depth: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          description:
                            'Create a shallow clone with history truncated to the specified number of commits. Useful for faster cloning of large repositories.',
                          examples: [1],
                        }),
                      ),
                      revision: Type.Optional(
                        Type.String({
                          description:
                            'The specific commit SHA, branch name, or tag to checkout after cloning.',
                          examples: ['main'],
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Clone a Git repository into the sandbox.',
                    },
                  ),
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a tarball.' }),
                      url: Type.String({
                        format: 'uri',
                        description: 'URL of a gzipped tarball (.tar.gz) to download and extract.',
                        examples: ['https://example.com/project.tar.gz'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Download and extract a gzipped tarball into the sandbox.',
                    },
                  ),
                  Type.Object(
                    {
                      type: Type.Any({ description: 'Indicates the source is a snapshot.' }),
                      snapshotId: Type.String({
                        description: 'The unique identifier of the snapshot to restore.',
                        examples: ['snap_abc123'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Restore the sandbox filesystem from an existing snapshot.',
                    },
                  ),
                ],
                {
                  description:
                    'The source from which to initialize the sandbox filesystem. Can be a Git repository, a tarball URL, or an existing snapshot.',
                },
              ),
            ),
            projectId: Type.Optional(
              Type.String({
                description:
                  'The target project slug or ID in which the sandbox will be assigned to.',
                examples: ['prj_abc123'],
              }),
            ),
            ports: Type.Optional(
              Type.Array(
                Type.Integer({
                  minimum: 1024,
                  maximum: 65535,
                  description:
                    'A port number to expose from the sandbox. Must be between 1024 and 65535.',
                }),
                {
                  maxItems: 15,
                  uniqueItems: true,
                  description:
                    'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
                  examples: [[3000, 4000]],
                },
              ),
            ),
            image: Type.Optional(
              Type.String({ maxLength: 255, description: 'Image to use for the sandbox.' }),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 1000,
                description:
                  'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
                examples: [300000],
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
                examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
                default: {},
              }),
            ),
            mounts: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    drive: Type.String({
                      pattern: '^[a-zA-Z0-9_-]+$',
                      maxLength: 64,
                      description: 'Name of the drive to mount. The drive must already exist.',
                    }),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('snapshot'), Type.Literal('read-write')], {
                        description:
                          'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxProperties: 4,
                  description: 'List of drives to mount to the sandbox at the provided path.',
                },
              ),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'The Vercel region in which to create the sandbox.',
                  examples: ['iad1'],
                },
              ),
            ),
            failoverRegions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ]),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  description:
                    'The regions the sandbox falls back to when it cannot be created in `region`.',
                  examples: [['sfo1', 'cle1']],
                },
              ),
            ),
            networkId: Type.Optional(
              Type.String({
                maxLength: 255,
                description:
                  'The Connect network id for the target Secure Compute private network.',
              }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 128,
                description:
                  'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
                examples: ['my-sandbox'],
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.',
                default: true,
              }),
            ),
            snapshotExpiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
                examples: [604800000],
              }),
            ),
            expiryNotificationLeadTime: Type.Optional(
              Type.Integer({
                minimum: 60000,
                maximum: 3600000,
                description:
                  'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
                examples: [300000],
              }),
            ),
            keepLastSnapshots: Type.Optional(
              Type.Object(
                {
                  count: Type.Integer({
                    minimum: 1,
                    maximum: 10,
                    description: 'Number of most recent snapshots to keep.',
                  }),
                  expiration: Type.Optional(
                    Type.Union([Type.Any(), Type.Integer()], {
                      description:
                        'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                    }),
                  ),
                  deleteEvicted: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to immediately delete evicted snapshots. Defaults to true.',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Protect the N most recent snapshots with different expiration/deletion behavior.',
                },
              ),
            ),
            tags: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
                maxProperties: 5,
                description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
                examples: [{ env: 'staging', team: 'platform' }],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sandboxes/sessions/:sessionId/snapshot',
    describeRoute({
      description:
        "Creates a point-in-time snapshot of a running session's filesystem. Snapshots can be used to quickly restore a session to a previous state or to create new sessions with pre-configured environments. The session must be running and able to accept commands for a snapshot to be created. The session will be terminated after the snapshot is created. Unlike v2, snapshots expire after 7 days when neither the request nor the sandbox configuration specifies an expiration.",
      operationId: 'createSandboxesSessionsBySessionIdSnapshotV3',
      security: [{ bearerToken: [] }],
      summary: 'Create a snapshot',
      tags: ['sandboxes'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ session: SessionSchema, snapshot: SnapshotSchema }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
        '504': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.String({
            description: 'The unique identifier of the session to snapshot.',
            examples: ['sbx_abc123'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            expiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'The number of milliseconds after which the snapshot will expire and be deleted. Defaults to 7 days when neither this field nor the sandbox configuration specifies an expiration. Use 0 for no expiration.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sandboxes/:name/fork',
    describeRoute({
      description:
        "Forks a named sandbox, creating a new named sandbox from the source's configuration. Resources, timeout, ports, tags, network policy, mounts, Connect network, image, persistence, snapshot settings and — unlike the SDK-side fork — environment variables are copied from the source automatically (`interactive` is not). When the source has a snapshot the fork starts from it; otherwise it starts from the source's runtime/image. Any field provided in the request body overrides the value copied from the source. Forking requires Sandbox Read and Create in the project. The caller must be allowed by any stored source principals policy, which the fork inherits. Private image overrides require registry read access unless the repository is shared with the team. Connect networks must be actively linked to the project. Unlike v2, when neither the body nor the source provides a value, snapshots expire after 7 days by default and persistent sandboxes keep only their most recent snapshot (`keepLastSnapshots: null` disables the limit).",
      operationId: 'createSandboxesByNameForkV3',
      security: [{ bearerToken: [] }],
      summary: 'Fork a named sandbox',
      tags: ['sandboxes'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    routes: Type.Array(SandboxPublicRouteSchema),
                    sandbox: NamedSandboxSchema,
                    session: SessionSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
        '429': { description: 'The concurrency limit has been exceeded.' },
        '500': { description: '' },
        '502': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description: 'Name of the source sandbox to fork.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                'The ID of the project the source sandbox belongs to. Required unless authenticating with an OIDC token.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            networkPolicy: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    mode: Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('custom'),
                        Type.Literal('default-allow'),
                        Type.Literal('default-deny'),
                      ],
                      {
                        description:
                          'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                        examples: ['custom'],
                      },
                    ),
                    allowedDomains: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                        }),
                        {
                          description:
                            'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                          examples: [['api.github.com', '*.npmjs.org']],
                        },
                      ),
                    ),
                    allowedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description:
                            'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                          examples: [['35.192.0.0/12', '104.16.0.0/12']],
                        },
                      ),
                    ),
                    deniedCIDRs: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'An IP address range in CIDR notation to block.',
                        }),
                        {
                          description:
                            'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                          examples: [['35.192.0.0/12']],
                        },
                      ),
                    ),
                    injectionRules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            domain: Type.String({
                              description:
                                'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                            }),
                            headers: Type.Record(Type.String(), Type.String(), {
                              description:
                                'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                            }),
                            match: Type.Optional(
                              Type.Object(
                                {
                                  path: Type.Optional(
                                    Type.Object(
                                      {
                                        exact: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                          }),
                                        ),
                                        startsWith: Type.Optional(
                                          Type.String({
                                            description:
                                              'Match values that start with the given prefix.',
                                          }),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description:
                                          'Match on the request path. Comparison is case-sensitive.',
                                      },
                                    ),
                                  ),
                                  method: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'HTTP methods to match. Any single match succeeds (OR semantics).',
                                    }),
                                  ),
                                  queryString: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          key: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description:
                                                  'Matcher for the entry key (header name or query key).',
                                              },
                                            ),
                                          ),
                                          value: Type.Optional(
                                            Type.Object(
                                              {
                                                exact: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                  }),
                                                ),
                                                startsWith: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Match values that start with the given prefix.',
                                                  }),
                                                ),
                                              },
                                              {
                                                additionalProperties: false,
                                                description: 'Matcher for the entry value.',
                                              },
                                            ),
                                          ),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      {
                                        description:
                                          'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  additionalProperties: false,
                                  description:
                                    'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          description:
                            'HTTP header injection rules for outgoing requests matching specific domains. Traffic to matching domains will be intercepted instead of proxied through encrypted connections.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Network access policy for the sandbox.\\n    Controls which external hosts the sandbox can communicate with.\\n    Use \\"allow-all\\" mode to allow all traffic, \\"deny-all\\" to block all traffic or \\"custom\\" to provide specific rules.',
                  },
                ),
                Type.Object(
                  {
                    allow: Type.Optional(
                      Type.Union([
                        Type.Array(Type.String()),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              {
                                match: Type.Optional(
                                  Type.Object(
                                    {
                                      path: Type.Optional(
                                        Type.Object(
                                          {
                                            exact: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                              }),
                                            ),
                                            startsWith: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Match values that start with the given prefix.',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description:
                                              'Match on the request path. Comparison is case-sensitive.',
                                          },
                                        ),
                                      ),
                                      method: Type.Optional(
                                        Type.Array(Type.String(), {
                                          description:
                                            'HTTP methods to match. Any single match succeeds (OR semantics).',
                                        }),
                                      ),
                                      queryString: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Query-string entry matchers. Multiple entries are ANDed. Query parameter names and values are both compared case-sensitively (RFC 3986). When a request has multiple values for the same key, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                      headers: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              key: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description:
                                                      'Matcher for the entry key (header name or query key).',
                                                  },
                                                ),
                                              ),
                                              value: Type.Optional(
                                                Type.Object(
                                                  {
                                                    exact: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                      }),
                                                    ),
                                                    startsWith: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Match values that start with the given prefix.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Matcher for the entry value.',
                                                  },
                                                ),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          {
                                            description:
                                              'Header matchers. Multiple entries are ANDed. Header names are compared case-insensitively (RFC 9110); header values are compared case-sensitively. When a request has multiple values for the same header, any matching value satisfies the matcher.',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Optional L7 match. When provided, the injection rule only applies to requests that satisfy every specified dimension. When multiple injection rules target the same domain they are evaluated in order and the first match wins; a rule without `match` matches any request and shadows later rules for the same domain.',
                                    },
                                  ),
                                ),
                                transform: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                ),
                                forwardURL: Type.Optional(
                                  Type.String({
                                    description:
                                      'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                                  }),
                                ),
                                response: Type.Optional(
                                  Type.Object(
                                    {
                                      statusCode: Type.Integer({
                                        minimum: 200,
                                        maximum: 599,
                                        description: 'HTTP status code returned to the sandbox.',
                                      }),
                                      headers: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                        }),
                                      ),
                                      body: Type.Optional(
                                        Type.String({
                                          description:
                                            'UTF-8 response body. Requires `contentType`.',
                                        }),
                                      ),
                                      contentType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Value of the `Content-Type` response header. Required when `body` is set.',
                                        }),
                                      ),
                                    },
                                    {
                                      additionalProperties: false,
                                      description:
                                        'Answer matching requests from the proxy with this response instead of forwarding them to the origin. Combine with a `match` on an earlier rule to allow one sub-path and reject the rest of a domain.',
                                    },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          {
                            description:
                              'A rule applied to requests matching a domain in the network policy. Only one of `transform`, `forwardURL`, or `response` can be specified per rule.',
                          },
                        ),
                      ]),
                    ),
                    subnets: Type.Optional(
                      Type.Object(
                        {
                          allow: Type.Optional(Type.Array(Type.String())),
                          deny: Type.Optional(Type.Array(Type.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ]),
            ),
            resources: Type.Optional(
              Type.Object(
                {
                  vcpus: Type.Optional(
                    Type.Integer({
                      minimum: 1,
                      description:
                        'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                      examples: [2],
                      default: 2,
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Integer({
                      minimum: 2048,
                      description:
                        'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
                      examples: [4096],
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Resources to define the VM' },
              ),
            ),
            ports: Type.Optional(
              Type.Array(
                Type.Integer({
                  minimum: 1024,
                  maximum: 65535,
                  description:
                    'A port number to expose from the sandbox. Must be between 1024 and 65535.',
                }),
                {
                  maxItems: 15,
                  uniqueItems: true,
                  description:
                    'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
                  examples: [[3000, 4000]],
                },
              ),
            ),
            image: Type.Optional(
              Type.String({ maxLength: 255, description: 'Image to use for the sandbox.' }),
            ),
            timeout: Type.Optional(
              Type.Integer({
                minimum: 1000,
                description:
                  'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
                examples: [300000],
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
                examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
                default: {},
              }),
            ),
            mounts: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    drive: Type.String({
                      pattern: '^[a-zA-Z0-9_-]+$',
                      maxLength: 64,
                      description: 'Name of the drive to mount. The drive must already exist.',
                    }),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('snapshot'), Type.Literal('read-write')], {
                        description:
                          'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  maxProperties: 4,
                  description: 'List of drives to mount to the sandbox at the provided path.',
                },
              ),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ],
                {
                  description: 'The Vercel region in which to create the sandbox.',
                  examples: ['iad1'],
                },
              ),
            ),
            failoverRegions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('iad1'),
                  Type.Literal('sfo1'),
                  Type.Literal('cle1'),
                  Type.Literal('cdg1'),
                  Type.Literal('fra1'),
                  Type.Literal('arn1'),
                  Type.Literal('sin1'),
                  Type.Literal('pdx1'),
                  Type.Literal('lhr1'),
                  Type.Literal('icn1'),
                  Type.Literal('bom1'),
                  Type.Literal('cpt1'),
                  Type.Literal('dub1'),
                  Type.Literal('gru1'),
                  Type.Literal('hkg1'),
                  Type.Literal('syd1'),
                  Type.Literal('yul1'),
                  Type.Literal('hnd1'),
                  Type.Literal('kix1'),
                ]),
                {
                  maxItems: 19,
                  uniqueItems: true,
                  description:
                    'The regions the sandbox falls back to when it cannot be created in `region`.',
                  examples: [['sfo1', 'cle1']],
                },
              ),
            ),
            networkId: Type.Optional(
              Type.String({
                maxLength: 255,
                description:
                  'The Connect network id for the target Secure Compute private network.',
              }),
            ),
            name: Type.Optional(
              Type.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 128,
                description:
                  'Name for the forked sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores). A random name is generated when omitted.',
                examples: ['my-sandbox-fork'],
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to the source sandbox setting.',
              }),
            ),
            snapshotExpiration: Type.Optional(
              Type.Union([Type.Any(), Type.Integer()], {
                description:
                  'Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
                examples: [604800000],
              }),
            ),
            expiryNotificationLeadTime: Type.Optional(
              Type.Integer({
                minimum: 60000,
                maximum: 3600000,
                description:
                  'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. Defaults to the source sandbox setting.',
                examples: [300000],
              }),
            ),
            keepLastSnapshots: Type.Optional(
              Type.Union(
                [
                  Type.String(),
                  Type.Object(
                    {
                      count: Type.Integer({
                        minimum: 1,
                        maximum: 10,
                        description: 'Number of most recent snapshots to keep.',
                      }),
                      expiration: Type.Optional(
                        Type.Union([Type.Any(), Type.Integer()], {
                          description:
                            'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                        }),
                      ),
                      deleteEvicted: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether to immediately delete evicted snapshots. Defaults to true.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ],
                {
                  description:
                    'Protect the N most recent snapshots with different expiration/deletion behavior. Persistent sandboxes default to keeping only the last snapshot (evicted snapshots are deleted). Set to null to disable the limit.',
                },
              ),
            ),
            tags: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
                maxProperties: 5,
                description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
                examples: [{ env: 'staging', team: 'platform' }],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/teams/:teamId/members',
    describeRoute({
      description: 'Get a paginated list of team members for the provided team.',
      operationId: 'getTeamMembers',
      security: [{ bearerToken: [] }],
      summary: 'List team members',
      tags: ['teams'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    emailInviteCodes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          accessGroups: Type.Optional(Type.Array(Type.String())),
                          createdAt: Type.Optional(Type.Number()),
                          email: Type.Optional(Type.String()),
                          entitlements: Type.Optional(Type.Array(Type.String())),
                          expired: Type.Optional(Type.Literal(true)),
                          id: Type.String(),
                          isDSyncUser: Type.Union([Type.Literal(false), Type.Literal(true)]),
                          projects: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Union([
                                Type.Literal('ADMIN'),
                                Type.Literal('PROJECT_DEVELOPER'),
                                Type.Literal('PROJECT_GUEST'),
                                Type.Literal('PROJECT_VIEWER'),
                              ]),
                            ),
                          ),
                          role: Type.Optional(
                            Type.Union([
                              Type.Literal('BILLING'),
                              Type.Literal('CONTRIBUTOR'),
                              Type.Literal('DEVELOPER'),
                              Type.Literal('MEMBER'),
                              Type.Literal('OWNER'),
                              Type.Literal('SECURITY'),
                              Type.Literal('VIEWER'),
                              Type.Literal('VIEWER_FOR_PLUS'),
                            ]),
                          ),
                          teamPermissions: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Literal('AiGatewayBudgetManager'),
                                Type.Literal('AiGatewayCredits'),
                                Type.Literal('AiGatewaySettings'),
                                Type.Literal('AiGatewayTranscriptsManager'),
                                Type.Literal('AiGatewayTranscriptsViewer'),
                                Type.Literal('AiGatewayUser'),
                                Type.Literal('ConnectorManager'),
                                Type.Literal('CreateProject'),
                                Type.Literal('EnvVariableManager'),
                                Type.Literal('EnvironmentManager'),
                                Type.Literal('FullProductionDeployment'),
                                Type.Literal('IntegrationManager'),
                                Type.Literal('OrgAdmin'),
                                Type.Literal('OrgViewer'),
                                Type.Literal('UsageViewer'),
                                Type.Literal('V0Builder'),
                                Type.Literal('V0Chatter'),
                                Type.Literal('V0Viewer'),
                                Type.Literal('WorkflowDecryptor'),
                              ]),
                            ),
                          ),
                          teamRoles: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Literal('BILLING'),
                                Type.Literal('CONTRIBUTOR'),
                                Type.Literal('DEVELOPER'),
                                Type.Literal('MEMBER'),
                                Type.Literal('OWNER'),
                                Type.Literal('SECURITY'),
                                Type.Literal('VIEWER'),
                                Type.Literal('VIEWER_FOR_PLUS'),
                              ]),
                            ),
                          ),
                        }),
                      ),
                    ),
                    members: Type.Array(
                      Type.Object({
                        accessRequestedAt: Type.Optional(
                          Type.Number({
                            description:
                              'Timestamp in milliseconds for when this team member was accepted by an owner.',
                            examples: [1588820733602],
                          }),
                        ),
                        avatar: Type.Optional(
                          Type.String({
                            description: 'ID of the file for the Avatar of this member.',
                            examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'],
                          }),
                        ),
                        bitbucket: Type.Optional(
                          Type.Object(
                            { login: Type.Optional(Type.String()) },
                            {
                              description: 'Information about the Bitbucket account of this user.',
                            },
                          ),
                        ),
                        confirmed: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Boolean that indicates if this member was confirmed by an owner.',
                          examples: [true],
                        }),
                        createdAt: Type.Number({
                          description: 'Timestamp in milliseconds when this member was added.',
                          examples: [1588720733602],
                        }),
                        email: Type.String({
                          description: 'The email of this member.',
                          examples: ['jane.doe@example.com'],
                        }),
                        github: Type.Optional(
                          Type.Object(
                            { login: Type.Optional(Type.String()) },
                            { description: 'Information about the GitHub account for this user.' },
                          ),
                        ),
                        gitlab: Type.Optional(
                          Type.Object(
                            { login: Type.Optional(Type.String()) },
                            { description: 'Information about the GitLab account of this user.' },
                          ),
                        ),
                        isEnterpriseManaged: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description: 'Indicates whether the user is managed by an enterprise.',
                          }),
                        ),
                        joinedFrom: Type.Optional(
                          Type.Object(
                            {
                              commitId: Type.Optional(Type.String()),
                              dsyncConnectedAt: Type.Optional(Type.Number()),
                              dsyncUserId: Type.Optional(Type.String()),
                              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                              gitUserLogin: Type.Optional(Type.String()),
                              idpUserId: Type.Optional(Type.String()),
                              origin: Type.Union([
                                Type.Literal('account-update'),
                                Type.Literal('bitbucket'),
                                Type.Literal('dsync'),
                                Type.Literal('feedback'),
                                Type.Literal('github'),
                                Type.Literal('gitlab'),
                                Type.Literal('import'),
                                Type.Literal('link'),
                                Type.Literal('mail'),
                                Type.Literal('nsnb-auto-approve'),
                                Type.Literal('nsnb-hobby-upgrade'),
                                Type.Literal('nsnb-invite'),
                                Type.Literal('nsnb-redeploy'),
                                Type.Literal('nsnb-redeploy-attribution-card'),
                                Type.Literal('nsnb-request-access'),
                                Type.Literal('nsnb-viewer-upgrade'),
                                Type.Literal('org-admin-sync'),
                                Type.Literal('organization-teams'),
                                Type.Literal('saml'),
                                Type.Literal('teams'),
                              ]),
                              repoId: Type.Optional(Type.String()),
                              repoPath: Type.Optional(Type.String()),
                              ssoConnectedAt: Type.Optional(Type.Number()),
                              ssoIdFingerprint: Type.Optional(
                                Type.String({
                                  description:
                                    'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                                }),
                              ),
                              ssoUserId: Type.Optional(Type.String()),
                            },
                            {
                              description:
                                'Map with information about the members origin if they joined by requesting access.',
                            },
                          ),
                        ),
                        membershipSource: Type.Union(
                          [
                            Type.Literal('direct'),
                            Type.Literal('organization-directory'),
                            Type.Literal('team-directory'),
                          ],
                          {
                            description:
                              "The source controlling this member's team access and roles. Individual permissions may have a different source. This does not replace authorization checks.",
                          },
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'The name of this user.',
                            examples: ['Jane Doe'],
                          }),
                        ),
                        projects: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                id: Type.String(),
                                name: Type.String(),
                                role: Type.Optional(
                                  Type.Union([
                                    Type.Literal('ADMIN'),
                                    Type.Literal('PROJECT_DEVELOPER'),
                                    Type.Literal('PROJECT_GUEST'),
                                    Type.Literal('PROJECT_VIEWER'),
                                  ]),
                                ),
                              },
                              { description: 'Array of project memberships' },
                            ),
                            { description: 'Array of project memberships' },
                          ),
                        ),
                        role: Type.Union(
                          [
                            Type.Literal('BILLING'),
                            Type.Literal('CONTRIBUTOR'),
                            Type.Literal('DEVELOPER'),
                            Type.Literal('MEMBER'),
                            Type.Literal('OWNER'),
                            Type.Literal('SECURITY'),
                            Type.Literal('VIEWER'),
                            Type.Literal('VIEWER_FOR_PLUS'),
                          ],
                          { description: 'Role of this user in the team.', examples: ['OWNER'] },
                        ),
                        uid: Type.String({
                          description: 'The ID of this user.',
                          examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
                        }),
                        username: Type.String({
                          description: 'The unique username of this user.',
                          examples: ['jane-doe'],
                        }),
                      }),
                    ),
                    pagination: Type.Object({
                      count: Type.Number({
                        description: 'Amount of items in the current page.',
                        examples: [20],
                      }),
                      hasNext: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      next: Type.Union([
                        Type.Number({
                          description: 'Timestamp that must be used to request the next page.',
                          examples: [1540095775951],
                        }),
                        Type.Null(),
                      ]),
                      prev: Type.Union([
                        Type.Number({
                          description: 'Timestamp that must be used to request the previous page.',
                          examples: [1540095775951],
                        }),
                        Type.Null(),
                      ]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(
            Type.String({ description: 'Search team members by their name, username, and email.' }),
          ),
          role: Type.Optional(
            Type.Union(
              [
                Type.Literal('OWNER'),
                Type.Literal('MEMBER'),
                Type.Literal('DEVELOPER'),
                Type.Literal('SECURITY'),
                Type.Literal('BILLING'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
                Type.Literal('CONTRIBUTOR'),
              ],
              {
                description: 'Only return members with the specified team role.',
                examples: ['OWNER'],
              },
            ),
          ),
          excludeProject: Type.Optional(
            Type.String({ description: 'Exclude members who belong to the specified project.' }),
          ),
          eligibleMembersForProjectId: Type.Optional(
            Type.String({
              description:
                'Include team members who are eligible to be members of the specified project.',
            }),
          ),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/user/tokens',
    describeRoute({
      description:
        'Creates and returns a new authentication token for the currently authenticated User. The `bearerToken` property is only provided once, in the response body, so be sure to save it on the client for use with API requests.',
      operationId: 'createAuthToken',
      security: [{ bearerToken: [] }],
      summary: 'Create an Auth Token',
      tags: ['authentication'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      bearerToken: Type.String({
                        description:
                          "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
                        examples: ['uRKJSTt0L4RaSkiMj41QTkxM'],
                      }),
                      token: AuthTokenSchema,
                    },
                    { description: 'Successful response.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String(),
            expiresAt: Type.Optional(Type.Number()),
            projectId: Type.Optional(
              Type.String({ description: 'The ID of the project to scope this token to' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/user/tokens/:tokenId',
    describeRoute({
      description:
        'Invalidate an authentication token, such that it will no longer be valid for future HTTP requests.',
      operationId: 'deleteAuthToken',
      security: [{ bearerToken: [] }],
      summary: 'Delete an authentication token',
      tags: ['authentication'],
      responses: {
        '200': {
          description: 'Authentication token successfully deleted.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      tokenId: Type.String({
                        description: 'The unique identifier of the token that was deleted.',
                        examples: [
                          '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
                        ],
                      }),
                    },
                    { description: 'Authentication token successfully deleted.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Token not found with the requested `tokenId`.' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tokenId: Type.String({
            description:
              'The identifier of the token to invalidate. The special value "current" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.Optional(
            Type.Literal('logout', {
              description:
                'Identifies an explicit logout for the deletion event. Only applies when tokenId is current.',
            }),
          ),
          logoutSource: Type.Optional(
            Type.Union([Type.Literal('v0'), Type.Literal('vercel')], {
              description:
                'The product the caller is logging out of. Only applies when reason is logout and tokenId is current.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
