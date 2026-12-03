import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    sValidator(
      'param',
      v.object({
        aliasId: v.pipe(
          v.union([v.string()]),
          v.description('The ID or alias that will be removed'),
          v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    sValidator(
      'param',
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        direction: v.pipe(
          v.optional(v.picklist(['backward', 'forward']), 'forward'),
          v.description('Order of the returned events based on the timestamp.'),
          v.metadata({ examples: ['backward'] }),
        ),
        follow: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.description('When enabled, this endpoint will return live events as they happen.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Deployment build ID.'),
            v.metadata({ examples: ['bld_cotnkcr76'] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when build logs should be pulled from.'),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp for when the build logs should be pulled up until.'),
            v.metadata({ examples: [1540106318643] }),
          ),
        ),
        statusCode: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
            v.description('HTTP status code range to filter events by.'),
            v.metadata({ examples: ['5xx'] }),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        builds: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        teamId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.union([v.string()]),
          v.description('The ID of the deployment the aliases should be listed for'),
          v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.string(),
            v.description('The alias we want to assign to the deployment defined in the URL'),
            v.metadata({ examples: ['my-alias.vercel.app'] }),
          ),
          redirect: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    sValidator(
      'param',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain used to create the DNS record.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('A'), v.description('Must be of type `A`.')),
          value: v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('The record value must be a valid IPv4 address.'),
            v.metadata({ examples: ['192.0.2.42'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('AAAA'), v.description('Must be of type `AAAA`.')),
          value: v.pipe(
            v.pipe(v.string(), v.ipv6()),
            v.description('An AAAA record pointing to an IPv6 address.'),
            v.metadata({ examples: ['2001:DB8::42'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('ALIAS'), v.description('Must be of type `ALIAS`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
            ),
            v.metadata({ examples: ['cname.vercel-dns.com'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('CAA'), v.description('Must be of type `CAA`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
            ),
            v.metadata({ examples: ['0 issue \\"letsencrypt.org\\"'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('CNAME'), v.description('Must be of type `CNAME`.')),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description('A CNAME record mapping to another domain name.'),
              v.metadata({ examples: ['cname.vercel-dns.com'] }),
            ),
          ),
        }),
        v.strictObject({
          mxPriority: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
            v.metadata({ examples: [10] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('MX'), v.description('Must be of type `MX`.')),
          value: v.pipe(
            v.string(),
            v.description(
              'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
            ),
            v.metadata({ examples: ['10 mail.example.com.'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
          ),
          srv: v.strictObject({
            port: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [5000] }),
              ),
              v.null(),
            ]),
            priority: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [10] }),
              ),
              v.null(),
            ]),
            target: v.optional(v.pipe(v.string(), v.metadata({ examples: ['host.example.com'] }))),
            weight: v.union([
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
                v.metadata({ examples: [10] }),
              ),
              v.null(),
            ]),
          }),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('SRV'), v.description('Must be of type `SRV`.')),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name or an empty string for the root domain.'),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('TXT'), v.description('Must be of type `TXT`.')),
          value: v.pipe(
            v.string(),
            v.description('A TXT record containing arbitrary text.'),
            v.metadata({ examples: ['hello'] }),
          ),
        }),
        v.strictObject({
          name: v.pipe(
            v.string(),
            v.description('A subdomain name.'),
            v.metadata({ examples: ['subdomain'] }),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
              v.description(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              v.metadata({ examples: [60] }),
            ),
          ),
          type: v.pipe(v.literal('NS'), v.description('Must be of type `NS`.')),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description('An NS domain value.'),
              v.metadata({ examples: ['ns1.example.com'] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    sValidator(
      'param',
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        recordId: v.pipe(v.string(), v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] })),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'content-length': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The file size in bytes'),
          ),
          'x-vercel-digest': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('The file SHA1 used to check the integrity'),
          ),
          'x-now-digest': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('The file SHA1 used to check the integrity'),
            v.metadata({ deprecated: true }),
          ),
          'x-now-size': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The file size as an alternative to `Content-Length`'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.optional(
          v.pipe(
            v.picklist(['json', 'ndjson', 'syslog']),
            v.description('The delivery log format'),
            v.metadata({ examples: ['json'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
          v.description('The name of the log drain'),
          v.metadata({ examples: ['My first log drain'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
            v.description(
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            ),
            v.metadata({ examples: ['a1Xsfd325fXcs'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(https?|syslog\\+tls|syslog):\/\//)),
          v.description(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
          v.metadata({ examples: ['https://example.com/log-drain'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/secrets/:idOrName',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The name or the unique identifier to which the secret belongs to.'),
          v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/secrets/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        decryptable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the secret value can be decrypted after it has been created.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the secret (max 100 characters).'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Associate a secret to a project.'),
            v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the new secret.'),
          v.metadata({ examples: ['some secret value'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/secrets/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('The name of the new secret.'),
          v.metadata({ examples: ['my-api-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of Teams which may be returned.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp (in milliseconds) to only include Teams created until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('query', v.partial(v.object({ slug: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          avatar: v.pipe(v.string(), v.description('The hash value of an uploaded image.')),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(140)),
            v.description('A short text that describes the team.'),
            v.metadata({
              examples: ['Our mission is to make cloud computing accessible to everyone'],
            }),
          ),
          emailDomain: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['example.com'] })),
          enablePreviewFeedback: v.pipe(
            v.string(),
            v.description('Enable preview comments: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
          migrateExistingEnvVariablesToSensitive: v.pipe(
            v.boolean(),
            v.description(
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the team.'),
            v.metadata({ examples: ['My Team'] }),
          ),
          previewDeploymentSuffix: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description('Suffix that will be used for all preview deployments.'),
            v.metadata({ examples: ['example.dev'] }),
          ),
          regenerateInviteCode: v.pipe(
            v.boolean(),
            v.description('Create a new invite code and replace the current one.'),
            v.metadata({ examples: [true] }),
          ),
          remoteCaching: v.pipe(
            v.partial(
              v.strictObject({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable remote caching for the team.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Whether or not remote caching is enabled for the team'),
          ),
          saml: v.partial(
            v.strictObject({
              enforced: v.pipe(
                v.boolean(),
                v.description('Require that members of the team use SAML Single Sign-On.'),
                v.metadata({ examples: [true] }),
              ),
              roles: v.record(
                v.string(),
                v.picklist(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']),
              ),
            }),
          ),
          sensitiveEnvironmentVariablePolicy: v.pipe(
            v.string(),
            v.description('Sensitive environment variable policy: one of on, off or default.'),
            v.metadata({ examples: ['on'] }),
          ),
          slug: v.pipe(
            v.string(),
            v.description('A new slug for the team.'),
            v.metadata({ examples: ['my-team'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/members',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit how many teams should be returned'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added since then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Timestamp in milliseconds to only include members added until then.'),
            v.metadata({ examples: [1540095775951] }),
          ),
          search: v.pipe(
            v.string(),
            v.description('Search team members by their name, username, and email.'),
          ),
          role: v.pipe(
            v.picklist(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER']),
            v.description('Only return members with the specified team role.'),
            v.metadata({ examples: ['OWNER'] }),
          ),
          excludeProject: v.pipe(
            v.string(),
            v.description('Exclude members who belong to the specified project.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
