import { t, type UnwrapSchema } from 'elysia'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  PaginationSchema,
  TeamSchema,
  TeamLimitedSchema,
} from '../../components/schemas'

export const V2Model = {
  deleteAliasParams: t.Object({ aliasId: t.String() }),
  deleteAliasQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteAliasResponse200: t.Object({ status: t.Literal('SUCCESS') }),
  getDeploymentEventsParams: t.Object({
    idOrUrl: t.String({
      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
      description: 'The unique identifier or hostname of the deployment.',
    }),
  }),
  getDeploymentEventsQuery: t.Object({
    direction: t.Optional(
      t.UnionEnum(['backward', 'forward'], {
        examples: ['backward'],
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
              examples: [1],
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
        examples: [100],
        description:
          'Maximum number of events to return. Provide `-1` to return all available logs.',
      }),
    ),
    name: t.Optional(
      t.String({ examples: ['bld_cotnkcr76'], description: 'Deployment build ID.' }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'Timestamp for when build logs should be pulled from.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540106318643],
        description: 'Timestamp for when the build logs should be pulled up until.',
      }),
    ),
    statusCode: t.Optional(
      t.Union([t.Number(), t.String()], {
        examples: ['5xx'],
        description: 'HTTP status code range to filter events by.',
      }),
    ),
    delimiter: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [1], default: undefined }),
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
            t.UnionEnum([0, 1], { examples: [1], default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    teamId: t.Optional(t.String()),
  }),
  getDeploymentEventsResponse200: t.Array(
    t.Union([
      t.Object({
        created: t.Number(),
        payload: t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          serial: t.String(),
          text: t.Optional(t.String()),
        }),
        type: t.Literal('command'),
      }),
      t.Object({
        created: t.Number(),
        payload: t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Object({
            entrypoint: t.Optional(t.String()),
            name: t.String(),
            path: t.Optional(t.String()),
            step: t.Optional(t.String()),
            type: t.String(),
          }),
          serial: t.String(),
        }),
        type: t.Literal('deployment-state'),
      }),
      t.Object({
        created: t.Number(),
        payload: t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Object({
            entrypoint: t.Optional(t.String()),
            name: t.String(),
            path: t.Optional(t.String()),
            step: t.Optional(t.String()),
            type: t.String(),
          }),
          serial: t.String(),
        }),
        type: t.Literal('delimiter'),
      }),
      t.Object({
        created: t.Number(),
        payload: t.Object({
          created: t.Number(),
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          serial: t.String(),
          text: t.Optional(t.String()),
        }),
        type: t.Literal('exit'),
      }),
      t.Object({
        created: t.Number(),
        payload: t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Object({
            entrypoint: t.Optional(t.String()),
            name: t.String(),
            path: t.Optional(t.String()),
            step: t.Optional(t.String()),
            type: t.String(),
          }),
          requestId: t.Optional(t.String()),
          serial: t.String(),
          text: t.Optional(t.String()),
        }),
        type: t.Literal('middleware'),
      }),
      t.Object({
        created: t.Number(),
        payload: t.Object({
          date: t.Number(),
          deploymentId: t.String(),
          id: t.String(),
          info: t.Object({
            entrypoint: t.Optional(t.String()),
            name: t.String(),
            path: t.Optional(t.String()),
            step: t.Optional(t.String()),
            type: t.String(),
          }),
          requestId: t.Optional(t.String()),
          serial: t.String(),
          statusCode: t.Optional(t.Number()),
          text: t.Optional(t.String()),
        }),
        type: t.UnionEnum(
          [
            'delimiter',
            'command',
            'stdout',
            'stderr',
            'exit',
            'deployment-state',
            'middleware',
            'middleware-invocation',
            'edge-function-invocation',
            'fatal',
          ],
          { default: undefined },
        ),
      }),
    ]),
  ),
  listDeploymentAliasesParams: t.Object({
    idOrUrl: t.String({
      examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
      description: 'The ID of the deployment the aliases should be listed for',
    }),
  }),
  listDeploymentAliasesQuery: t.Object({ teamId: t.Optional(t.String()) }),
  listDeploymentAliasesResponse200: t.Object({
    aliases: t.Array(
      t.Object(
        {
          alias: t.String({
            examples: ['my-alias.vercel.app'],
            description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
          }),
          created: t.Date({
            examples: ['2017-04-26T23:00:34.232Z'],
            description: 'The date when the alias was created',
          }),
          protectionBypass: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Construct a type with a set of properties K of type T',
            }),
          ),
          redirect: t.Optional(
            t.Union([
              t.String({
                description: 'Target destination domain for redirect when the alias is a redirect',
              }),
              t.Null(),
            ]),
          ),
          uid: t.String({
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
            description: 'The unique identifier of the alias',
          }),
        },
        { description: 'A list of the aliases assigned to the deployment' },
      ),
      { description: 'A list of the aliases assigned to the deployment' },
    ),
  }),
  assignAliasParams: t.Object({ idOrUrl: t.String() }),
  assignAliasQuery: t.Object({ teamId: t.Optional(t.String()) }),
  assignAliasBody: t.Object({
    alias: t.Optional(
      t.String({
        examples: ['my-alias.vercel.app'],
        description: 'The alias we want to assign to the deployment defined in the URL',
      }),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({
          examples: [null],
          description:
            'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        }),
        t.Null(),
      ]),
    ),
  }),
  assignAliasResponse200: t.Object({
    alias: t.String({ examples: ['my-alias.vercel.app'], description: 'The assigned alias name' }),
    created: t.Date({
      examples: ['2017-04-26T23:00:34.232Z'],
      description: 'The date when the alias was created',
    }),
    oldDeploymentId: t.Optional(
      t.Union([
        t.String({
          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          description:
            'The unique identifier of the previously aliased deployment, only received when the alias was used before',
        }),
        t.Null(),
      ]),
    ),
    uid: t.String({
      examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
      description: 'The unique identifier of the alias',
    }),
  }),
  createRecordParams: t.Object({
    domain: t.String({
      examples: ['example.com'],
      description: 'The domain used to create the DNS record.',
    }),
  }),
  createRecordQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createRecordBody: t.Union([
    t.Object(
      {
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('A', { description: 'Must be of type `A`.' }),
        value: t.String({
          format: 'ipv4',
          examples: ['192.0.2.42'],
          description: 'The record value must be a valid IPv4 address.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
        value: t.String({
          format: 'ipv6',
          examples: ['2001:DB8::42'],
          description: 'An AAAA record pointing to an IPv6 address.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
        value: t.String({
          examples: ['cname.vercel-dns.com'],
          description:
            'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('CAA', { description: 'Must be of type `CAA`.' }),
        value: t.String({
          examples: ['0 issue \\"letsencrypt.org\\"'],
          description:
            'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
        value: t.Optional(
          t.String({
            examples: ['cname.vercel-dns.com'],
            description: 'A CNAME record mapping to another domain name.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        mxPriority: t.Number({ minimum: 0, maximum: 65535, examples: [10] }),
        name: t.String({
          examples: ['subdomain'],
          description: 'A subdomain name or an empty string for the root domain.',
        }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('MX', { description: 'Must be of type `MX`.' }),
        value: t.String({
          examples: ['10 mail.example.com.'],
          description:
            'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({ description: 'A subdomain name or an empty string for the root domain.' }),
        srv: t.Object(
          {
            port: t.Union([t.Number({ minimum: 0, maximum: 65535, examples: [5000] }), t.Null()]),
            priority: t.Union([t.Number({ minimum: 0, maximum: 65535, examples: [10] }), t.Null()]),
            target: t.Optional(t.String({ examples: ['host.example.com'] })),
            weight: t.Union([t.Number({ minimum: 0, maximum: 65535, examples: [10] }), t.Null()]),
          },
          { additionalProperties: false },
        ),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('SRV', { description: 'Must be of type `SRV`.' }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({ description: 'A subdomain name or an empty string for the root domain.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('TXT', { description: 'Must be of type `TXT`.' }),
        value: t.String({
          examples: ['hello'],
          description: 'A TXT record containing arbitrary text.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        name: t.String({ examples: ['subdomain'], description: 'A subdomain name.' }),
        ttl: t.Optional(
          t.Number({
            minimum: 60,
            maximum: 2147483647,
            examples: [60],
            description:
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          }),
        ),
        type: t.Literal('NS', { description: 'Must be of type `NS`.' }),
        value: t.Optional(
          t.String({ examples: ['ns1.example.com'], description: 'An NS domain value.' }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  createRecordResponse200: t.Union([
    t.Object({ uid: t.String(), updated: t.Number() }),
    t.Object({
      uid: t.String({
        examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'],
        description: 'The id of the newly created DNS record',
      }),
    }),
  ]),
  removeRecordParams: t.Object({
    domain: t.String({ examples: ['example.com'] }),
    recordId: t.String({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
  }),
  removeRecordQuery: t.Object({ teamId: t.Optional(t.String()) }),
  removeRecordResponse200: t.Object({}),
  uploadFileQuery: t.Object({ teamId: t.Optional(t.String()) }),
  uploadFileHeaders: t.Object({
    'content-length': t.Optional(t.Number({ description: 'The file size in bytes' })),
    'x-vercel-digest': t.Optional(
      t.String({ maxLength: 40, description: 'The file SHA1 used to check the integrity' }),
    ),
    'x-now-digest': t.Optional(
      t.String({
        maxLength: 40,
        description: 'The file SHA1 used to check the integrity',
        deprecated: true,
      }),
    ),
    'x-now-size': t.Optional(
      t.Number({
        description: 'The file size as an alternative to `Content-Length`',
        deprecated: true,
      }),
    ),
  }),
  uploadFileResponse200: t.Union([
    t.Object({
      urls: t.Array(t.String(), {
        examples: [['example-upload.aws.com']],
        description: 'Array of URLs where the file was updated',
      }),
    }),
    t.Object({}),
  ]),
  getIntegrationLogDrainsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getIntegrationLogDrainsResponse200: t.Array(
    t.Object({
      branch: t.Optional(
        t.String({ examples: ['feature/*'], description: 'The branch regexp of log drain' }),
      ),
      clientId: t.Optional(
        t.String({
          examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
          description: 'The oauth2 client application id that created this log drain',
        }),
      ),
      configurationId: t.Optional(
        t.String({
          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          description: 'The client configuration this log drain was created with',
        }),
      ),
      createdAt: t.Number({
        examples: [1558531915505],
        description: 'A timestamp that tells you when the log drain was created',
      }),
      createdFrom: t.Optional(
        t.UnionEnum(['self-served', 'integration'], {
          examples: ['integration'],
          description: 'Whether the log drain was created by an integration or by a user',
          default: undefined,
        }),
      ),
      deliveryFormat: t.Optional(
        t.UnionEnum(['json', 'ndjson', 'syslog'], {
          examples: ['json'],
          description: 'The delivery log format',
          default: undefined,
        }),
      ),
      environment: t.Optional(
        t.UnionEnum(['production', 'preview'], {
          examples: ['production'],
          description: 'The environment of log drain',
          default: undefined,
        }),
      ),
      headers: t.Optional(
        t.Record(t.String(), t.String(), {
          examples: ['{"Authorization": "Bearer 123"}'],
          description: 'Construct a type with a set of properties K of type T',
        }),
      ),
      id: t.String({
        examples: ['ld_nBuA7zCID8g4QZ8g'],
        description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
      }),
      name: t.String({
        examples: ['My first log drain'],
        description: 'The name of the log drain',
      }),
      ownerId: t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
        description: 'The identifier of the team or user whose events will trigger the log drain',
      }),
      projectId: t.Optional(
        t.Union([
          t.String({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
          t.Null(),
        ]),
      ),
      projectIds: t.Optional(
        t.Array(t.String(), {
          examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
          description: 'The identifier of the projects this log drain is associated with',
        }),
      ),
      sources: t.Optional(
        t.Array(
          t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], {
            examples: [['build', 'edge']],
            description:
              'The sources from which logs are currently being delivered to this log drain.',
            default: undefined,
          }),
          {
            examples: [['build', 'edge']],
            description:
              'The sources from which logs are currently being delivered to this log drain.',
          },
        ),
      ),
      type: t.UnionEnum(['json', 'ndjson', 'syslog'], {
        examples: ['json'],
        description: 'The type of log format',
        default: undefined,
      }),
      url: t.String({
        examples: ['https://example.com/log-drain'],
        description: 'The URL to call when logs are generated',
      }),
    }),
  ),
  createLogDrainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createLogDrainBody: t.Object({
    branch: t.Optional(
      t.String({ examples: ['feature/*'], description: 'The branch regexp of log drain' }),
    ),
    deliveryFormat: t.Optional(
      t.UnionEnum(['json', 'ndjson', 'syslog'], {
        examples: ['json'],
        description: 'The delivery log format',
        default: undefined,
      }),
    ),
    environment: t.Optional(
      t.UnionEnum(['preview', 'production'], {
        examples: ['production'],
        description: 'The environment of log drain',
        default: undefined,
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Headers to be sent together with the request',
      }),
    ),
    name: t.String({
      pattern: '^[A-z0-9_ -]+$',
      maxLength: 100,
      examples: ['My first log drain'],
      description: 'The name of the log drain',
    }),
    projectIds: t.Optional(
      t.Array(t.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
    ),
    secret: t.Optional(
      t.String({
        pattern: '^[A-z0-9_ -]+$',
        maxLength: 100,
        examples: ['a1Xsfd325fXcs'],
        description:
          'A secret to sign log drain notification headers so a consumer can verify their authenticity',
      }),
    ),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], { default: undefined }),
        { minItems: 1, uniqueItems: true },
      ),
    ),
    url: t.String({
      format: 'uri',
      pattern: '^(https?|syslog\\\\+tls|syslog)://',
      examples: ['https://example.com/log-drain'],
      description:
        'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
    }),
  }),
  createLogDrainResponse200: t.Object({
    branch: t.Optional(
      t.String({ examples: ['feature/*'], description: 'The branch regexp of log drain' }),
    ),
    clientId: t.Optional(
      t.String({
        examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'],
        description: 'The oauth2 client application id that created this log drain',
      }),
    ),
    configurationId: t.Optional(
      t.String({
        examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
        description: 'The client configuration this log drain was created with',
      }),
    ),
    createdAt: t.Number({
      examples: [1558531915505],
      description: 'A timestamp that tells you when the log drain was created',
    }),
    createdFrom: t.Optional(
      t.UnionEnum(['self-served', 'integration'], {
        examples: ['integration'],
        description: 'Whether the log drain was created by an integration or by a user',
        default: undefined,
      }),
    ),
    deliveryFormat: t.Optional(
      t.UnionEnum(['json', 'ndjson', 'syslog'], {
        examples: ['json'],
        description: 'The delivery log format',
        default: undefined,
      }),
    ),
    environment: t.Optional(
      t.UnionEnum(['preview', 'production'], {
        examples: ['production'],
        description: 'The environment of log drain',
        default: undefined,
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        examples: ['{"Authorization": "Bearer 123"}'],
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    id: t.String({
      examples: ['ld_nBuA7zCID8g4QZ8g'],
      description: 'The unique identifier of the log drain. Always prefixed with `ld_`',
    }),
    name: t.String({ examples: ['My first log drain'], description: 'The name of the log drain' }),
    ownerId: t.String({
      examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
      description: 'The identifier of the team or user whose events will trigger the log drain',
    }),
    projectId: t.Optional(
      t.Union([
        t.String({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
        t.Null(),
      ]),
    ),
    projectIds: t.Optional(
      t.Array(t.String(), {
        examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'],
        description: 'The identifier of the projects this log drain is associated with',
      }),
    ),
    sources: t.Optional(
      t.Array(
        t.UnionEnum(['static', 'lambda', 'build', 'edge', 'external'], {
          examples: [['build', 'edge']],
          description:
            'The sources from which logs are currently being delivered to this log drain.',
          default: undefined,
        }),
        {
          examples: [['build', 'edge']],
          description:
            'The sources from which logs are currently being delivered to this log drain.',
        },
      ),
    ),
    type: t.UnionEnum(['json', 'ndjson', 'syslog'], {
      examples: ['json'],
      description: 'The type of log format',
      default: undefined,
    }),
    url: t.String({
      examples: ['https://example.com/log-drain'],
      description: 'The URL to call when logs are generated',
    }),
  }),
  deleteSecretParams: t.Object({
    idOrName: t.String({
      examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
      description: 'The name or the unique identifier to which the secret belongs to.',
    }),
  }),
  deleteSecretQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteSecretResponse200: t.Object({
    created: t.Number({
      examples: ['2021-02-10T13:11:49.180Z'],
      description: 'The date when the secret was created.',
    }),
    name: t.String({ examples: ['my-api-key'], description: 'The name of the deleted secret.' }),
    uid: t.String({
      examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
      description: 'The unique identifier of the deleted secret.',
    }),
  }),
  createSecretParams: t.Object({ idOrName: t.String() }),
  createSecretQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createSecretBody: t.Object(
    {
      decryptable: t.Optional(
        t.Boolean({
          examples: [true],
          description: 'Whether the secret value can be decrypted after it has been created.',
        }),
      ),
      name: t.String({
        examples: ['my-api-key'],
        description: 'The name of the secret (max 100 characters).',
      }),
      projectId: t.Optional(
        t.String({
          examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          description: 'Associate a secret to a project.',
          deprecated: true,
        }),
      ),
      value: t.String({
        examples: ['some secret value'],
        description: 'The value of the new secret.',
      }),
    },
    { additionalProperties: false },
  ),
  createSecretResponse200: t.Object({
    created: t.Date({
      examples: ['2021-02-10T13:11:49.180Z'],
      description: 'The date when the secret was created.',
    }),
    createdAt: t.Optional(
      t.Number({
        examples: [1609492210000],
        description: 'Timestamp for when the secret was created.',
      }),
    ),
    decryptable: t.Optional(
      t.Boolean({
        examples: [true],
        description:
          'Indicates whether the secret value can be decrypted after it has been created.',
      }),
    ),
    name: t.String({ examples: ['my-api-key'], description: 'The name of the secret.' }),
    projectId: t.Optional(
      t.String({
        examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
        description: 'The unique identifier of the project which the secret belongs to.',
      }),
    ),
    teamId: t.Optional(
      t.Union([
        t.String({
          examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          description: 'The unique identifier of the team the secret was created for.',
        }),
        t.Null(),
      ]),
    ),
    uid: t.String({
      examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'],
      description: 'The unique identifier of the secret.',
    }),
    userId: t.Optional(
      t.String({
        examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
        description: 'The unique identifier of the user who created the secret.',
      }),
    ),
    value: t.Object({
      data: t.Optional(t.Array(t.Number())),
      type: t.Optional(t.Literal('Buffer')),
    }),
  }),
  renameSecretParams: t.Object({
    idOrName: t.String({ examples: ['my-api-key'], description: 'The name of the secret.' }),
  }),
  renameSecretQuery: t.Object({ teamId: t.Optional(t.String()) }),
  renameSecretBody: t.Object(
    { name: t.String({ examples: ['my-api-key'], description: 'The name of the new secret.' }) },
    { additionalProperties: false },
  ),
  renameSecretResponse200: t.Object({
    created: t.Date({ description: 'Enables basic storage and retrieval of dates and times.' }),
    name: t.String(),
    oldName: t.String(),
    uid: t.String(),
  }),
  getTeamsQuery: t.Object({
    limit: t.Optional(
      t.Number({ examples: [20], description: 'Maximum number of Teams which may be returned.' }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Timestamp (in milliseconds) to only include Teams created since then.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Timestamp (in milliseconds) to only include Teams created until then.',
      }),
    ),
  }),
  getTeamsResponse200: t.Object(
    { pagination: PaginationSchema, teams: t.Array(t.Union([TeamSchema, TeamLimitedSchema])) },
    { description: 'A paginated list of teams.' },
  ),
  getTeamParams: t.Object({ teamId: t.String() }),
  getTeamQuery: t.Object({ slug: t.Optional(t.String()) }),
  patchTeamParams: t.Object({ teamId: t.String() }),
  patchTeamBody: t.Object(
    {
      avatar: t.Optional(
        t.String({ format: 'regex', description: 'The hash value of an uploaded image.' }),
      ),
      description: t.Optional(
        t.String({
          maxLength: 140,
          examples: ['Our mission is to make cloud computing accessible to everyone'],
          description: 'A short text that describes the team.',
        }),
      ),
      emailDomain: t.Optional(
        t.Union([t.String({ format: 'regex', examples: ['example.com'] }), t.Null()]),
      ),
      enablePreviewFeedback: t.Optional(
        t.String({
          examples: ['on'],
          description: 'Enable preview comments: one of on, off or default.',
        }),
      ),
      migrateExistingEnvVariablesToSensitive: t.Optional(
        t.Boolean({
          examples: [false],
          description:
            'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        }),
      ),
      name: t.Optional(
        t.String({ maxLength: 256, examples: ['My Team'], description: 'The name of the team.' }),
      ),
      previewDeploymentSuffix: t.Optional(
        t.Union([
          t.String({
            format: 'hostname',
            examples: ['example.dev'],
            description: 'Suffix that will be used for all preview deployments.',
          }),
          t.Null(),
        ]),
      ),
      regenerateInviteCode: t.Optional(
        t.Boolean({
          examples: [true],
          description: 'Create a new invite code and replace the current one.',
        }),
      ),
      remoteCaching: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({
                examples: [true],
                description: 'Enable or disable remote caching for the team.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Whether or not remote caching is enabled for the team',
          },
        ),
      ),
      saml: t.Optional(
        t.Object(
          {
            enforced: t.Optional(
              t.Boolean({
                examples: [true],
                description: 'Require that members of the team use SAML Single Sign-On.',
              }),
            ),
            roles: t.Optional(
              t.Record(
                t.String(),
                t.UnionEnum(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING'], {
                  default: undefined,
                }),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      sensitiveEnvironmentVariablePolicy: t.Optional(
        t.String({
          examples: ['on'],
          description: 'Sensitive environment variable policy: one of on, off or default.',
        }),
      ),
      slug: t.Optional(
        t.String({ examples: ['my-team'], description: 'A new slug for the team.' }),
      ),
    },
    { additionalProperties: false },
  ),
  getTeamMembersParams: t.Object({ teamId: t.String() }),
  getTeamMembersQuery: t.Object({
    limit: t.Optional(
      t.Number({ examples: [20], description: 'Limit how many teams should be returned' }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Timestamp in milliseconds to only include members added since then.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Timestamp in milliseconds to only include members added until then.',
      }),
    ),
    search: t.Optional(
      t.String({ description: 'Search team members by their name, username, and email.' }),
    ),
    role: t.Optional(
      t.UnionEnum(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER'], {
        examples: ['OWNER'],
        description: 'Only return members with the specified team role.',
        default: undefined,
      }),
    ),
    excludeProject: t.Optional(
      t.String({ description: 'Exclude members who belong to the specified project.' }),
    ),
  }),
  getTeamMembersResponse200: t.Object(
    {
      emailInviteCodes: t.Optional(
        t.Array(
          t.Object({
            createdAt: t.Optional(t.Number()),
            email: t.Optional(t.String()),
            id: t.String(),
            isDSyncUser: t.Boolean(),
            role: t.UnionEnum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'], {
              default: undefined,
            }),
          }),
        ),
      ),
      members: t.Array(
        t.Object({
          accessRequestedAt: t.Optional(
            t.Number({
              examples: [1588820733602],
              description:
                'Timestamp in milliseconds for when this team member was accepted by an owner.',
            }),
          ),
          avatar: t.Optional(
            t.String({
              examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'],
              description: 'ID of the file for the Avatar of this member.',
            }),
          ),
          bitbucket: t.Optional(
            t.Object(
              {
                accountId: t.Optional(t.String()),
                email: t.Optional(t.String()),
                login: t.Optional(t.String()),
                userId: t.Optional(t.Number()),
              },
              { description: 'Information about the Bitbucket account of this user.' },
            ),
          ),
          confirmed: t.Boolean({
            examples: [true],
            description: 'Boolean that indicates if this member was confirmed by an owner.',
          }),
          createdAt: t.Number({
            examples: [1588720733602],
            description: 'Timestamp in milliseconds when this member was added.',
          }),
          email: t.String({
            examples: ['jane.doe@example.com'],
            description: 'The email of this member.',
          }),
          github: t.Optional(
            t.Object(
              {
                accountId: t.Optional(t.String()),
                email: t.Optional(t.String()),
                login: t.Optional(t.String()),
                userId: t.Optional(t.Number()),
              },
              { description: 'Information about the GitHub account for this user.' },
            ),
          ),
          gitlab: t.Optional(
            t.Object(
              {
                accountId: t.Optional(t.String()),
                email: t.Optional(t.String()),
                login: t.Optional(t.String()),
                userId: t.Optional(t.Number()),
              },
              { description: 'Information about the GitLab account of this user.' },
            ),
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
                    'import',
                    'gitlab',
                    'bitbucket',
                    'github',
                    'mail',
                    'link',
                    'teams',
                    'saml',
                    'dsync',
                    'feedback',
                  ],
                  { default: undefined },
                ),
                repoId: t.Optional(t.String()),
                repoPath: t.Optional(t.String()),
                ssoConnectedAt: t.Optional(t.Number()),
                ssoUserId: t.Optional(t.String()),
              },
              {
                description:
                  'Map with information about the members origin if they joined by requesting access.',
              },
            ),
          ),
          name: t.Optional(
            t.String({ examples: ['Jane Doe'], description: 'The name of this user.' }),
          ),
          role: t.UnionEnum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'], {
            examples: ['OWNER'],
            description: 'Role of this user in the team.',
            default: undefined,
          }),
          uid: t.String({
            examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
            description: 'The ID of this user.',
          }),
          username: t.String({
            examples: ['jane-doe'],
            description: 'The unique username of this user.',
          }),
        }),
      ),
      pagination: t.Object({
        count: t.Number({ examples: [20], description: 'Amount of items in the current page.' }),
        hasNext: t.Boolean(),
        next: t.Union([
          t.Number({
            examples: [1540095775951],
            description: 'Timestamp that must be used to request the next page.',
          }),
          t.Null(),
        ]),
        prev: t.Union([
          t.Number({
            examples: [1540095775951],
            description: 'Timestamp that must be used to request the previous page.',
          }),
          t.Null(),
        ]),
      }),
    },
    { description: 'Paginated list of members for the team.' },
  ),
  getAuthUserResponse200: t.Object(
    { user: t.Union([AuthUserSchema, AuthUserLimitedSchema]) },
    { description: 'Successful response.' },
  ),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
