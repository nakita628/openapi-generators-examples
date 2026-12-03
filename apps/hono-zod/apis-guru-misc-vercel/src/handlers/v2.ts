import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    sValidator(
      'param',
      z.object({
        aliasId: z
          .union([z.string()])
          .meta({
            description: 'The ID or alias that will be removed',
            examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    sValidator(
      'param',
      z.object({
        idOrUrl: z
          .string()
          .meta({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['backward', 'forward'])
          .default('forward')
          .meta({
            description: 'Order of the returned events based on the timestamp.',
            examples: ['backward'],
          })
          .exactOptional(),
        follow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({
            description: 'When enabled, this endpoint will return live events as they happen.',
            examples: [1],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Maximum number of events to return. Provide `-1` to return all available logs.',
            examples: [100],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Deployment build ID.', examples: ['bld_cotnkcr76'] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp for when build logs should be pulled from.',
            examples: [1540095775941],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp for when the build logs should be pulled up until.',
            examples: [1540106318643],
          })
          .exactOptional(),
        statusCode: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .meta({ description: 'HTTP status code range to filter events by.', examples: ['5xx'] })
          .exactOptional(),
        delimiter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        builds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/deployments/:id/aliases',
    sValidator(
      'param',
      z.object({
        id: z
          .union([z.string()])
          .meta({
            description: 'The ID of the deployment the aliases should be listed for',
            examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        alias: z
          .string()
          .meta({
            description: 'The alias we want to assign to the deployment defined in the URL',
            examples: ['my-alias.vercel.app'],
          })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({
            description:
              'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
            examples: [null],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domains/:domain/records',
    sValidator(
      'param',
      z.object({
        domain: z
          .string()
          .meta({
            description: 'The domain used to create the DNS record.',
            examples: ['example.com'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.union([
        z.strictObject({
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('A').meta({ description: 'Must be of type `A`.' }),
          value: z
            .ipv4()
            .meta({
              description: 'The record value must be a valid IPv4 address.',
              examples: ['192.0.2.42'],
            }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('AAAA').meta({ description: 'Must be of type `AAAA`.' }),
          value: z
            .ipv6()
            .meta({
              description: 'An AAAA record pointing to an IPv6 address.',
              examples: ['2001:DB8::42'],
            }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('ALIAS').meta({ description: 'Must be of type `ALIAS`.' }),
          value: z
            .string()
            .meta({
              description:
                'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
              examples: ['cname.vercel-dns.com'],
            }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('CAA').meta({ description: 'Must be of type `CAA`.' }),
          value: z
            .string()
            .meta({
              description:
                'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
              examples: ['0 issue \\"letsencrypt.org\\"'],
            }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('CNAME').meta({ description: 'Must be of type `CNAME`.' }),
          value: z
            .string()
            .meta({
              description: 'A CNAME record mapping to another domain name.',
              examples: ['cname.vercel-dns.com'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          mxPriority: z
            .number()
            .min(0)
            .max(65535)
            .meta({ examples: [10] }),
          name: z
            .string()
            .meta({
              description: 'A subdomain name or an empty string for the root domain.',
              examples: ['subdomain'],
            }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('MX').meta({ description: 'Must be of type `MX`.' }),
          value: z
            .string()
            .meta({
              description:
                'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
              examples: ['10 mail.example.com.'],
            }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({ description: 'A subdomain name or an empty string for the root domain.' }),
          srv: z.strictObject({
            port: z.union([
              z
                .number()
                .min(0)
                .max(65535)
                .meta({ examples: [5000] }),
              z.null(),
            ]),
            priority: z.union([
              z
                .number()
                .min(0)
                .max(65535)
                .meta({ examples: [10] }),
              z.null(),
            ]),
            target: z
              .string()
              .meta({ examples: ['host.example.com'] })
              .exactOptional(),
            weight: z.union([
              z
                .number()
                .min(0)
                .max(65535)
                .meta({ examples: [10] }),
              z.null(),
            ]),
          }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('SRV').meta({ description: 'Must be of type `SRV`.' }),
        }),
        z.strictObject({
          name: z
            .string()
            .meta({ description: 'A subdomain name or an empty string for the root domain.' }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('TXT').meta({ description: 'Must be of type `TXT`.' }),
          value: z
            .string()
            .meta({ description: 'A TXT record containing arbitrary text.', examples: ['hello'] }),
        }),
        z.strictObject({
          name: z.string().meta({ description: 'A subdomain name.', examples: ['subdomain'] }),
          ttl: z
            .number()
            .min(60)
            .max(2147483647)
            .meta({
              description:
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              examples: [60],
            })
            .exactOptional(),
          type: z.literal('NS').meta({ description: 'Must be of type `NS`.' }),
          value: z
            .string()
            .meta({ description: 'An NS domain value.', examples: ['ns1.example.com'] })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    sValidator(
      'param',
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        recordId: z.string().meta({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'The file size in bytes' })
          .exactOptional(),
        'x-vercel-digest': z
          .string()
          .max(40)
          .meta({ description: 'The file SHA1 used to check the integrity' })
          .exactOptional(),
        'x-now-digest': z
          .string()
          .max(40)
          .meta({ description: 'The file SHA1 used to check the integrity', deprecated: true })
          .exactOptional(),
        'x-now-size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The file size as an alternative to `Content-Length`',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/log-drains',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/log-drains',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson', 'syslog'])
          .meta({ description: 'The delivery log format', examples: ['json'] })
          .exactOptional(),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({ description: 'The name of the log drain', examples: ['My first log drain'] }),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        secret: z
          .string()
          .regex(/^[A-z0-9_ -]+$/)
          .max(100)
          .meta({
            description:
              'A secret to sign log drain notification headers so a consumer can verify their authenticity',
            examples: ['a1Xsfd325fXcs'],
          })
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        url: z
          .url()
          .regex(/^(https?|syslog\\+tls|syslog):\/\//)
          .meta({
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
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The name or the unique identifier to which the secret belongs to.',
            examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/secrets/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        decryptable: z
          .boolean()
          .meta({
            description: 'Whether the secret value can be decrypted after it has been created.',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the secret (max 100 characters).',
            examples: ['my-api-key'],
          }),
        projectId: z
          .string()
          .meta({
            description: 'Associate a secret to a project.',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
            deprecated: true,
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'The value of the new secret.', examples: ['some secret value'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/secrets/:name',
    sValidator(
      'param',
      z.object({
        name: z.string().meta({ description: 'The name of the secret.', examples: ['my-api-key'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .meta({ description: 'The name of the new secret.', examples: ['my-api-key'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of Teams which may be returned.', examples: [20] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp (in milliseconds) to only include Teams created until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('query', z.object({ slug: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/teams/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        avatar: z
          .string()
          .meta({ description: 'The hash value of an uploaded image.' })
          .exactOptional(),
        description: z
          .string()
          .max(140)
          .meta({
            description: 'A short text that describes the team.',
            examples: ['Our mission is to make cloud computing accessible to everyone'],
          })
          .exactOptional(),
        emailDomain: z
          .string()
          .nullable()
          .meta({ examples: ['example.com'] })
          .exactOptional(),
        enablePreviewFeedback: z
          .string()
          .meta({
            description: 'Enable preview comments: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        migrateExistingEnvVariablesToSensitive: z
          .boolean()
          .meta({
            description:
              'Runs a task that migrates all existing environment variables to sensitive environment variables.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the team.', examples: ['My Team'] })
          .exactOptional(),
        previewDeploymentSuffix: z
          .hostname()
          .nullable()
          .meta({
            description: 'Suffix that will be used for all preview deployments.',
            examples: ['example.dev'],
          })
          .exactOptional(),
        regenerateInviteCode: z
          .boolean()
          .meta({
            description: 'Create a new invite code and replace the current one.',
            examples: [true],
          })
          .exactOptional(),
        remoteCaching: z
          .strictObject({
            enabled: z
              .boolean()
              .meta({
                description: 'Enable or disable remote caching for the team.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Whether or not remote caching is enabled for the team' })
          .exactOptional(),
        saml: z
          .strictObject({
            enforced: z
              .boolean()
              .meta({
                description: 'Require that members of the team use SAML Single Sign-On.',
                examples: [true],
              })
              .exactOptional(),
            roles: z
              .record(z.string(), z.enum(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']))
              .exactOptional(),
          })
          .exactOptional(),
        sensitiveEnvironmentVariablePolicy: z
          .string()
          .meta({
            description: 'Sensitive environment variable policy: one of on, off or default.',
            examples: ['on'],
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'A new slug for the team.', examples: ['my-team'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:teamId/members',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Limit how many teams should be returned', examples: [20] })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp in milliseconds to only include members added since then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Timestamp in milliseconds to only include members added until then.',
            examples: [1540095775951],
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search team members by their name, username, and email.' })
          .exactOptional(),
        role: z
          .enum(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER'])
          .meta({
            description: 'Only return members with the specified team role.',
            examples: ['OWNER'],
          })
          .exactOptional(),
        excludeProject: z
          .string()
          .meta({ description: 'Exclude members who belong to the specified project.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user', (c) => { throw new Error('Not implemented') })
