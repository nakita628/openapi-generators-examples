import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    tbValidator(
      'param',
      Type.Object({
        aliasId: Type.Union([Type.String()], {
          description: 'The ID or alias that will be removed',
          examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    tbValidator(
      'param',
      Type.Object({
        idOrUrl: Type.String({
          description: 'The unique identifier or hostname of the deployment.',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
      }),
    ),
    tbValidator(
      'query',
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
        delimiter: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] })),
        builds: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] })),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'The ID of the deployment the aliases should be listed for',
          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String()], {
          description: 'The ID of the deployment the aliases should be listed for',
          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        alias: Type.Optional(
          Type.String({
            description: 'The alias we want to assign to the deployment defined in the URL',
            examples: ['my-alias.vercel.app'],
          }),
        ),
        redirect: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({
          description: 'The domain used to create the DNS record.',
          examples: ['example.com'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('A', { description: 'Must be of type `A`.' }),
            value: Type.String({
              format: 'ipv4',
              description: 'The record value must be a valid IPv4 address.',
              examples: ['192.0.2.42'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
            value: Type.String({
              format: 'ipv6',
              description: 'An AAAA record pointing to an IPv6 address.',
              examples: ['2001:DB8::42'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
            value: Type.String({
              description:
                'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
              examples: ['cname.vercel-dns.com'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('CAA', { description: 'Must be of type `CAA`.' }),
            value: Type.String({
              description:
                'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
              examples: ['0 issue \\"letsencrypt.org\\"'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
            value: Type.Optional(
              Type.String({
                description: 'A CNAME record mapping to another domain name.',
                examples: ['cname.vercel-dns.com'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            mxPriority: Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('MX', { description: 'Must be of type `MX`.' }),
            value: Type.String({
              description:
                'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
              examples: ['10 mail.example.com.'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
            }),
            srv: Type.Object(
              {
                port: Type.Union([
                  Type.Number({ minimum: 0, maximum: 65535, examples: [5000] }),
                  Type.Null(),
                ]),
                priority: Type.Union([
                  Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
                  Type.Null(),
                ]),
                target: Type.Optional(Type.String({ examples: ['host.example.com'] })),
                weight: Type.Union([
                  Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
                  Type.Null(),
                ]),
              },
              { additionalProperties: false },
            ),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('SRV', { description: 'Must be of type `SRV`.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
            }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('TXT', { description: 'Must be of type `TXT`.' }),
            value: Type.String({
              description: 'A TXT record containing arbitrary text.',
              examples: ['hello'],
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({ description: 'A subdomain name.', examples: ['subdomain'] }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            type: Type.Literal('NS', { description: 'Must be of type `NS`.' }),
            value: Type.Optional(
              Type.String({ description: 'An NS domain value.', examples: ['ns1.example.com'] }),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ examples: ['example.com'] }),
        recordId: Type.String({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'content-length': Type.Optional(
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
        'x-vercel-digest': Type.Optional(
          Type.String({ maxLength: 40, description: 'The file SHA1 used to check the integrity' }),
        ),
        'x-now-digest': Type.Optional(
          Type.String({
            maxLength: 40,
            description: 'The file SHA1 used to check the integrity',
            deprecated: true,
          }),
        ),
        'x-now-size': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        branch: Type.Optional(
          Type.String({ description: 'The branch regexp of log drain', examples: ['feature/*'] }),
        ),
        deliveryFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('ndjson'), Type.Literal('syslog')], {
            description: 'The delivery log format',
            examples: ['json'],
          }),
        ),
        environment: Type.Optional(
          Type.Union([Type.Literal('preview'), Type.Literal('production')], {
            description: 'The environment of log drain',
            examples: ['production'],
          }),
        ),
        headers: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Headers to be sent together with the request',
          }),
        ),
        name: Type.String({
          pattern: '^[A-z0-9_ -]+$',
          maxLength: 100,
          description: 'The name of the log drain',
          examples: ['My first log drain'],
        }),
        projectIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
        ),
        secret: Type.Optional(
          Type.String({
            pattern: '^[A-z0-9_ -]+$',
            maxLength: 100,
            description:
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            examples: ['a1Xsfd325fXcs'],
          }),
        ),
        sources: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('static'),
              Type.Literal('lambda'),
              Type.Literal('build'),
              Type.Literal('edge'),
              Type.Literal('external'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        url: Type.String({
          format: 'uri',
          pattern: '^(https?|syslog\\\\+tls|syslog)://',
          description:
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          examples: ['https://example.com/log-drain'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/secrets/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The name or the unique identifier to which the secret belongs to.',
          examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/secrets/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          decryptable: Type.Optional(
            Type.Boolean({
              description: 'Whether the secret value can be decrypted after it has been created.',
              examples: [true],
            }),
          ),
          name: Type.String({
            description: 'The name of the secret (max 100 characters).',
            examples: ['my-api-key'],
          }),
          projectId: Type.Optional(
            Type.String({
              description: 'Associate a secret to a project.',
              examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
              deprecated: true,
            }),
          ),
          value: Type.String({
            description: 'The value of the new secret.',
            examples: ['some secret value'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/secrets/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ description: 'The name of the secret.', examples: ['my-api-key'] }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description: 'The name of the new secret.',
            examples: ['my-api-key'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    tbValidator(
      'query',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('query', Type.Object({ slug: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          avatar: Type.Optional(
            Type.String({ description: 'The hash value of an uploaded image.' }),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 140,
              description: 'A short text that describes the team.',
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
          emailDomain: Type.Optional(
            Type.Union([Type.String({ examples: ['example.com'] }), Type.Null()]),
          ),
          enablePreviewFeedback: Type.Optional(
            Type.String({
              description: 'Enable preview comments: one of on, off or default.',
              examples: ['on'],
            }),
          ),
          migrateExistingEnvVariablesToSensitive: Type.Optional(
            Type.Boolean({
              description:
                'Runs a task that migrates all existing environment variables to sensitive environment variables.',
              examples: [false],
            }),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'The name of the team.',
              examples: ['My Team'],
            }),
          ),
          previewDeploymentSuffix: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Suffix that will be used for all preview deployments.',
                examples: ['example.dev'],
              }),
              Type.Null(),
            ]),
          ),
          regenerateInviteCode: Type.Optional(
            Type.Boolean({
              description: 'Create a new invite code and replace the current one.',
              examples: [true],
            }),
          ),
          remoteCaching: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Enable or disable remote caching for the team.',
                    examples: [true],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Whether or not remote caching is enabled for the team',
              },
            ),
          ),
          saml: Type.Optional(
            Type.Object(
              {
                enforced: Type.Optional(
                  Type.Boolean({
                    description: 'Require that members of the team use SAML Single Sign-On.',
                    examples: [true],
                  }),
                ),
                roles: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Literal('OWNER'),
                      Type.Literal('MEMBER'),
                      Type.Literal('VIEWER'),
                      Type.Literal('DEVELOPER'),
                      Type.Literal('BILLING'),
                    ]),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          sensitiveEnvironmentVariablePolicy: Type.Optional(
            Type.String({
              description: 'Sensitive environment variable policy: one of on, off or default.',
              examples: ['on'],
            }),
          ),
          slug: Type.Optional(
            Type.String({ description: 'A new slug for the team.', examples: ['my-team'] }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/members',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'query',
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
              Type.Literal('VIEWER'),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
