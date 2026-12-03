import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    sValidator(
      'param',
      type({ aliasId: type('string').describe('The ID or alias that will be removed') }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    sValidator(
      'param',
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'direction?': type("'backward' | 'forward'").describe(
          'Order of the returned events based on the timestamp.',
        ),
        'follow?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1')
          .describe('When enabled, this endpoint will return live events as they happen.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Maximum number of events to return. Provide `-1` to return all available logs.',
          ),
        'name?': type('string').describe('Deployment build ID.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when build logs should be pulled from.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp for when the build logs should be pulled up until.'),
        'statusCode?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('HTTP status code range to filter events by.'),
        'delimiter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'builds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('0 | 1'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'alias?': type('string').describe(
          'The alias we want to assign to the deployment defined in the URL',
        ),
        'redirect?': type('string | null').describe(
          'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    sValidator(
      'param',
      type({ domain: type('string').describe('The domain used to create the DNS record.') }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        name: type('string').describe(
                          'A subdomain name or an empty string for the root domain.',
                        ),
                        'ttl?': type('number >= 60 & number <= 2147483647').describe(
                          'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                        ),
                        type: type("'A'").describe('Must be of type `A`.'),
                        value: type('string.ip.v4').describe(
                          'The record value must be a valid IPv4 address.',
                        ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        name: type('string').describe(
                          'A subdomain name or an empty string for the root domain.',
                        ),
                        'ttl?': type('number >= 60 & number <= 2147483647').describe(
                          'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                        ),
                        type: type("'AAAA'").describe('Must be of type `AAAA`.'),
                        value: type('string.ip.v6').describe(
                          'An AAAA record pointing to an IPv6 address.',
                        ),
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      name: type('string').describe(
                        'A subdomain name or an empty string for the root domain.',
                      ),
                      'ttl?': type('number >= 60 & number <= 2147483647').describe(
                        'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                      ),
                      type: type("'ALIAS'").describe('Must be of type `ALIAS`.'),
                      value: type('string').describe(
                        'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
                      ),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    name: type('string').describe(
                      'A subdomain name or an empty string for the root domain.',
                    ),
                    'ttl?': type('number >= 60 & number <= 2147483647').describe(
                      'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                    ),
                    type: type("'CAA'").describe('Must be of type `CAA`.'),
                    value: type('string').describe(
                      'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
                    ),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  name: type('string').describe(
                    'A subdomain name or an empty string for the root domain.',
                  ),
                  'ttl?': type('number >= 60 & number <= 2147483647').describe(
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  ),
                  type: type("'CNAME'").describe('Must be of type `CNAME`.'),
                  'value?': type('string').describe(
                    'A CNAME record mapping to another domain name.',
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                mxPriority: 'number >= 0 & number <= 65535',
                name: type('string').describe(
                  'A subdomain name or an empty string for the root domain.',
                ),
                'ttl?': type('number >= 60 & number <= 2147483647').describe(
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                ),
                type: type("'MX'").describe('Must be of type `MX`.'),
                value: type('string').describe(
                  'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              name: type('string').describe(
                'A subdomain name or an empty string for the root domain.',
              ),
              srv: type({
                port: 'number >= 0 & number <= 65535 | null',
                priority: 'number >= 0 & number <= 65535 | null',
                'target?': 'string',
                weight: 'number >= 0 & number <= 65535 | null',
                '+': 'reject',
              }),
              'ttl?': type('number >= 60 & number <= 2147483647').describe(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              type: type("'SRV'").describe('Must be of type `SRV`.'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            name: type('string').describe(
              'A subdomain name or an empty string for the root domain.',
            ),
            'ttl?': type('number >= 60 & number <= 2147483647').describe(
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
            ),
            type: type("'TXT'").describe('Must be of type `TXT`.'),
            value: type('string').describe('A TXT record containing arbitrary text.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          name: type('string').describe('A subdomain name.'),
          'ttl?': type('number >= 60 & number <= 2147483647').describe(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          type: type("'NS'").describe('Must be of type `NS`.'),
          'value?': type('string').describe('An NS domain value.'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    sValidator('param', type({ domain: 'string', recordId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'header',
      type({
        'content-length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The file size in bytes'),
        'x-vercel-digest?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The file SHA1 used to check the integrity'),
        'x-now-digest?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The file SHA1 used to check the integrity'),
        'x-now-size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The file size as an alternative to `Content-Length`'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/log-drains', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/log-drains',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        name: type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the log drain'),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        'secret?': type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'A secret to sign log drain notification headers so a consumer can verify their authenticity',
          ),
        'sources?': type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(https?|syslog\\+tls|syslog):\/\//)
          .describe(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/secrets/:idOrName',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe(
          'The name or the unique identifier to which the secret belongs to.',
        ),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/secrets/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'decryptable?': type('boolean').describe(
          'Whether the secret value can be decrypted after it has been created.',
        ),
        name: type('string').describe('The name of the secret (max 100 characters).'),
        'projectId?': type('string').describe('Associate a secret to a project.'),
        value: type('string').describe('The value of the new secret.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/secrets/:name',
    sValidator('param', type({ name: type('string').describe('The name of the secret.') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({ name: type('string').describe('The name of the new secret.'), '+': 'reject' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of Teams which may be returned.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp (in milliseconds) to only include Teams created until then.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('query', type({ 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        'avatar?': type('string').describe('The hash value of an uploaded image.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('A short text that describes the team.'),
        'emailDomain?': 'string | null',
        'enablePreviewFeedback?': type('string').describe(
          'Enable preview comments: one of on, off or default.',
        ),
        'migrateExistingEnvVariablesToSensitive?': type('boolean').describe(
          'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the team.'),
        'previewDeploymentSuffix?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('Suffix that will be used for all preview deployments.'),
        'regenerateInviteCode?': type('boolean').describe(
          'Create a new invite code and replace the current one.',
        ),
        'remoteCaching?': type({
          'enabled?': type('boolean').describe('Enable or disable remote caching for the team.'),
          '+': 'reject',
        }).describe('Whether or not remote caching is enabled for the team'),
        'saml?': type({
          'enforced?': type('boolean').describe(
            'Require that members of the team use SAML Single Sign-On.',
          ),
          'roles?': type({ '[string]': "'OWNER' | 'MEMBER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'" }),
          '+': 'reject',
        }),
        'sensitiveEnvironmentVariablePolicy?': type('string').describe(
          'Sensitive environment variable policy: one of on, off or default.',
        ),
        'slug?': type('string').describe('A new slug for the team.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/members',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit how many teams should be returned'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added since then.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Timestamp in milliseconds to only include members added until then.'),
        'search?': type('string').describe(
          'Search team members by their name, username, and email.',
        ),
        'role?': type("'OWNER' | 'MEMBER' | 'DEVELOPER' | 'VIEWER'").describe(
          'Only return members with the specified team role.',
        ),
        'excludeProject?': type('string').describe(
          'Exclude members who belong to the specified project.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
