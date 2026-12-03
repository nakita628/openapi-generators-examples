import { t, type UnwrapSchema } from 'elysia'
import {
  NamedSandboxSchema,
  PaginationSchema,
  SandboxPublicRouteSchema,
  SessionSchema,
} from '../../components/schemas'

export const V4Model = {
  createSandboxesV4Query: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createSandboxesV4Body: t.Object(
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
            'Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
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
  createSandboxesV4Response200: t.Object({
    routes: t.Array(SandboxPublicRouteSchema),
    sandbox: NamedSandboxSchema,
    session: SessionSchema,
  }),
  listAliasesQuery: t.Object({
    domain: t.Optional(
      t.Union([t.Array(t.String()), t.String()], {
        example: 'my-test-domain.com',
        description: 'Get only aliases of the given domain name',
      }),
    ),
    from: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Get only aliases created after the provided timestamp',
        deprecated: true,
      }),
    ),
    limit: t.Optional(
      t.Number({ example: 10, description: 'Maximum number of aliases to list from a request' }),
    ),
    projectId: t.Optional(
      t.String({
        example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
        description: 'Filter aliases from the given `projectId`',
      }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775941,
        description: 'Get aliases created after this JavaScript timestamp',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Get aliases created before this JavaScript timestamp',
      }),
    ),
    rollbackDeploymentId: t.Optional(
      t.String({
        example: 'dpl_XXX',
        description: 'Get aliases that would be rolled back for the given deployment',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listAliasesResponse200: t.Object({
    aliases: t.Array(
      t.Object({
        alias: t.String({
          example: 'my-alias.vercel.app',
          description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
        }),
        created: t.Date({
          example: '2017-04-26T23:00:34.232Z',
          description: 'The date when the alias was created',
        }),
        createdAt: t.Optional(
          t.Number({
            example: 1540095775941,
            description: 'The date when the alias was created in milliseconds since the UNIX epoch',
          }),
        ),
        creator: t.Optional(
          t.Object(
            {
              email: t.Optional(
                t.String({
                  example: 'john-doe@gmail.com',
                  description: 'Email of the user who created the alias',
                }),
              ),
              uid: t.String({
                example: '96SnxkFiMyVKsK3pnoHfx3Hz',
                description: 'ID of the user who created the alias',
              }),
              username: t.Optional(
                t.String({
                  example: 'john-doe',
                  description: 'Username of the user who created the alias',
                }),
              ),
            },
            { description: 'Information of the user who created the alias' },
          ),
        ),
        deletedAt: t.Optional(
          t.Union([
            t.Number({
              example: 1540095775941,
              description:
                'The date when the alias was deleted in milliseconds since the UNIX epoch',
            }),
            t.Null(),
          ]),
        ),
        deployment: t.Optional(
          t.Object(
            {
              id: t.String({
                example: 'dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx',
                description: 'The deployment unique identifier',
              }),
              meta: t.Optional(t.String({ example: {}, description: 'The deployment metadata' })),
              url: t.Optional(
                t.String({
                  example: 'my-instant-deployment-3ij3cxz9qr.now.sh',
                  description: 'The deployment unique URL',
                }),
              ),
            },
            { description: 'A map with the deployment ID, URL and metadata' },
          ),
        ),
        deploymentId: t.Union([
          t.String({
            example: 'dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx',
            description: 'The deployment ID',
          }),
          t.Null(),
        ]),
        microfrontends: t.Optional(
          t.Object(
            {
              applications: t.Union([
                t.Array(
                  t.Object(
                    {
                      fallbackHost: t.String({
                        description:
                          "This is always set. In production it is used as a pointer to each apps production deployment. For pre-production, it's used as the fallback if there is no deployment for the branch.",
                      }),
                      projectId: t.String({
                        description: 'The project ID of the microfrontends application.',
                      }),
                    },
                    {
                      description: 'A list of the deployment routing information for each project.',
                    },
                  ),
                  { description: 'A list of the deployment routing information for each project.' },
                ),
                t.Array(
                  t.Object(
                    {
                      branchAlias: t.String({
                        description:
                          'Could point to a branch without a deployment if the project was never deployed. The proxy will fallback to the fallbackHost if there is no deployment.',
                      }),
                      fallbackHost: t.String({
                        description:
                          "This is always set. For branch aliases, it's used as the fallback if there is no deployment for the branch.",
                      }),
                      projectId: t.String({
                        description: 'The project ID of the microfrontends application.',
                      }),
                    },
                    {
                      description: 'A list of the deployment routing information for each project.',
                    },
                  ),
                  { description: 'A list of the deployment routing information for each project.' },
                ),
                t.Array(
                  t.Object(
                    {
                      branchAlias: t.Optional(t.String()),
                      branchDeploymentId: t.Optional(
                        t.String({
                          description:
                            'This is the latest non-cancelled deployment of the branch alias at the time the commit alias was created. It is possible there is no deployment for the branch, or this was set before the deployment was canceled, in which case this will point to a cancelled deployment, in either case the proxy will fallback to the fallbackDeploymentId.',
                        }),
                      ),
                      deploymentId: t.Optional(
                        t.String({
                          description:
                            'This is the deployment for the same commit, it could be a cancelled deployment. The proxy will fallback to the branchDeploymentId and then the fallbackDeploymentId.',
                        }),
                      ),
                      fallbackDeploymentId: t.Optional(
                        t.String({
                          description:
                            'This is the deployment of the fallback host at the time the commit alias was created. It is possible for this to be a deleted deployment, in which case the proxy will show that the deployment is deleted. It will not use the fallbackHost, as a future deployment on the fallback host could be invalid for this deployment, and it could lead to confusion / incorrect behavior for the commit alias.',
                        }),
                      ),
                      fallbackHost: t.Optional(
                        t.String({
                          description:
                            'Temporary for backwards compatibility. Can remove when metadata change is released',
                        }),
                      ),
                      projectId: t.String({
                        description: 'The project ID of the microfrontends application.',
                      }),
                    },
                    {
                      description: 'A list of the deployment routing information for each project.',
                    },
                  ),
                  { description: 'A list of the deployment routing information for each project.' },
                ),
              ]),
              defaultApp: t.Object({ projectId: t.String() }),
            },
            { description: 'The microfrontends for the alias including the routing configuration' },
          ),
        ),
        projectId: t.Union([
          t.String({
            example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
            description: 'The unique identifier of the project',
          }),
          t.Null(),
        ]),
        protectionBypass: t.Optional(
          t.Record(
            t.String(),
            t.Union([
              t.Object(
                {
                  createdAt: t.Number(),
                  createdBy: t.String(),
                  expires: t.Optional(t.Number()),
                  scope: t.Literal('shareable-link'),
                },
                { description: 'The protection bypass for the alias' },
              ),
              t.Object(
                {
                  access: t.UnionEnum(['granted', 'requested'], { default: undefined }),
                  createdAt: t.Number(),
                  lastUpdatedAt: t.Number(),
                  lastUpdatedBy: t.String(),
                  scope: t.Literal('user'),
                },
                { description: 'The protection bypass for the alias' },
              ),
              t.Object(
                {
                  createdAt: t.Number(),
                  createdBy: t.String(),
                  scope: t.Literal('alias-protection-override'),
                },
                { description: 'The protection bypass for the alias' },
              ),
              t.Object(
                {
                  createdAt: t.Number(),
                  lastUpdatedAt: t.Number(),
                  lastUpdatedBy: t.String(),
                  scope: t.Literal('email_invite'),
                },
                { description: 'The protection bypass for the alias' },
              ),
            ]),
            { description: 'The protection bypass for the alias' },
          ),
        ),
        redirect: t.Optional(
          t.Union([
            t.String({
              description: 'Target destination domain for redirect when the alias is a redirect',
            }),
            t.Null(),
          ]),
        ),
        redirectStatusCode: t.Optional(
          t.Union([
            t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()], {
              description: 'Status code to be used on redirect',
            }),
            t.Null(),
          ]),
        ),
        uid: t.String({ description: 'The unique identifier of the alias' }),
        updatedAt: t.Optional(
          t.Number({
            example: 1540095775941,
            description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
          }),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
  getAliasParams: t.Object({
    idOrAlias: t.String({
      example: 'example.vercel.app',
      description: 'The alias or alias ID to be retrieved',
    }),
  }),
  getAliasQuery: t.Object({
    from: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Get the alias only if it was created after the provided timestamp',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
        description: 'Get the alias only if it is assigned to the provided project ID',
      }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775941,
        description: 'Get the alias only if it was created after this JavaScript timestamp',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Get the alias only if it was created before this JavaScript timestamp',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getAliasResponse200: t.Object({
    alias: t.String({
      example: 'my-alias.vercel.app',
      description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
    }),
    created: t.Date({
      example: '2017-04-26T23:00:34.232Z',
      description: 'The date when the alias was created',
    }),
    createdAt: t.Optional(
      t.Union([
        t.Number({
          example: 1540095775941,
          description: 'The date when the alias was created in milliseconds since the UNIX epoch',
        }),
        t.Null(),
      ]),
    ),
    creator: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              example: 'john-doe@gmail.com',
              description: 'Email of the user who created the alias',
            }),
          ),
          uid: t.String({
            example: '96SnxkFiMyVKsK3pnoHfx3Hz',
            description: 'ID of the user who created the alias',
          }),
          username: t.Optional(
            t.String({
              example: 'john-doe',
              description: 'Username of the user who created the alias',
            }),
          ),
        },
        { description: 'Information of the user who created the alias' },
      ),
    ),
    deletedAt: t.Optional(
      t.Union([
        t.Number({
          example: 1540095775941,
          description: 'The date when the alias was deleted in milliseconds since the UNIX epoch',
        }),
        t.Null(),
      ]),
    ),
    deployment: t.Optional(
      t.Object(
        {
          id: t.String({
            example: 'dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx',
            description: 'The deployment unique identifier',
          }),
          meta: t.Optional(t.String({ example: {}, description: 'The deployment metadata' })),
          url: t.Optional(
            t.String({
              example: 'my-instant-deployment-3ij3cxz9qr.now.sh',
              description: 'The deployment unique URL',
            }),
          ),
        },
        { description: 'A map with the deployment ID, URL and metadata' },
      ),
    ),
    deploymentId: t.Union([
      t.String({ example: 'dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx', description: 'The deployment ID' }),
      t.Null(),
    ]),
    microfrontends: t.Optional(
      t.Object(
        {
          applications: t.Union([
            t.Array(
              t.Object(
                {
                  fallbackHost: t.String({
                    description:
                      "This is always set. In production it is used as a pointer to each apps production deployment. For pre-production, it's used as the fallback if there is no deployment for the branch.",
                  }),
                  projectId: t.String({
                    description: 'The project ID of the microfrontends application.',
                  }),
                },
                { description: 'A list of the deployment routing information for each project.' },
              ),
              { description: 'A list of the deployment routing information for each project.' },
            ),
            t.Array(
              t.Object(
                {
                  branchAlias: t.String({
                    description:
                      'Could point to a branch without a deployment if the project was never deployed. The proxy will fallback to the fallbackHost if there is no deployment.',
                  }),
                  fallbackHost: t.String({
                    description:
                      "This is always set. For branch aliases, it's used as the fallback if there is no deployment for the branch.",
                  }),
                  projectId: t.String({
                    description: 'The project ID of the microfrontends application.',
                  }),
                },
                { description: 'A list of the deployment routing information for each project.' },
              ),
              { description: 'A list of the deployment routing information for each project.' },
            ),
            t.Array(
              t.Object(
                {
                  branchAlias: t.Optional(t.String()),
                  branchDeploymentId: t.Optional(
                    t.String({
                      description:
                        'This is the latest non-cancelled deployment of the branch alias at the time the commit alias was created. It is possible there is no deployment for the branch, or this was set before the deployment was canceled, in which case this will point to a cancelled deployment, in either case the proxy will fallback to the fallbackDeploymentId.',
                    }),
                  ),
                  deploymentId: t.Optional(
                    t.String({
                      description:
                        'This is the deployment for the same commit, it could be a cancelled deployment. The proxy will fallback to the branchDeploymentId and then the fallbackDeploymentId.',
                    }),
                  ),
                  fallbackDeploymentId: t.Optional(
                    t.String({
                      description:
                        'This is the deployment of the fallback host at the time the commit alias was created. It is possible for this to be a deleted deployment, in which case the proxy will show that the deployment is deleted. It will not use the fallbackHost, as a future deployment on the fallback host could be invalid for this deployment, and it could lead to confusion / incorrect behavior for the commit alias.',
                    }),
                  ),
                  fallbackHost: t.Optional(
                    t.String({
                      description:
                        'Temporary for backwards compatibility. Can remove when metadata change is released',
                    }),
                  ),
                  projectId: t.String({
                    description: 'The project ID of the microfrontends application.',
                  }),
                },
                { description: 'A list of the deployment routing information for each project.' },
              ),
              { description: 'A list of the deployment routing information for each project.' },
            ),
          ]),
          defaultApp: t.Object({ projectId: t.String() }),
        },
        { description: 'The microfrontends for the alias including the routing configuration' },
      ),
    ),
    projectId: t.Union([
      t.String({
        example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
        description: 'The unique identifier of the project',
      }),
      t.Null(),
    ]),
    protectionBypass: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object(
            {
              createdAt: t.Number(),
              createdBy: t.String(),
              expires: t.Optional(t.Number()),
              scope: t.Literal('shareable-link'),
            },
            { description: 'The protection bypass for the alias' },
          ),
          t.Object(
            {
              access: t.UnionEnum(['granted', 'requested'], { default: undefined }),
              createdAt: t.Number(),
              lastUpdatedAt: t.Number(),
              lastUpdatedBy: t.String(),
              scope: t.Literal('user'),
            },
            { description: 'The protection bypass for the alias' },
          ),
          t.Object(
            {
              createdAt: t.Number(),
              createdBy: t.String(),
              scope: t.Literal('alias-protection-override'),
            },
            { description: 'The protection bypass for the alias' },
          ),
          t.Object(
            {
              createdAt: t.Number(),
              lastUpdatedAt: t.Number(),
              lastUpdatedBy: t.String(),
              scope: t.Literal('email_invite'),
            },
            { description: 'The protection bypass for the alias' },
          ),
        ]),
        { description: 'The protection bypass for the alias' },
      ),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({
          description: 'Target destination domain for redirect when the alias is a redirect',
        }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()], {
          description: 'Status code to be used on redirect',
        }),
        t.Null(),
      ]),
    ),
    uid: t.String({ description: 'The unique identifier of the alias' }),
    updatedAt: t.Optional(
      t.Union([
        t.Number({
          example: 1540095775941,
          description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
