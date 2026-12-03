import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v4Handler = new Hono()
  .post(
    '/v4/sandboxes',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
                                        description: 'UTF-8 response body. Requires `contentType`.',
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
              description: 'The Connect network id for the target Secure Compute private network.',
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
                'Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.String()], {
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          }),
        ),
        from: Type.Optional(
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
        projectId: Type.Optional(
          Type.String({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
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
        rollbackDeploymentId: Type.Optional(
          Type.String({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    tbValidator(
      'param',
      Type.Object({
        idOrAlias: Type.String({
          description: 'The alias or alias ID to be retrieved',
          examples: ['example.vercel.app'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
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
        projectId: Type.Optional(
          Type.String({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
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
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
