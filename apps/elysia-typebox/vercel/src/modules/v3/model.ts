import { t, type UnwrapSchema } from 'elysia'
import {
  AuthTokenSchema,
  NamedSandboxSchema,
  SandboxPublicRouteSchema,
  SessionSchema,
  SnapshotSchema,
  UserEventSchema,
} from '../../components/schemas'

export const V3Model = {
  getDeploymentEventsParams: t.Object({
    idOrUrl: t.String({
      example: 'dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd',
      description: 'The unique identifier or hostname of the deployment.',
    }),
  }),
  getDeploymentEventsQuery: t.Object({
    direction: t.Optional(
      t.UnionEnum(['backward', 'forward'], {
        example: 'backward',
        description: 'Order of the returned events based on the timestamp.',
        default: 'forward',
      }),
    ),
    follow: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], {
              example: 1,
              description: 'When enabled, this endpoint will return live events as they happen.',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t.Number({
        example: 100,
        description:
          'Maximum number of events to return. Provide `-1` to return all available logs.',
      }),
    ),
    name: t.Optional(t.String({ example: 'bld_cotnkcr76', description: 'Deployment build ID.' })),
    since: t.Optional(
      t.Number({
        example: 1540095775941,
        description: 'Timestamp for when build logs should be pulled from.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540106318643,
        description: 'Timestamp for when the build logs should be pulled up until.',
      }),
    ),
    statusCode: t.Optional(
      t.Union([t.Number(), t.String()], {
        example: '5xx',
        description: 'HTTP status code range to filter events by.',
      }),
    ),
    delimiter: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { example: 1, default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    builds: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { example: 1, default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDeploymentEventsResponse200: t.Array(
    t.Union([
      t.Object({
        created: t.Number(),
        payload: t.Object({
          created: t.Optional(t.Number()),
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Optional(
            t.Object({
              entrypoint: t.Optional(t.String()),
              name: t.String(),
              path: t.Optional(t.String()),
              readyState: t.Optional(t.String()),
              serviceName: t.Optional(t.String()),
              step: t.Optional(t.String()),
              type: t.String(),
            }),
          ),
          proxy: t.Optional(
            t.Object({
              cacheId: t.Optional(t.String()),
              clientIp: t.Optional(t.String()),
              host: t.String(),
              lambdaRegion: t.Optional(t.String()),
              method: t.String(),
              path: t.Optional(t.String()),
              pathType: t.Optional(t.String()),
              pathTypeVariant: t.Optional(t.String()),
              referer: t.Optional(t.String()),
              region: t.Optional(t.String()),
              responseByteSize: t.Optional(t.Number()),
              scheme: t.Optional(t.String()),
              statusCode: t.Optional(t.Number()),
              timestamp: t.Number(),
              userAgent: t.Optional(t.Array(t.String())),
              vercelCache: t.Optional(
                t.UnionEnum(['BYPASS', 'HIT', 'MISS', 'PRERENDER', 'REVALIDATED', 'STALE'], {
                  default: undefined,
                }),
              ),
              vercelId: t.Optional(t.String()),
              wafAction: t.Optional(
                t.UnionEnum(['bypass', 'challenge', 'deny', 'log', 'rate_limit'], {
                  default: undefined,
                }),
              ),
              wafRuleId: t.Optional(t.String()),
            }),
          ),
          requestId: t.Optional(t.String()),
          serial: t.String(),
          statusCode: t.Optional(t.Number()),
          text: t.Optional(t.String()),
        }),
        type: t.UnionEnum(
          [
            'command',
            'delimiter',
            'deployment-state',
            'edge-function-invocation',
            'exit',
            'fatal',
            'metric',
            'middleware',
            'middleware-invocation',
            'report',
            'stderr',
            'stdout',
          ],
          { default: undefined },
        ),
      }),
      t.Object({
        created: t.Number(),
        date: t.Number(),
        deploymentId: t.String(),
        id: t.String(),
        info: t.Object({
          entrypoint: t.Optional(t.String()),
          name: t.String(),
          path: t.Optional(t.String()),
          readyState: t.Optional(t.String()),
          serviceName: t.Optional(t.String()),
          step: t.Optional(t.String()),
          type: t.String(),
        }),
        level: t.Optional(t.UnionEnum(['error', 'warning'], { default: undefined })),
        serial: t.String(),
        text: t.Optional(t.String()),
        type: t.UnionEnum(
          [
            'command',
            'delimiter',
            'deployment-state',
            'edge-function-invocation',
            'exit',
            'fatal',
            'metric',
            'middleware',
            'middleware-invocation',
            'report',
            'stderr',
            'stdout',
          ],
          { default: undefined },
        ),
      }),
      t.Union([
        t.Object({
          created: t.Number(),
          payload: t.Object({
            created: t.Optional(t.Number()),
            date: t.Number(),
            deploymentId: t.String(),
            id: t.String(),
            info: t.Optional(
              t.Object({
                entrypoint: t.Optional(t.String()),
                name: t.String(),
                path: t.Optional(t.String()),
                readyState: t.Optional(t.String()),
                serviceName: t.Optional(t.String()),
                step: t.Optional(t.String()),
                type: t.String(),
              }),
            ),
            proxy: t.Optional(
              t.Object({
                cacheId: t.Optional(t.String()),
                clientIp: t.Optional(t.String()),
                host: t.String(),
                lambdaRegion: t.Optional(t.String()),
                method: t.String(),
                path: t.Optional(t.String()),
                pathType: t.Optional(t.String()),
                pathTypeVariant: t.Optional(t.String()),
                referer: t.Optional(t.String()),
                region: t.Optional(t.String()),
                responseByteSize: t.Optional(t.Number()),
                scheme: t.Optional(t.String()),
                statusCode: t.Optional(t.Number()),
                timestamp: t.Number(),
                userAgent: t.Optional(t.Array(t.String())),
                vercelCache: t.Optional(
                  t.UnionEnum(['BYPASS', 'HIT', 'MISS', 'PRERENDER', 'REVALIDATED', 'STALE'], {
                    default: undefined,
                  }),
                ),
                vercelId: t.Optional(t.String()),
                wafAction: t.Optional(
                  t.UnionEnum(['bypass', 'challenge', 'deny', 'log', 'rate_limit'], {
                    default: undefined,
                  }),
                ),
                wafRuleId: t.Optional(t.String()),
              }),
            ),
            requestId: t.Optional(t.String()),
            serial: t.String(),
            statusCode: t.Optional(t.Number()),
            text: t.Optional(t.String()),
          }),
          type: t.UnionEnum(
            [
              'command',
              'delimiter',
              'deployment-state',
              'edge-function-invocation',
              'exit',
              'fatal',
              'metric',
              'middleware',
              'middleware-invocation',
              'report',
              'stderr',
              'stdout',
            ],
            { default: undefined },
          ),
        }),
        t.Object({
          created: t.Number(),
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Object({
            entrypoint: t.Optional(t.String()),
            name: t.String(),
            path: t.Optional(t.String()),
            readyState: t.Optional(t.String()),
            serviceName: t.Optional(t.String()),
            step: t.Optional(t.String()),
            type: t.String(),
          }),
          level: t.Optional(t.UnionEnum(['error', 'warning'], { default: undefined })),
          serial: t.String(),
          text: t.Optional(t.String()),
          type: t.UnionEnum(
            [
              'command',
              'delimiter',
              'deployment-state',
              'edge-function-invocation',
              'exit',
              'fatal',
              'metric',
              'middleware',
              'middleware-invocation',
              'report',
              'stderr',
              'stdout',
            ],
            { default: undefined },
          ),
        }),
        t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          type: t.Literal('alias-assigned'),
          alias: t.Array(t.String()),
          aliasError: t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
          aliasWarning: t.Union([
            t.Object({
              action: t.Optional(t.String()),
              code: t.String(),
              link: t.Optional(t.String()),
              message: t.String(),
            }),
            t.Null(),
          ]),
        }),
      ]),
    ]),
  ),
  patchDomainParams: t.Object({ domain: t.String() }),
  patchDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  patchDomainBody: t.Union([
    t.Object(
      {
        op: t.Optional(t.String({ example: 'update' })),
        renew: t.Optional(
          t.Boolean({
            description:
              'This field is deprecated. Please use PATCH /v1/registrar/domains/{domainName}/auto-renew instead.',
            deprecated: true,
          }),
        ),
        customNameservers: t.Optional(
          t.Array(t.String(), {
            minItems: 0,
            maxItems: 4,
            uniqueItems: true,
            description:
              'This field is deprecated. Please use PATCH /v1/registrar/domains/{domainName}/nameservers instead.',
            deprecated: true,
          }),
        ),
        zone: t.Optional(
          t.Boolean({
            description:
              "Specifies whether this is a DNS zone that intends to use Vercel's nameservers.",
          }),
        ),
        echMode: t.Optional(
          t.UnionEnum(['auto', 'disabled'], {
            description:
              "Encrypted Client Hello enrollment. 'auto' leaves it to Vercel, 'disabled' never enrolls and opts out of automatic enrollment.",
            default: undefined,
          }),
        ),
      },
      { additionalProperties: false, description: 'update' },
    ),
    t.Object(
      {
        op: t.Optional(t.String({ example: 'move-out' })),
        destination: t.Optional(t.String({ description: 'User or team to move domain to' })),
      },
      { additionalProperties: false, description: 'move-out' },
    ),
  ]),
  patchDomainResponse200: t.Union([
    t.Object({ moved: t.Union([t.Literal(false), t.Literal(true)]) }),
    t.Object({ moved: t.Union([t.Literal(false), t.Literal(true)]), token: t.String() }),
    t.Object({
      customNameservers: t.Optional(t.Array(t.String())),
      echMode: t.UnionEnum(['auto', 'disabled', 'enabled'], { default: undefined }),
      renew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      zone: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    }),
  ]),
  listUserEventsQuery: t.Object({
    limit: t.Optional(
      t.Number({ example: 20, description: 'Maximum number of items which may be returned.' }),
    ),
    since: t.Optional(
      t.String({
        example: '2019-12-08T10:00:38.976Z',
        description: 'Timestamp to only include items created since then.',
      }),
    ),
    until: t.Optional(
      t.String({
        example: '2019-12-09T23:00:38.976Z',
        description: 'Timestamp to only include items created until then.',
      }),
    ),
    types: t.Optional(
      t.String({
        example: 'login,team-member-join,domain-buy',
        description: 'Comma-delimited list of event "types" to filter the results by.',
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'aeIInYVk59zbFF2SxfyxxmuO',
        description:
          'Deprecated. Use `principalId` instead. If `principalId` and `userId` both exist, `principalId` will be used.',
      }),
    ),
    principalId: t.Optional(
      t.String({
        example: 'aeIInYVk59zbFF2SxfyxxmuO',
        description:
          'When retrieving events for a Team, the `principalId` parameter may be specified to filter events generated by a specific principal.',
      }),
    ),
    projectIds: t.Optional(
      t.String({
        example: 'aeIInYVk59zbFF2SxfyxxmuO',
        description: 'Comma-delimited list of project IDs to filter the results by.',
      }),
    ),
    entityId: t.Optional(
      t.String({
        example: 'scl_123',
        description:
          'Filters events to those associated with a specific entity (matched against `payload.id`). For example, a connector ID.',
      }),
    ),
    withPayload: t.Optional(
      t.String({
        example: 'true',
        description:
          'When set to `true`, the response will include the `payload` field for each event.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listUserEventsResponse200: t.Object(
    { events: t.Array(UserEventSchema, { description: 'Array of events generated by the User.' }) },
    { description: 'Successful response.' },
  ),
  createSandboxesV3Query: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesV3Body: t.Object(
    {
      networkPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              mode: t.UnionEnum(
                ['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'],
                {
                  example: 'custom',
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  default: undefined,
                },
              ),
              allowedDomains: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    example: ['api.github.com', '*.npmjs.org'],
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                  },
                ),
              ),
              allowedCIDRs: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    example: ['35.192.0.0/12', '104.16.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                  },
                ),
              ),
              deniedCIDRs: t.Optional(
                t.Array(
                  t.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    example: ['35.192.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                  },
                ),
              ),
              injectionRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      domain: t.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: t.Record(t.String(), t.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: t.Optional(
                        t.Object(
                          {
                            path: t.Optional(
                              t.Object(
                                {
                                  exact: t.Optional(
                                    t.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: t.Optional(
                                    t.String({
                                      description: 'Match values that start with the given prefix.',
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
                            method: t.Optional(
                              t.Array(t.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                            headers: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
          t.Object(
            {
              allow: t.Optional(
                t.Union([
                  t.Array(t.String()),
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object(
                        {
                          match: t.Optional(
                            t.Object(
                              {
                                path: t.Optional(
                                  t.Object(
                                    {
                                      exact: t.Optional(
                                        t.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: t.Optional(
                                        t.String({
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
                                method: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                headers: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                          transform: t.Optional(
                            t.Array(
                              t.Object(
                                { headers: t.Optional(t.Record(t.String(), t.String())) },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: t.Optional(
                            t.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: t.Optional(
                            t.Object(
                              {
                                statusCode: t.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: t.Optional(
                                  t.Record(t.String(), t.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: t.Optional(
                                  t.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: t.Optional(
                                  t.String({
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
              subnets: t.Optional(
                t.Object(
                  { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      architecture: t.Optional(
        t.UnionEnum(['amd64', 'arm64'], { example: 'arm64', default: undefined }),
      ),
      resources: t.Optional(
        t.Object(
          {
            vcpus: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 2,
                description:
                  'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                default: 2,
              }),
            ),
            memory: t.Optional(
              t.Integer({
                minimum: 2048,
                maximum: 9007199254740991,
                example: 4096,
                description:
                  'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
              }),
            ),
          },
          { additionalProperties: false, description: 'Resources to define the VM' },
        ),
      ),
      source: t.Optional(
        t.Union(
          [
            t.Object(
              {
                type: t.Unknown(),
                url: t.String({
                  format: 'uri',
                  example: 'https://github.com/vercel/next.js.git',
                  description: 'The URL of the Git repository to clone.',
                }),
                username: t.Optional(
                  t.String({
                    description:
                      'Username for Git authentication. Required together with password for private repositories.',
                  }),
                ),
                password: t.Optional(
                  t.String({
                    description:
                      'Password or personal access token for Git authentication. Required together with username for private repositories.',
                  }),
                ),
                depth: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 1,
                    description:
                      'Create a shallow clone with history truncated to the specified number of commits. Useful for faster cloning of large repositories.',
                  }),
                ),
                revision: t.Optional(
                  t.String({
                    example: 'main',
                    description:
                      'The specific commit SHA, branch name, or tag to checkout after cloning.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Clone a Git repository into the sandbox.',
              },
            ),
            t.Object(
              {
                type: t.Unknown(),
                url: t.String({
                  format: 'uri',
                  example: 'https://example.com/project.tar.gz',
                  description: 'URL of a gzipped tarball (.tar.gz) to download and extract.',
                }),
              },
              {
                additionalProperties: false,
                description: 'Download and extract a gzipped tarball into the sandbox.',
              },
            ),
            t.Object(
              {
                type: t.Unknown(),
                snapshotId: t.String({
                  example: 'snap_abc123',
                  description: 'The unique identifier of the snapshot to restore.',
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
      projectId: t.Optional(
        t.String({
          example: 'prj_abc123',
          description: 'The target project slug or ID in which the sandbox will be assigned to.',
        }),
      ),
      ports: t.Optional(
        t.Array(
          t.Not(t.Literal(23456), {
            description:
              'A port number to expose from the sandbox. Must be between 1024 and 65535.',
          }),
          {
            maxItems: 15,
            uniqueItems: true,
            example: [3000, 4000],
            description:
              'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
          },
        ),
      ),
      image: t.Optional(t.String({ maxLength: 255, description: 'Image to use for the sandbox.' })),
      timeout: t.Optional(
        t.Integer({
          minimum: 1000,
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', HELLO: 'world' },
          description:
            'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
          default: {},
        }),
      ),
      mounts: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              drive: t.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 64,
                description: 'Name of the drive to mount. The drive must already exist.',
              }),
              mode: t.Optional(
                t.UnionEnum(['snapshot', 'read-write'], {
                  description:
                    'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                  default: undefined,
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
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'The Vercel region in which to create the sandbox.',
            default: [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
          },
        ),
      ),
      failoverRegions: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
            { default: undefined },
          ),
          {
            maxItems: 19,
            uniqueItems: true,
            example: ['sfo1', 'cle1'],
            description:
              'The regions the sandbox falls back to when it cannot be created in `region`.',
          },
        ),
      ),
      networkId: t.Optional(
        t.String({
          maxLength: 255,
          description: 'The Connect network id for the target Secure Compute private network.',
        }),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          example: 'my-sandbox',
          description:
            'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
        }),
      ),
      persistent: t.Optional(
        t.Boolean({
          description:
            'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.',
          default: true,
        }),
      ),
      snapshotExpiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          example: 604800000,
          description:
            'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
        }),
      ),
      expiryNotificationLeadTime: t.Optional(
        t.Integer({
          minimum: 60000,
          maximum: 3600000,
          example: 300000,
          description:
            'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.',
        }),
      ),
      keepLastSnapshots: t.Optional(
        t.Object(
          {
            count: t.Integer({
              minimum: 1,
              maximum: 10,
              description: 'Number of most recent snapshots to keep.',
            }),
            expiration: t.Optional(
              t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
                description:
                  'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
              }),
            ),
            deleteEvicted: t.Optional(
              t.Boolean({
                description: 'Whether to immediately delete evicted snapshots. Defaults to true.',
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
      tags: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 256 }), {
          maxProperties: 5,
          example: { env: 'staging', team: 'platform' },
          description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesV3Response200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  createSandboxesSessionsBySessionIdSnapshotV3Params: t.Object({
    sessionId: t.String({
      example: 'sbx_abc123',
      description: 'The unique identifier of the session to snapshot.',
    }),
  }),
  createSandboxesSessionsBySessionIdSnapshotV3Query: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesSessionsBySessionIdSnapshotV3Body: t.Object(
    {
      expiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          description:
            'The number of milliseconds after which the snapshot will expire and be deleted. Defaults to 7 days when neither this field nor the sandbox configuration specifies an expiration. Use 0 for no expiration.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesSessionsBySessionIdSnapshotV3Response201: t.Object({
    session: SessionSchema,
    snapshot: SnapshotSchema,
  }),
  createSandboxesByNameForkV3Params: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      maxLength: 128,
      description: 'Name of the source sandbox to fork.',
    }),
  }),
  createSandboxesByNameForkV3Query: t.Object({
    projectId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The ID of the project the source sandbox belongs to. Required unless authenticating with an OIDC token.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesByNameForkV3Body: t.Object(
    {
      networkPolicy: t.Optional(
        t.Union([
          t.Object(
            {
              mode: t.UnionEnum(
                ['allow-all', 'deny-all', 'custom', 'default-allow', 'default-deny'],
                {
                  example: 'custom',
                  description:
                    'The network access policy mode. Use \\"allow-all\\" to permit all outbound traffic. Use \\"deny-all\\" to block all outbound traffic. Use \\"custom\\" to specify explicit allow/deny rules.',
                  default: undefined,
                },
              ),
              allowedDomains: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'A domain name pattern. Use \\"*\\" for wildcard matching of subdomains (e.g., \\"*.example.com\\").',
                  }),
                  {
                    example: ['api.github.com', '*.npmjs.org'],
                    description:
                      'List of domain names the sandbox is allowed to connect to. Only applies when mode is \\"custom\\". Supports wildcard patterns (e.g., \\"*.example.com\\" matches all subdomains).',
                  },
                ),
              ),
              allowedCIDRs: t.Optional(
                t.Array(
                  t.String({
                    description:
                      'An IPv4 address range in CIDR notation (e.g., \\"35.192.0.0/12\\").',
                  }),
                  {
                    example: ['35.192.0.0/12', '104.16.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to. Traffic to these addresses bypasses domain-based restrictions.',
                  },
                ),
              ),
              deniedCIDRs: t.Optional(
                t.Array(
                  t.String({ description: 'An IP address range in CIDR notation to block.' }),
                  {
                    example: ['35.192.0.0/12'],
                    description:
                      'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
                  },
                ),
              ),
              injectionRules: t.Optional(
                t.Array(
                  t.Object(
                    {
                      domain: t.String({
                        description:
                          'The domain (or pattern) of requests to add headers for. Supports wildcards like *.example.com.',
                      }),
                      headers: t.Record(t.String(), t.String(), {
                        description:
                          'HTTP headers to inject into requests for this domain. Existing headers with the same name will be overridden.',
                      }),
                      match: t.Optional(
                        t.Object(
                          {
                            path: t.Optional(
                              t.Object(
                                {
                                  exact: t.Optional(
                                    t.String({
                                      description:
                                        'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                    }),
                                  ),
                                  startsWith: t.Optional(
                                    t.String({
                                      description: 'Match values that start with the given prefix.',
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
                            method: t.Optional(
                              t.Array(t.String(), {
                                description:
                                  'HTTP methods to match. Any single match succeeds (OR semantics).',
                              }),
                            ),
                            queryString: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                            headers: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    key: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
                                    value: t.Optional(
                                      t.Object(
                                        {
                                          exact: t.Optional(
                                            t.String({
                                              description:
                                                'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                            }),
                                          ),
                                          startsWith: t.Optional(
                                            t.String({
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
          t.Object(
            {
              allow: t.Optional(
                t.Union([
                  t.Array(t.String()),
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object(
                        {
                          match: t.Optional(
                            t.Object(
                              {
                                path: t.Optional(
                                  t.Object(
                                    {
                                      exact: t.Optional(
                                        t.String({
                                          description:
                                            'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                        }),
                                      ),
                                      startsWith: t.Optional(
                                        t.String({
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
                                method: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'HTTP methods to match. Any single match succeeds (OR semantics).',
                                  }),
                                ),
                                queryString: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                headers: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        key: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                                        value: t.Optional(
                                          t.Object(
                                            {
                                              exact: t.Optional(
                                                t.String({
                                                  description:
                                                    'Match the value exactly. Case-sensitive for paths, header values, and methods; case-insensitive for domains and header keys.',
                                                }),
                                              ),
                                              startsWith: t.Optional(
                                                t.String({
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
                          transform: t.Optional(
                            t.Array(
                              t.Object(
                                { headers: t.Optional(t.Record(t.String(), t.String())) },
                                { additionalProperties: false },
                              ),
                            ),
                          ),
                          forwardURL: t.Optional(
                            t.String({
                              description:
                                'HTTP/1.1 proxy URL to forward traffic to. Must not include username, password, query string, or fragment.',
                            }),
                          ),
                          response: t.Optional(
                            t.Object(
                              {
                                statusCode: t.Integer({
                                  minimum: 200,
                                  maximum: 599,
                                  description: 'HTTP status code returned to the sandbox.',
                                }),
                                headers: t.Optional(
                                  t.Record(t.String(), t.String(), {
                                    description:
                                      'HTTP response headers. Framing and hop-by-hop headers are managed by the proxy and cannot be set.',
                                  }),
                                ),
                                body: t.Optional(
                                  t.String({
                                    description: 'UTF-8 response body. Requires `contentType`.',
                                  }),
                                ),
                                contentType: t.Optional(
                                  t.String({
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
              subnets: t.Optional(
                t.Object(
                  { allow: t.Optional(t.Array(t.String())), deny: t.Optional(t.Array(t.String())) },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      resources: t.Optional(
        t.Object(
          {
            vcpus: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 2,
                description:
                  'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                default: 2,
              }),
            ),
            memory: t.Optional(
              t.Integer({
                minimum: 2048,
                maximum: 9007199254740991,
                example: 4096,
                description:
                  'The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.',
              }),
            ),
          },
          { additionalProperties: false, description: 'Resources to define the VM' },
        ),
      ),
      ports: t.Optional(
        t.Array(
          t.Not(t.Literal(23456), {
            description:
              'A port number to expose from the sandbox. Must be between 1024 and 65535.',
          }),
          {
            maxItems: 15,
            uniqueItems: true,
            example: [3000, 4000],
            description:
              'List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.',
          },
        ),
      ),
      image: t.Optional(t.String({ maxLength: 255, description: 'Image to use for the sandbox.' })),
      timeout: t.Optional(
        t.Integer({
          minimum: 1000,
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          example: { NODE_ENV: 'production', HELLO: 'world' },
          description:
            'Default environment variables for the sandbox. These are inherited by all commands unless overridden.',
          default: {},
        }),
      ),
      mounts: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              drive: t.String({
                pattern: '^[a-zA-Z0-9_-]+$',
                maxLength: 64,
                description: 'Name of the drive to mount. The drive must already exist.',
              }),
              mode: t.Optional(
                t.UnionEnum(['snapshot', 'read-write'], {
                  description:
                    'Mount the drive as read-write, or as a read-only snapshot. One writer is permitted at a time.',
                  default: undefined,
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
      region: t.Optional(
        t.UnionEnum(
          [
            'iad1',
            'sfo1',
            'cle1',
            'cdg1',
            'fra1',
            'arn1',
            'sin1',
            'pdx1',
            'lhr1',
            'icn1',
            'bom1',
            'cpt1',
            'dub1',
            'gru1',
            'hkg1',
            'syd1',
            'yul1',
            'hnd1',
            'kix1',
          ],
          {
            example: 'iad1',
            description: 'The Vercel region in which to create the sandbox.',
            default: [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
          },
        ),
      ),
      failoverRegions: t.Optional(
        t.Array(
          t.UnionEnum(
            [
              'iad1',
              'sfo1',
              'cle1',
              'cdg1',
              'fra1',
              'arn1',
              'sin1',
              'pdx1',
              'lhr1',
              'icn1',
              'bom1',
              'cpt1',
              'dub1',
              'gru1',
              'hkg1',
              'syd1',
              'yul1',
              'hnd1',
              'kix1',
            ],
            { default: undefined },
          ),
          {
            maxItems: 19,
            uniqueItems: true,
            example: ['sfo1', 'cle1'],
            description:
              'The regions the sandbox falls back to when it cannot be created in `region`.',
          },
        ),
      ),
      networkId: t.Optional(
        t.String({
          maxLength: 255,
          description: 'The Connect network id for the target Secure Compute private network.',
        }),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          example: 'my-sandbox-fork',
          description:
            'Name for the forked sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores). A random name is generated when omitted.',
        }),
      ),
      persistent: t.Optional(
        t.Boolean({
          description:
            'Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to the source sandbox setting.',
        }),
      ),
      snapshotExpiration: t.Optional(
        t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
          example: 604800000,
          description:
            'Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
        }),
      ),
      expiryNotificationLeadTime: t.Optional(
        t.Integer({
          minimum: 60000,
          maximum: 3600000,
          example: 300000,
          description:
            'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. Defaults to the source sandbox setting.',
        }),
      ),
      keepLastSnapshots: t.Optional(
        t.Union(
          [
            t.String(),
            t.Object(
              {
                count: t.Integer({
                  minimum: 1,
                  maximum: 10,
                  description: 'Number of most recent snapshots to keep.',
                }),
                expiration: t.Optional(
                  t.Union([t.Unknown(), t.Integer({ maximum: 9007199254740991 })], {
                    description:
                      'Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.',
                  }),
                ),
                deleteEvicted: t.Optional(
                  t.Boolean({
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
      tags: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 256 }), {
          maxProperties: 5,
          example: { env: 'staging', team: 'platform' },
          description: 'Key-value tags to associate with the sandbox. Maximum 5 tags.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createSandboxesByNameForkV3Response200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  getTeamMembersParams: t.Object({
    teamId: t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' }),
  }),
  getTeamMembersQuery: t.Object({
    limit: t.Optional(
      t.Number({ minimum: 1, example: 20, description: 'Limit how many teams should be returned' }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Timestamp in milliseconds to only include members added since then.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Timestamp in milliseconds to only include members added until then.',
      }),
    ),
    search: t.Optional(
      t.String({ description: 'Search team members by their name, username, and email.' }),
    ),
    role: t.Optional(
      t.UnionEnum(
        [
          'OWNER',
          'MEMBER',
          'DEVELOPER',
          'SECURITY',
          'BILLING',
          'VIEWER',
          'VIEWER_FOR_PLUS',
          'CONTRIBUTOR',
        ],
        {
          example: 'OWNER',
          description: 'Only return members with the specified team role.',
          default: undefined,
        },
      ),
    ),
    excludeProject: t.Optional(
      t.String({ description: 'Exclude members who belong to the specified project.' }),
    ),
    eligibleMembersForProjectId: t.Optional(
      t.String({
        description:
          'Include team members who are eligible to be members of the specified project.',
      }),
    ),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getTeamMembersResponse200: t.Object({
    emailInviteCodes: t.Optional(
      t.Array(
        t.Object({
          accessGroups: t.Optional(t.Array(t.String())),
          createdAt: t.Optional(t.Number()),
          email: t.Optional(t.String()),
          entitlements: t.Optional(t.Array(t.String())),
          expired: t.Optional(t.Literal(true)),
          id: t.String(),
          isDSyncUser: t.Union([t.Literal(false), t.Literal(true)]),
          projects: t.Optional(
            t.Record(
              t.String(),
              t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                default: undefined,
              }),
            ),
          ),
          role: t.Optional(
            t.UnionEnum(
              [
                'BILLING',
                'CONTRIBUTOR',
                'DEVELOPER',
                'MEMBER',
                'OWNER',
                'SECURITY',
                'VIEWER',
                'VIEWER_FOR_PLUS',
              ],
              { default: undefined },
            ),
          ),
          teamPermissions: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'AiGatewayBudgetManager',
                  'AiGatewayCredits',
                  'AiGatewaySettings',
                  'AiGatewayTranscriptsManager',
                  'AiGatewayTranscriptsViewer',
                  'AiGatewayUser',
                  'ConnectorManager',
                  'CreateProject',
                  'EnvVariableManager',
                  'EnvironmentManager',
                  'FullProductionDeployment',
                  'IntegrationManager',
                  'OrgAdmin',
                  'OrgViewer',
                  'UsageViewer',
                  'V0Builder',
                  'V0Chatter',
                  'V0Viewer',
                  'WorkflowDecryptor',
                ],
                { default: undefined },
              ),
            ),
          ),
          teamRoles: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'BILLING',
                  'CONTRIBUTOR',
                  'DEVELOPER',
                  'MEMBER',
                  'OWNER',
                  'SECURITY',
                  'VIEWER',
                  'VIEWER_FOR_PLUS',
                ],
                { default: undefined },
              ),
            ),
          ),
        }),
      ),
    ),
    members: t.Array(
      t.Object({
        accessRequestedAt: t.Optional(
          t.Number({
            example: 1588820733602,
            description:
              'Timestamp in milliseconds for when this team member was accepted by an owner.',
          }),
        ),
        avatar: t.Optional(
          t.String({
            example: '123a6c5209bc3778245d011443644c8d27dc2c50',
            description: 'ID of the file for the Avatar of this member.',
          }),
        ),
        bitbucket: t.Optional(
          t.Object(
            { login: t.Optional(t.String()) },
            { description: 'Information about the Bitbucket account of this user.' },
          ),
        ),
        confirmed: t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description: 'Boolean that indicates if this member was confirmed by an owner.',
        }),
        createdAt: t.Number({
          example: 1588720733602,
          description: 'Timestamp in milliseconds when this member was added.',
        }),
        email: t.String({
          example: 'jane.doe@example.com',
          description: 'The email of this member.',
        }),
        github: t.Optional(
          t.Object(
            { login: t.Optional(t.String()) },
            { description: 'Information about the GitHub account for this user.' },
          ),
        ),
        gitlab: t.Optional(
          t.Object(
            { login: t.Optional(t.String()) },
            { description: 'Information about the GitLab account of this user.' },
          ),
        ),
        isEnterpriseManaged: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Indicates whether the user is managed by an enterprise.',
          }),
        ),
        joinedFrom: t.Optional(
          t.Object(
            {
              commitId: t.Optional(t.String()),
              dsyncConnectedAt: t.Optional(t.Number()),
              dsyncUserId: t.Optional(t.String()),
              gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
              gitUserLogin: t.Optional(t.String()),
              idpUserId: t.Optional(t.String()),
              origin: t.UnionEnum(
                [
                  'account-update',
                  'bitbucket',
                  'dsync',
                  'feedback',
                  'github',
                  'gitlab',
                  'import',
                  'link',
                  'mail',
                  'nsnb-auto-approve',
                  'nsnb-hobby-upgrade',
                  'nsnb-invite',
                  'nsnb-redeploy',
                  'nsnb-redeploy-attribution-card',
                  'nsnb-request-access',
                  'nsnb-viewer-upgrade',
                  'org-admin-sync',
                  'organization-teams',
                  'saml',
                  'teams',
                ],
                { default: undefined },
              ),
              repoId: t.Optional(t.String()),
              repoPath: t.Optional(t.String()),
              ssoConnectedAt: t.Optional(t.Number()),
              ssoIdFingerprint: t.Optional(
                t.String({
                  description: 'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                }),
              ),
              ssoUserId: t.Optional(t.String()),
            },
            {
              description:
                'Map with information about the members origin if they joined by requesting access.',
            },
          ),
        ),
        membershipSource: t.UnionEnum(['direct', 'organization-directory', 'team-directory'], {
          description:
            "The source controlling this member's team access and roles. Individual permissions may have a different source. This does not replace authorization checks.",
          default: undefined,
        }),
        name: t.Optional(t.String({ example: 'Jane Doe', description: 'The name of this user.' })),
        projects: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.String(),
                name: t.String(),
                role: t.Optional(
                  t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                    default: undefined,
                  }),
                ),
              },
              { description: 'Array of project memberships' },
            ),
            { description: 'Array of project memberships' },
          ),
        ),
        role: t.UnionEnum(
          [
            'BILLING',
            'CONTRIBUTOR',
            'DEVELOPER',
            'MEMBER',
            'OWNER',
            'SECURITY',
            'VIEWER',
            'VIEWER_FOR_PLUS',
          ],
          { example: 'OWNER', description: 'Role of this user in the team.', default: undefined },
        ),
        uid: t.String({ example: 'zTuNVUXEAvvnNN3IaqinkyMw', description: 'The ID of this user.' }),
        username: t.String({
          example: 'jane-doe',
          description: 'The unique username of this user.',
        }),
      }),
    ),
    pagination: t.Object({
      count: t.Number({ example: 20, description: 'Amount of items in the current page.' }),
      hasNext: t.Union([t.Literal(false), t.Literal(true)]),
      next: t.Union([
        t.Number({
          example: 1540095775951,
          description: 'Timestamp that must be used to request the next page.',
        }),
        t.Null(),
      ]),
      prev: t.Union([
        t.Number({
          example: 1540095775951,
          description: 'Timestamp that must be used to request the previous page.',
        }),
        t.Null(),
      ]),
    }),
  }),
  createAuthTokenQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createAuthTokenBody: t.Object(
    {
      name: t.String(),
      expiresAt: t.Optional(t.Number()),
      projectId: t.Optional(
        t.String({ description: 'The ID of the project to scope this token to' }),
      ),
    },
    { additionalProperties: false },
  ),
  createAuthTokenResponse200: t.Object(
    {
      bearerToken: t.String({
        example: 'uRKJSTt0L4RaSkiMj41QTkxM',
        description:
          "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
      }),
      token: AuthTokenSchema,
    },
    { description: 'Successful response.' },
  ),
  deleteAuthTokenParams: t.Object({
    tokenId: t.String({
      example: '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
      description:
        'The identifier of the token to invalidate. The special value "current" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
    }),
  }),
  deleteAuthTokenQuery: t.Object({
    reason: t.Optional(
      t.Literal('logout', {
        description:
          'Identifies an explicit logout for the deletion event. Only applies when tokenId is current.',
      }),
    ),
    logoutSource: t.Optional(
      t.UnionEnum(['v0', 'vercel'], {
        description:
          'The product the caller is logging out of. Only applies when reason is logout and tokenId is current.',
        default: undefined,
      }),
    ),
  }),
  deleteAuthTokenResponse200: t.Object(
    {
      tokenId: t.String({
        example: '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
        description: 'The unique identifier of the token that was deleted.',
      }),
    },
    { description: 'Authentication token successfully deleted.' },
  ),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
