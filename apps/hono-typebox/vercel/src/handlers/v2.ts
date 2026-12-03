import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ConnectUpdateConnectorRequestSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/projects/:projectIdOrName/checks',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        blocks: Type.Optional(
          Type.Union([
            Type.Literal('build-start'),
            Type.Literal('deployment-start'),
            Type.Literal('deployment-alias'),
            Type.Literal('deployment-promotion'),
            Type.Literal('none'),
          ]),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectIdOrName/checks',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        isRerequestable: Type.Optional(
          Type.Boolean({
            description:
              'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
          }),
        ),
        requires: Type.Optional(
          Type.Union(
            [Type.Literal('build-ready'), Type.Literal('deployment-url'), Type.Literal('none')],
            { default: 'deployment-url' },
          ),
        ),
        targets: Type.Optional(
          Type.Array(Type.String(), {
            uniqueItems: true,
            description:
              'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". If omitted, defaults to ["production"]. "all" cannot be combined with other targets.',
          }),
        ),
        blocks: Type.Optional(
          Type.Union(
            [
              Type.Literal('build-start'),
              Type.Literal('deployment-start'),
              Type.Literal('deployment-alias'),
              Type.Literal('deployment-promotion'),
              Type.Literal('none'),
            ],
            { default: 'deployment-alias' },
          ),
        ),
        source: Type.Optional(
          Type.Union([
            Type.Object(
              {
                kind: Type.Optional(Type.String({ default: 'integration' })),
                integrationId: Type.Optional(Type.String()),
                integrationConfigurationId: Type.Optional(Type.String()),
                resourceId: Type.Optional(Type.String()),
                externalResourceId: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
            Type.Object({ kind: Type.String(), webhookId: Type.Optional(Type.String()) }),
            Type.Object({
              kind: Type.String({
                description:
                  'Imports Git provider check results, such as GitHub check runs or commit statuses, as Deployment Checks.',
              }),
              externalCheckName: Type.String({
                description:
                  'The Git provider check name or context to match, for example a GitHub Actions job name.',
              }),
              provider: Type.Literal('github'),
            }),
          ]),
        ),
        timeout: Type.Optional(Type.Number({ default: 300 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String(),
        checkId: Type.String({
          description: 'The ID of the resource that will be updated.',
          examples: ['stf_89ha9sdhh9a9'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String(), checkId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/projects/:projectIdOrName/checks/:checkId',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String(), checkId: Type.String() })),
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
          name: Type.Optional(Type.String()),
          isRerequestable: Type.Optional(
            Type.Boolean({
              description:
                'Whether check runs can be manually re-requested. Git provider checks cannot be re-requested.',
            }),
          ),
          requires: Type.Optional(
            Type.Union(
              [Type.Literal('build-ready'), Type.Literal('deployment-url'), Type.Literal('none')],
              { default: 'deployment-url' },
            ),
          ),
          targets: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Deployment targets where this check applies. Valid values are "production", "preview", "all", or a Custom Environment ID such as "env_...". "all" cannot be combined with other targets.',
            }),
          ),
          blocks: Type.Optional(
            Type.Union(
              [
                Type.Literal('build-start'),
                Type.Literal('deployment-start'),
                Type.Literal('deployment-alias'),
                Type.Literal('deployment-promotion'),
                Type.Literal('none'),
              ],
              { default: 'deployment-alias' },
            ),
          ),
          timeout: Type.Optional(Type.Number({ default: 300 })),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/checks/:checkId/runs',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String(),
        checkId: Type.String({
          description: 'The ID of the resource that will be updated.',
          examples: ['ckr_89ha9sdhh9a9'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:deploymentId/check-runs',
    tbValidator('param', Type.Object({ deploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:deploymentId/check-runs',
    tbValidator('param', Type.Object({ deploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Object({ checkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:deploymentId/check-runs/:checkRunId',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String(),
        checkRunId: Type.String({
          description: 'The ID of the resource that will be updated.',
          examples: ['ckr_89ha9sdhh9a9'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/deployments/:deploymentId/check-runs/:checkRunId',
    tbValidator('param', Type.Object({ deploymentId: Type.String(), checkRunId: Type.String() })),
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
          externalId: Type.Optional(Type.String()),
          externalUrl: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('running'),
              Type.Literal('completed'),
            ]),
          ),
          output: Type.Optional(Type.Object({})),
          completedAt: Type.Optional(Type.Number()),
          conclusion: Type.Optional(
            Type.Union([
              Type.Literal('canceled'),
              Type.Literal('skipped'),
              Type.Literal('timeout'),
              Type.Literal('failed'),
              Type.Literal('neutral'),
              Type.Literal('succeeded'),
            ]),
          ),
          conclusionText: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/connectors',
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
        cursor: Type.Optional(
          Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
        ),
        projectId: Type.Optional(
          Type.String({ description: 'Return only connectors connected to this project.' }),
        ),
        search: Type.Optional(
          Type.String({
            maxLength: 100,
            description: 'Search connector names, UIDs, and services.',
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Comma-separated connector types: `slack`, `discord`, `github`, `linear`, `linq`, `salesforce`, `sendblue`, `snowflake`, `snowflake-wif`, `microsoft-entra`, `api-key`, `photon`, `oauth`, or `custom`.',
          }),
        ),
        service: Type.Optional(
          Type.String({ description: 'Comma-separated provider or service identifiers.' }),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('name'), Type.Literal('createdAt'), Type.Literal('updatedAt')], {
            description:
              'Sort by name in ascending order, or by creation or update time in descending order.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/connect/connectors/:connector',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team- or organization-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', ConnectUpdateConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/connectors/:connector/projects',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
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
        cursor: Type.Optional(
          Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/projects/:projectId/connectors',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ description: 'Vercel project ID.' }) }),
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
        cursor: Type.Optional(
          Type.String({ description: 'Cursor from `pagination.next` on the previous response.' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('A', { description: 'Must be of type `A`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              format: 'ipv4',
              description: 'The record value must be a valid IPv4 address.',
              examples: ['192.0.2.42'],
            }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('AAAA', { description: 'Must be of type `AAAA`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              format: 'ipv6',
              description: 'An AAAA record pointing to an IPv6 address.',
              examples: ['2001:DB8::42'],
            }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('ALIAS', { description: 'Must be of type `ALIAS`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              description:
                'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
              examples: ['cname.vercel-dns.com'],
            }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('CAA', { description: 'Must be of type `CAA`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              description:
                'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
              examples: ['0 issue "letsencrypt.org"'],
            }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('CNAME', { description: 'Must be of type `CNAME`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.Optional(
              Type.String({
                description: 'A CNAME record mapping to another domain name.',
                examples: ['cname.vercel-dns.com'],
              }),
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
            type: Type.Literal('MX', { description: 'Must be of type `MX`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              description:
                'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
              examples: ['10 mail.example.com.'],
            }),
            mxPriority: Type.Number({ minimum: 0, maximum: 65535, examples: [10] }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            type: Type.Literal('SRV', { description: 'Must be of type `SRV`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            srv: Type.Object(
              {
                priority: Type.Union([
                  Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                  Type.Null(),
                ]),
                weight: Type.Union([
                  Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                  Type.Null(),
                ]),
                port: Type.Union([
                  Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [5000] })]),
                  Type.Null(),
                ]),
                target: Type.String({ examples: ['host.example.com'] }),
              },
              { additionalProperties: false },
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
            name: Type.Unknown(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            type: Type.Literal('TXT', { description: 'Must be of type `TXT`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.String({
              description: 'A TXT record containing arbitrary text.',
              examples: ['hello'],
            }),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
            name: Type.Unknown(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            name: Type.String({ description: 'A subdomain name.', examples: ['subdomain'] }),
            type: Type.Literal('NS', { description: 'Must be of type `NS`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            value: Type.Optional(
              Type.String({ description: 'An NS domain value.', examples: ['ns1.example.com'] }),
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            type: Type.Literal('HTTPS', { description: 'Must be of type `HTTPS`.' }),
            ttl: Type.Optional(
              Type.Number({
                minimum: 60,
                maximum: 2147483647,
                description:
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                examples: [60],
              }),
            ),
            https: Type.Object(
              {
                priority: Type.Union([
                  Type.Union([Type.Number({ minimum: 0, maximum: 65535, examples: [10] })]),
                  Type.Null(),
                ]),
                target: Type.String({ examples: ['host.example.com'] }),
                params: Type.Optional(Type.String({ examples: ['alpn=h2,h3'] })),
              },
              { additionalProperties: false },
            ),
            comment: Type.Optional(
              Type.String({
                maxLength: 500,
                description: 'A comment to add context on what this DNS record is for',
                examples: ['used to verify ownership of domain'],
              }),
            ),
            name: Type.Unknown(),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectIdOrName/feature-flags/flags',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('archived')], {
            description: 'The state of the flags to retrieve. Defaults to `active`.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor to continue from.' })),
        search: Type.Optional(
          Type.String({
            maxLength: 256,
            description: 'Search flags by their slug or description. Case-insensitive.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
          }),
        ),
        createdBy: Type.Optional(
          Type.String({
            maxLength: 256,
            description:
              'Filter flags by the id of the entity that created them (a user or team id).',
          }),
        ),
        maintainerIds: Type.Optional(
          Type.Array(Type.String({ maxLength: 24 }), {
            maxItems: 25,
            description:
              'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
          }),
        ),
        includeMarketplaceFlags: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/feature-flags/flags',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('archived')], {
            description: 'The state of the flags to retrieve. Defaults to `active`.',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor to continue from.' })),
        search: Type.Optional(
          Type.String({
            maxLength: 256,
            description: 'Search flags by their slug or description. Case-insensitive.',
          }),
        ),
        kind: Type.Optional(
          Type.Union(
            [
              Type.Literal('boolean'),
              Type.Literal('string'),
              Type.Literal('number'),
              Type.Literal('json'),
            ],
            { description: 'The kind of flags to retrieve.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
          }),
        ),
        createdBy: Type.Optional(
          Type.String({
            maxLength: 256,
            description:
              'Filter flags by the id of the entity that created them (a user or team id).',
          }),
        ),
        maintainerIds: Type.Optional(
          Type.Array(Type.String({ maxLength: 24 }), {
            maxItems: 25,
            description:
              'Filter flags by maintainer user id. Repeat the parameter for multiple maintainers (any may match).',
          }),
        ),
        includeMarketplaceFlags: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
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
        deliveryFormat: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('ndjson')], {
            description: 'The delivery log format',
            examples: ['json'],
          }),
        ),
        url: Type.String({
          format: 'uri',
          pattern: '^https?://',
          description:
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`.',
          examples: ['https://example.com/log-drain'],
        }),
        sources: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('static'),
              Type.Literal('lambda'),
              Type.Literal('build'),
              Type.Literal('edge'),
              Type.Literal('external'),
              Type.Literal('firewall'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        headers: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Headers to be sent together with the request',
          }),
        ),
        environments: Type.Optional(
          Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('production')]), {
            minItems: 1,
            uniqueItems: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/observability/query',
    tbValidator(
      'json',
      Type.Object({
        metric: Type.String({ description: 'Metric id' }),
        scope: Type.Object({}, { description: 'Owner or project scope for the query' }),
        aggregation: Type.Optional(
          Type.String({
            description:
              'Aggregation function to apply. Some aggregations require a dimension: use <agg>/<dimension>, for example unique/visitor_id.',
          }),
        ),
        groupBy: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Dimensions to group results by. JSON dimensions support nested refs, for example event_data/checkout_step. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' or event_data/'some property''s/value'.",
          }),
        ),
        filter: Type.Optional(
          Type.String({
            description:
              "Filter to apply to the query. JSON dimensions support nested refs, for example event_data/checkout_step eq 'payment'. Nested keys containing characters that OData cannot parse as an identifier, such as '-', spaces, quotes, or '/', must be wrapped in single quotes (escape embedded single quotes by doubling them), for example flags/'enable-comments-view' eq true or event_data/'some property''s/value' eq true.",
          }),
        ),
        limit: Type.Optional(Type.Number({ description: 'Maximum number of results' })),
        orderBy: Type.Optional(
          Type.String({
            description:
              'Rollup column to order grouped results by. Use the generated rollup key for the requested metric and aggregation. Defaults to the query engine count rollup.',
          }),
        ),
        orderDirection: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Direction to order grouped results by. Defaults to desc.',
          }),
        ),
        granularity: Type.Optional(Type.Object({}, { description: 'Time bucket size' })),
        startTime: Type.Optional(Type.String({ description: 'Start timestamp' })),
        endTime: Type.Optional(Type.String({ description: 'End timestamp' })),
        bucketTimezone: Type.Optional(
          Type.String({
            description:
              "IANA timezone (e.g. Europe/Paris) used only to align calendar buckets (1d/1mo) to that zone's day/month boundaries. startTime/endTime and all output timestamps are always UTC. No effect on sub-day granularities.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/observability/schema', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/observability/schema/:metricId',
    tbValidator('param', Type.Object({ metricId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes',
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.String({
            description:
              'The unique identifier or name of the project to list named sandboxes for.',
            examples: ['prj_abc123'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        sortBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('createdAt'),
              Type.Literal('name'),
              Type.Literal('statusUpdatedAt'),
              Type.Literal('currentSnapshotId'),
            ],
            { description: 'Field to sort by.', default: 'createdAt' },
          ),
        ),
        namePrefix: Type.Optional(
          Type.String({
            description:
              'Filter named sandboxes whose name starts with this prefix. Only valid when sortBy=name.',
          }),
        ),
        cursor: Type.Optional(
          Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction. Defaults to desc.',
            default: 'desc',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('running'), Type.Literal('stopping'), Type.Literal('stopped')], {
            description: 'Filter named sandboxes by status. Only valid when sortBy is createdAt.',
          }),
        ),
        tags: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'Filter sandboxes by tag. Format: \\"key:value\\". Only one tag filter is supported at a time.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes',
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
          runtime: Type.Optional(
            Type.Union(
              [
                Type.Literal('node22'),
                Type.Literal('node24'),
                Type.Literal('node26'),
                Type.Literal('python3.13'),
              ],
              {
                description:
                  'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
                examples: ['node24'],
                default: 'node24',
              },
            ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/drives',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drives. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        cursor: Type.Optional(
          Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
        ),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt'), Type.Literal('name')], {
            description: 'Field to sort drives by.',
            default: 'createdAt',
          }),
        ),
        namePrefix: Type.Optional(
          Type.String({
            description:
              'Filter drives whose name starts with this prefix. Only valid when sortBy=name.',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction for results.',
            default: 'desc',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/drives/:nameOrId',
    tbValidator(
      'param',
      Type.Object({
        nameOrId: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'The drive name or ID.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/drives/:nameOrId',
    tbValidator(
      'param',
      Type.Object({
        nameOrId: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'The drive name or ID.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/drives/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description:
            'Name for the drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
          examples: ['workspace'],
        }),
      }),
    ),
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
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name to associate the drive with. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          maxSizeBytes: Type.Optional(
            Type.Integer({
              description:
                'Maximum drive size in bytes. Must be a multiple of 4096 bytes. Defaults to 1 TiB when omitted (1 GiB for Hobby). The maximum quota is 16 TiB. Request a quota above 16 TiB at https://vercel.com/help.',
            }),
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
                description: 'Region where the drive is stored. Defaults to iad1.',
                examples: ['iad1'],
                default: 'iad1',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/drives/:name/fork',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'Name of the source drive to fork.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description:
              'Name for the forked drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
            examples: ['workspace-fork'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/snapshots',
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.String({
            description: 'The unique identifier or name of the project to list snapshots for.',
            examples: ['prj_abc123'],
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
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        cursor: Type.Optional(
          Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction for results by creation time.',
            default: 'desc',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        snapshotId: Type.String({
          pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
          maxLength: 33,
          description: 'The unique identifier of the snapshot to retrieve.',
          examples: ['snap_1234567890123456789012345678'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        snapshotId: Type.String({
          pattern: '^(?:snap_[A-Za-z0-9]{28}|vhs_[a-z0-9]{28})$',
          maxLength: 33,
          description: 'The unique identifier of the snapshot to delete.',
          examples: ['snap_1234567890123456789012345678'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions',
    tbValidator(
      'query',
      Type.Object({
        project: Type.Optional(
          Type.String({
            description: 'The unique identifier or name of the project to list sessions for.',
            examples: ['prj_abc123'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 128,
            description:
              'Filter sessions by sandbox name. Only sessions belonging to the specified sandbox are returned.',
            examples: ['my-sandbox'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        cursor: Type.Optional(
          Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction for results by creation time.',
            default: 'desc',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to retrieve.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          description:
            'Name for the sandbox. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
          examples: ['my-sandbox'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description: 'The project ID or name (required when not using OIDC token).',
            examples: ['prj_abc123'],
          }),
        ),
        resume: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sandboxes/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          description: 'The sandbox name to delete.',
          examples: ['my-sandbox'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            maxLength: 128,
            description:
              'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
          }),
        ),
        deleteOrphanSnapshots: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sandboxes/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          description: 'The sandbox to update.',
          examples: ['my-sandbox'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            maxLength: 128,
            description:
              'The project ID that owns the named sandbox. When provided, takes precedence over OIDC project context.',
          }),
        ),
        resume: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          resources: Type.Optional(
            Type.Object(
              {
                vcpus: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      'The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.',
                    examples: [2],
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
          runtime: Type.Optional(
            Type.Union(
              [
                Type.Literal('node22'),
                Type.Literal('node24'),
                Type.Literal('node26'),
                Type.Literal('python3.13'),
              ],
              {
                description:
                  'The runtime environment for the sandbox. Determines the pre-installed language runtimes and tools available.',
                examples: ['node24'],
              },
            ),
          ),
          timeout: Type.Optional(
            Type.Integer({
              minimum: 1000,
              description:
                'Maximum duration in milliseconds that the sandbox can run before being automatically stopped.',
              examples: [300000],
            }),
          ),
          persistent: Type.Optional(
            Type.Boolean({
              description:
                'Whether the sandbox persists its state across restarts via automatic snapshots.',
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
                  'Protect the N most recent snapshots with different expiration/deletion behavior. Set to null to clear.',
              },
            ),
          ),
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
                description:
                  'Drives to mount to the sandbox at the provided path. Replaces the current mounts; an empty object removes them all. Changes take effect when the next session starts.',
              },
            ),
          ),
          networkId: Type.Optional(
            Type.Union([Type.String(), Type.String({ maxLength: 255 })], {
              description:
                'The Connect network id for the target Secure Compute private network. Set to null to remove the sandbox from Secure Compute.',
            }),
          ),
          env: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Default environment variables for the sandbox. Set to empty object to clear.',
              examples: [{ NODE_ENV: 'production', HELLO: 'world' }],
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
          currentSnapshotId: Type.Optional(
            Type.String({
              maxLength: 128,
              description:
                'The snapshot ID to set as the current snapshot. Must be active and belong to the same project.',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), Type.String({ maxLength: 256 }), {
              maxProperties: 5,
              description:
                'Key-value tags to associate with the sandbox. Replaces existing tags. Set to empty object to clear. Maximum 5 tags.',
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
    '/v2/sandboxes/sessions/:sessionId/cmd',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to list commands for.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session in which to execute the command.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          command: Type.String({
            description:
              'The executable or shell command to run. This is the program name without arguments.',
            examples: ['npm'],
          }),
          args: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Arguments to pass to the command. Each argument should be a separate array element.',
              examples: [['install', '--save', 'lodash']],
            }),
          ),
          cwd: Type.Optional(
            Type.String({
              description:
                'The working directory in which to execute the command. Defaults to the sandbox home directory if not specified.',
              examples: ['/home/vercel-sandbox'],
            }),
          ),
          env: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional environment variables to set for this command. These are merged with the sandbox environment.',
              examples: [{ NODE_ENV: 'production', DEBUG: 'true' }],
              default: {},
            }),
          ),
          sudo: Type.Optional(
            Type.Boolean({
              description: 'Execute the command with root (superuser) privileges.',
              default: false,
            }),
          ),
          wait: Type.Optional(
            Type.Boolean({
              description:
                'If true, returns an ND-JSON stream that emits the command status when started and again when finished. Useful for synchronously waiting for command completion.',
              default: false,
            }),
          ),
          logs: Type.Optional(
            Type.Boolean({
              description:
                'If true, stream the logs of the command execution in real-time via ND-JSON. This is only applicable if `wait` is also true.',
              default: false,
            }),
          ),
          timeout: Type.Optional(
            Type.Integer({
              minimum: 100,
              maximum: 18000000,
              description:
                'Maximum duration in milliseconds the command may run before it is killed with SIGKILL, up to 5 hours. Enforced at exec time, independently of `wait`.',
              examples: [30000],
            }),
          ),
          attachStdin: Type.Optional(
            Type.Boolean({
              description:
                'If true, keeps the command stdin open so it can be written to with the stdin endpoint while the command runs. When false, the command reads from an empty stdin.',
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session containing the command.',
          examples: ['sbx_abc123'],
        }),
        cmdId: Type.String({
          description: 'The unique identifier of the command to retrieve.',
          examples: ['cmd_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        wait: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description:
              'If set to "true", the request will block until the command finishes execution and the response will include its exit code. Otherwise, `exitCode` is `null` unless a previous request waited for the command to finish.',
            default: 'false',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/kill',
    tbValidator(
      'param',
      Type.Object({
        cmdId: Type.String({
          description: 'The unique identifier of the command to terminate.',
          examples: ['cmd_abc123'],
        }),
        sessionId: Type.String({
          description: 'The unique identifier of the session containing the command.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          signal: Type.Number({
            description:
              'The POSIX signal number to send to the process. Common values: 15 (SIGTERM) for graceful termination, 9 (SIGKILL) for forced termination.',
            examples: [15],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/stdin',
    tbValidator(
      'param',
      Type.Object({
        cmdId: Type.String({
          description: 'The unique identifier of the command to write to.',
          examples: ['cmd_abc123'],
        }),
        sessionId: Type.String({
          description: 'The unique identifier of the session containing the command.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          data: Type.Optional(
            Type.String({
              maxLength: 1000000,
              description:
                'Base64-encoded bytes to write to the command stdin. The request body is limited to 1 MB, so send at most about 700 KB of data per request.',
              examples: ['aGVsbG8K'],
            }),
          ),
          offset: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'The position in the command stdin where `data` starts. Bytes before the total already written are skipped, so a resent request does not write them twice. Fails with 409 if it is past the bytes written so far. Without it, `data` is appended.',
              examples: [0],
            }),
          ),
          close: Type.Optional(
            Type.Boolean({
              description:
                'If true, closes the command stdin after writing `data`. Use this for commands that wait for end of input.',
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/sessions/:sessionId/cmd/:cmdId/logs',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session containing the command.',
          examples: ['sbx_abc123'],
        }),
        cmdId: Type.String({
          description: 'The unique identifier of the command to stream logs for.',
          examples: ['cmd_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/stop',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to stop.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/extend-timeout',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to extend the timeout for.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          duration: Type.Number({
            minimum: 1000,
            description:
              'The amount of time in milliseconds to add to the current timeout. Must be at least 1000ms (1 second).',
            examples: [300000],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/network-policy',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to update the network policy for.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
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
                Type.String({ description: 'An IP address range in CIDR notation to block.' }),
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
                              { headers: Type.Optional(Type.Record(Type.String(), Type.String())) },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/read',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to read the file from.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          cwd: Type.Optional(
            Type.String({
              description:
                'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
              examples: ['/home/vercel-sandbox'],
            }),
          ),
          path: Type.String({
            description:
              'The path of the file to read. Can be absolute or relative to the working directory.',
            examples: ['dist/agent-output.md'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/mkdir',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to create the directory in.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          cwd: Type.Optional(
            Type.String({
              description:
                'The base directory for resolving relative paths. If not specified, paths are resolved from the sandbox home directory.',
              examples: ['/home/vercel-sandbox'],
            }),
          ),
          path: Type.String({
            description:
              'The path of the directory to create. Can be absolute or relative to the working directory.',
            examples: ['src/components'],
          }),
          recursive: Type.Optional(
            Type.Boolean({
              description:
                'If true, creates parent directories as needed (like `mkdir -p`). If false, fails if parent directories do not exist.',
              default: true,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/fs/write',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to write files to.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-cwd': Type.Optional(
          Type.String({
            description:
              'The target directory where the tarball contents will be extracted. If not specified, files are extracted to the sandbox home directory.',
            examples: ['/home/vercel-sandbox'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/sessions/:sessionId/snapshot',
    tbValidator(
      'param',
      Type.Object({
        sessionId: Type.String({
          description: 'The unique identifier of the session to snapshot.',
          examples: ['sbx_abc123'],
        }),
      }),
    ),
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
          expiration: Type.Optional(
            Type.Union([Type.Any(), Type.Integer()], {
              description:
                'The number of milliseconds after which the snapshot will expire and be deleted. Use 0 for no expiration.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:name/fork',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 128,
          description: 'Name of the source sandbox to fork.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
              description: 'The Connect network id for the target Secure Compute private network.',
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
                'Default snapshot expiration time in milliseconds. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/teams/:teamId/members',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          email: Type.String({
            format: 'email',
            description: 'The email address of the user to invite',
            examples: ['john@example.com'],
          }),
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
                description: 'The role of the user to invite',
                examples: ['VIEWER'],
                default: 'VIEWER',
              },
            ),
          ),
          projects: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  projectId: Type.String({
                    maxLength: 64,
                    description: 'The ID of the project.',
                    examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
                  }),
                  role: Type.Union(
                    [
                      Type.Literal('ADMIN'),
                      Type.Literal('PROJECT_VIEWER'),
                      Type.Literal('PROJECT_DEVELOPER'),
                      Type.Literal('PROJECT_GUEST'),
                    ],
                    {
                      description: 'Sets the project roles for the invited user',
                      examples: ['ADMIN'],
                    },
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          avatar: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[0-9a-f]+$',
                maxLength: 40,
                description: 'The hash value of an uploaded image, or `null` to clear the avatar.',
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.String({
              maxLength: 140,
              description:
                'A short text that describes the team. Set to an empty string to clear the description. Omit to keep the current description.',
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
          emailDomain: Type.Optional(
            Type.Union([Type.String({ examples: ['example.com'] }), Type.Null()]),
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
                      Type.Union([
                        Type.Literal('OWNER'),
                        Type.Literal('MEMBER'),
                        Type.Literal('DEVELOPER'),
                        Type.Literal('SECURITY'),
                        Type.Literal('BILLING'),
                        Type.Literal('VIEWER'),
                        Type.Literal('VIEWER_FOR_PLUS'),
                        Type.Literal('CONTRIBUTOR'),
                      ]),
                      Type.Object(
                        { accessGroupId: Type.String({ pattern: '^ag_[A-z0-9_ -]+$' }) },
                        { additionalProperties: false },
                      ),
                    ]),
                    { description: 'Directory groups to role or access group mappings.' },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          slug: Type.Optional(
            Type.String({ description: 'A new slug for the team.', examples: ['my-team'] }),
          ),
          enablePreviewFeedback: Type.Optional(
            Type.String({
              description: 'Enable preview toolbar: one of on, off or default.',
              examples: ['on'],
            }),
          ),
          enableProductionFeedback: Type.Optional(
            Type.String({
              description: 'Enable production toolbar: one of on, off or default.',
              examples: ['on'],
            }),
          ),
          sensitiveEnvironmentVariablePolicy: Type.Optional(
            Type.String({
              description: 'Sensitive environment variable policy: one of on, off or default.',
              examples: ['on'],
            }),
          ),
          disjunctiveProductionSecretPolicy: Type.Optional(
            Type.String({
              description:
                'Require production secrets to be in their own environment group: one of on, off or default.',
              examples: ['on'],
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
          hideIpAddresses: Type.Optional(
            Type.Boolean({
              description: 'Display or hide IP addresses in Monitoring queries.',
              examples: [false],
            }),
          ),
          hideIpAddressesInLogDrains: Type.Optional(
            Type.Boolean({
              description: 'Display or hide IP addresses in Log Drains.',
              examples: [false],
            }),
          ),
          dpAccessRequestsMode: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('email-domain')], {
              description: 'Controls who can request access to protected deployments.',
              examples: ['none'],
            }),
          ),
          requireVerifiedCommits: Type.Optional(
            Type.Boolean({
              description:
                'When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created.',
              examples: [true],
            }),
          ),
          disableRepositoryDispatchEvents: Type.Optional(
            Type.Boolean({
              description:
                'Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting.',
              examples: [false],
            }),
          ),
          defaultDeploymentProtection: Type.Optional(
            Type.Object(
              {
                passwordProtection: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        deploymentType: Type.Union(
                          [
                            Type.Literal('all'),
                            Type.Literal('preview'),
                            Type.Literal('prod_deployment_urls_and_all_previews'),
                            Type.Literal('all_except_custom_domains'),
                          ],
                          {
                            description:
                              'Specify if the password will apply to every Deployment Target or just Preview',
                          },
                        ),
                        password: Type.Optional(
                          Type.Union([
                            Type.String({
                              maxLength: 72,
                              description:
                                'The password that will be used to protect Project Deployments',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'Allows to protect project deployments with a password',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                ssoProtection: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        deploymentType: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('all'),
                              Type.Literal('preview'),
                              Type.Literal('prod_deployment_urls_and_all_previews'),
                              Type.Literal('all_except_custom_domains'),
                            ],
                            {
                              description:
                                'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                              default: 'preview',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                additionalProperties: false,
                description: 'Default deployment protection settings for new projects.',
              },
            ),
          ),
          defaultPassport: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  connectorId: Type.String(),
                  deploymentType: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('all'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                        Type.Literal('all_except_custom_domains'),
                      ],
                      { default: 'all' },
                    ),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Default Passport configuration for new projects.',
                },
              ),
              Type.Null(),
            ]),
          ),
          defaultExpirationSettings: Type.Optional(
            Type.Object(
              {
                expiration: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('3y'),
                      Type.Literal('2y'),
                      Type.Literal('1y'),
                      Type.Literal('6m'),
                      Type.Literal('3m'),
                      Type.Literal('2m'),
                      Type.Literal('1m'),
                      Type.Literal('2w'),
                      Type.Literal('1w'),
                      Type.Literal('1d'),
                      Type.Literal('unlimited'),
                    ],
                    {
                      description: 'The time period to keep non-production deployments for',
                      examples: ['1y'],
                    },
                  ),
                ),
                expirationProduction: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('3y'),
                      Type.Literal('2y'),
                      Type.Literal('1y'),
                      Type.Literal('6m'),
                      Type.Literal('3m'),
                      Type.Literal('2m'),
                      Type.Literal('1m'),
                      Type.Literal('2w'),
                      Type.Literal('1w'),
                      Type.Literal('1d'),
                      Type.Literal('unlimited'),
                    ],
                    {
                      description: 'The time period to keep production deployments for',
                      examples: ['1y'],
                    },
                  ),
                ),
                expirationCanceled: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('1y'),
                      Type.Literal('6m'),
                      Type.Literal('3m'),
                      Type.Literal('2m'),
                      Type.Literal('1m'),
                      Type.Literal('2w'),
                      Type.Literal('1w'),
                      Type.Literal('1d'),
                      Type.Literal('unlimited'),
                    ],
                    {
                      description: 'The time period to keep canceled deployments for',
                      examples: ['1y'],
                    },
                  ),
                ),
                expirationErrored: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('1y'),
                      Type.Literal('6m'),
                      Type.Literal('3m'),
                      Type.Literal('2m'),
                      Type.Literal('1m'),
                      Type.Literal('2w'),
                      Type.Literal('1w'),
                      Type.Literal('1d'),
                      Type.Literal('unlimited'),
                    ],
                    {
                      description: 'The time period to keep errored deployments for',
                      examples: ['1y'],
                    },
                  ),
                ),
                keepCurrentRetention: Type.Optional(
                  Type.Boolean({
                    description:
                      'When true, opts a Pro team out of the upcoming deployment-storage retention reduce. Does not change expiration settings. Unmetered teams also require acknowledgeStorageBilling.',
                  }),
                ),
                acknowledgeStorageBilling: Type.Optional(
                  Type.Boolean({
                    description:
                      'Required with keepCurrentRetention for unmetered Pro teams; acknowledges that keeping current retention will incur storage billing on a later date.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          deploymentPolicy: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  gitSources: Type.Optional(
                    Type.Union([
                      Type.Array(
                        Type.Object(
                          {
                            enabled: Type.Boolean(),
                            environments: Type.Array(
                              Type.Union([
                                Type.Object(
                                  {
                                    type: Type.Literal('system'),
                                    target: Type.Union([
                                      Type.Literal('production'),
                                      Type.Literal('preview'),
                                    ]),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  { type: Type.Literal('custom'), environmentId: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ]),
                            ),
                            sources: Type.Array(
                              Type.Union([
                                Type.Object(
                                  {
                                    provider: Type.Union([
                                      Type.Literal('github'),
                                      Type.Literal('bitbucket'),
                                    ]),
                                    org: Type.String(),
                                    repo: Type.Optional(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  {
                                    provider: Type.Literal('gitlab'),
                                    namespace: Type.String(),
                                    project: Type.Optional(Type.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      Type.String(),
                    ]),
                  ),
                  deploymentSources: Type.Optional(
                    Type.Union([
                      Type.Array(
                        Type.Object(
                          {
                            enabled: Type.Boolean(),
                            environments: Type.Array(
                              Type.Union([
                                Type.Object(
                                  {
                                    type: Type.Literal('system'),
                                    target: Type.Union([
                                      Type.Literal('production'),
                                      Type.Literal('preview'),
                                    ]),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  { type: Type.Literal('custom'), environmentId: Type.String() },
                                  { additionalProperties: false },
                                ),
                              ]),
                            ),
                            sources: Type.Array(
                              Type.Union([
                                Type.Literal('git'),
                                Type.Literal('cli'),
                                Type.Literal('rest-api'),
                                Type.Literal('deploy-hook'),
                                Type.Literal('integration'),
                                Type.Literal('v0'),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      Type.String(),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Composable deployment-time policy. Each rule type holds a list of rules, one per environment scope.',
                },
              ),
              Type.String(),
            ]),
          ),
          strictDeploymentProtectionSettings: Type.Optional(
            Type.Object(
              {
                enabled: Type.Boolean({
                  description: 'Enable or disable strict deployment protection settings.',
                  examples: [true],
                }),
              },
              {
                additionalProperties: false,
                description:
                  'When enabled, deployment protection settings require stricter permissions (owner-only).',
              },
            ),
          ),
          strictShareableLinks: Type.Optional(
            Type.Object(
              {
                enabled: Type.Boolean({
                  description: 'Enable or disable requiring Owner role to create shareable links.',
                  examples: [true],
                }),
              },
              {
                additionalProperties: false,
                description: 'When enabled, creating shareable links requires Owner role.',
              },
            ),
          ),
          strictPasswordProtectionSettings: Type.Optional(
            Type.Object(
              {
                enabled: Type.Boolean({
                  description:
                    'Enable or disable requiring Owner role to change project password protection.',
                  examples: [true],
                }),
              },
              {
                additionalProperties: false,
                description:
                  'When enabled, adding, changing, or removing project password protection requires Owner role.',
              },
            ),
          ),
          strictConnectors: Type.Optional(
            Type.Object(
              {
                enabled: Type.Boolean({
                  description: 'Enable or disable requiring Owner role to manage connectors.',
                  examples: [true],
                }),
              },
              {
                additionalProperties: false,
                description: 'When enabled, creating and managing connectors requires Owner role.',
              },
            ),
          ),
          nsnbConfig: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  preference: Type.Union(
                    [
                      Type.Literal('auto-approval'),
                      Type.Literal('manual-approval'),
                      Type.Literal('block'),
                    ],
                    { description: 'The NSNB preference for the team.' },
                  ),
                },
                { additionalProperties: false, description: 'NSNB configuration for the team.' },
              ),
              Type.String(),
            ]),
          ),
          defaultProjectJobs: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  lint: Type.Optional(
                    Type.Object(
                      { targets: Type.Array(Type.String()) },
                      { additionalProperties: false },
                    ),
                  ),
                  typecheck: Type.Optional(
                    Type.Object(
                      { targets: Type.Array(Type.String()) },
                      { additionalProperties: false },
                    ),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Default job configuration applied to new projects created in this team.',
                },
              ),
              Type.String(),
            ]),
          ),
          resourceConfig: Type.Optional(
            Type.Object(
              {
                buildMachine: Type.Optional(
                  Type.Object(
                    {
                      default: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('basic'),
                            Type.Literal('enhanced'),
                            Type.Literal('turbo'),
                            Type.Literal('standard'),
                            Type.Literal('elastic'),
                          ],
                          {
                            description:
                              'Default build machine type for new builds: standard, enhanced, turbo, or elastic.',
                            examples: ['standard'],
                          },
                        ),
                      ),
                    },
                    { additionalProperties: false, description: 'Build machine configuration.' },
                  ),
                ),
              },
              { additionalProperties: false, description: 'Resource configuration for the team.' },
            ),
          ),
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
  .post(
    '/v2/files',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
  .get('/v2/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        digest: Type.String({
          pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
          maxLength: 255,
          description: 'Content-addressable digest (algorithm:hex).',
          examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        digest: Type.String({
          pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
          maxLength: 255,
          description: 'Content-addressable digest (algorithm:hex).',
          examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/:digest',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        digest: Type.String({
          pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
          maxLength: 255,
          description: 'Content-addressable digest (algorithm:hex).',
          examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        uuid: Type.String({
          pattern: '^[a-f0-9]{40}$',
          maxLength: 40,
          description: 'Blob upload session identifier.',
          examples: ['0123456789abcdef0123456789abcdef01234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        uuid: Type.String({
          pattern: '^[a-f0-9]{40}$',
          maxLength: 40,
          description: 'Blob upload session identifier.',
          examples: ['0123456789abcdef0123456789abcdef01234567'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        digest: Type.String({
          pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
          maxLength: 255,
          description: 'Content-addressable digest (algorithm:hex).',
          examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        uuid: Type.String({
          pattern: '^[a-f0-9]{40}$',
          maxLength: 40,
          description: 'Blob upload session identifier.',
          examples: ['0123456789abcdef0123456789abcdef01234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/:uuid',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        uuid: Type.String({
          pattern: '^[a-f0-9]{40}$',
          maxLength: 40,
          description: 'Blob upload session identifier.',
          examples: ['0123456789abcdef0123456789abcdef01234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:teamSlug/:projectSlug/:repositoryName/blobs/uploads/',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mount: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
            maxLength: 255,
            description: 'Digest of the blob to mount from another repository.',
          }),
        ),
        from: Type.Optional(
          Type.String({
            pattern:
              '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?\\\\/[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?\\\\/[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Source repository to mount the blob from.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        reference: Type.String({
          pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
          maxLength: 255,
          description: 'Manifest reference: a tag or digest.',
          examples: ['latest'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        reference: Type.String({
          pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
          maxLength: 255,
          description: 'Manifest reference: a tag or digest.',
          examples: ['latest'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        reference: Type.String({
          pattern: '^[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+$',
          maxLength: 255,
          description: 'Content-addressable digest (algorithm:hex).',
          examples: ['sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/:teamSlug/:projectSlug/:repositoryName/manifests/:reference',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
        reference: Type.String({
          pattern: '^(?:[a-zA-Z0-9_][a-zA-Z0-9._-]{0,127}|[A-Za-z0-9_+.-]+:[A-Fa-f0-9]+)$',
          maxLength: 255,
          description: 'Manifest reference: a tag or digest.',
          examples: ['latest'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:teamSlug/:projectSlug/:repositoryName/tags/list',
    tbValidator(
      'param',
      Type.Object({
        teamSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository team slug component.',
          examples: ['team-slug'],
        }),
        projectSlug: Type.String({
          pattern: '^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$',
          maxLength: 255,
          description: 'Single Docker repository project slug component.',
          examples: ['project-slug'],
        }),
        repositoryName: Type.String({
          pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
          maxLength: 255,
          description: 'Single Docker repository name component.',
          examples: ['nginx'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        n: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'Opaque pagination cursor returned by a previous list response.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vercel-ci/invocations',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Optional(
          Type.Union(
            [
              Type.Literal('github'),
              Type.Literal('gitlab'),
              Type.Literal('bitbucket'),
              Type.Literal('vercel'),
              Type.Literal('cursor-origin'),
            ],
            { description: 'Repository provider (e.g., \\"github\\").' },
          ),
        ),
        repository: Type.Optional(
          Type.String({ description: 'Repository slug (e.g., \\"vercel/next.js\\").' }),
        ),
        branchName: Type.Optional(Type.String({ description: 'Branch name (e.g., \\"main\\").' })),
        snapshot: Type.Optional(Type.String({ description: 'Snapshot/commit hash.' })),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('new'),
              Type.Literal('awaiting_admission'),
              Type.Literal('awaiting_approval'),
              Type.Literal('skipped'),
              Type.Literal('bootstrapping'),
              Type.Literal('bootstrapping_failed'),
              Type.Literal('snapshotted'),
              Type.Literal('sandbox_named'),
              Type.Literal('jobs_on_hive_clone_dispatched'),
              Type.Literal('jobs_on_hive_dispatched'),
              Type.Literal('jobs_on_hive_completed'),
              Type.Literal('jobs_on_hive_failed'),
              Type.Literal('awaiting_jobs'),
              Type.Literal('completed'),
            ]),
            { minItems: 1 },
          ),
        ),
        conclusion: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('succeeded'),
              Type.Literal('failed'),
              Type.Literal('skipped'),
            ]),
            { minItems: 1 },
          ),
        ),
        source: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('vercel-ci'), Type.Literal('vercel-native-checks')]),
            { minItems: 1 },
          ),
        ),
        authorGitHubId: Type.Optional(Type.String()),
        author: Type.Optional(Type.String({ description: 'GitHub author login.' })),
        createdAfter: Type.Optional(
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
        createdBefore: Type.Optional(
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
        cursor: Type.Optional(
          Type.String({ description: 'Pagination cursor from a previous response.' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vercel-ci/branches',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ maxLength: 100 })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String()], {
          description: 'The deployment or alias ID or URL to assign from',
          examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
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
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
