import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RepoIdSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/notifications',
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'readStatus?': "'all' | 'unread'",
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'",
        'repoName?': 'string',
        'postAuthor?': 'string',
        'paperId?': 'string',
        'articleId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'mention?': "'all' | 'participating' | 'mentions'",
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications',
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'readStatus?': "'all' | 'unread'",
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'",
        'repoName?': 'string',
        'postAuthor?': 'string',
        'paperId?': 'string',
        'articleId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'mention?': "'all' | 'participating' | 'mentions'",
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'applyToAll?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'discussionIds?': type(
          type(
            type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mark-as-read',
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'readStatus?': "'all' | 'unread'",
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'",
        'repoName?': 'string',
        'postAuthor?': 'string',
        'paperId?': 'string',
        'articleId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'mention?': "'all' | 'participating' | 'mentions'",
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'applyToAll?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'discussionIds?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).array(),
        'read?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/credentials/revoke',
    sValidator(
      'json',
      type({
        credentials: type(
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
                ),
            ).or(
              type({
                accessKeyId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  ),
                secretAccessKey: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  ),
              }),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'Raw access token values, OAuth access or refresh tokens, or S3 credentials (access key ID and secret) to invalidate, at most 1000.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/mcp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/settings/notifications',
    sValidator(
      'json',
      type({
        notifications: type({
          'announcements?': 'boolean',
          'arxiv_paper_activity?': 'boolean',
          'content_access_policy_request?': 'boolean',
          'daily_papers_digest?': 'boolean',
          'discussions_participating?': 'boolean',
          'discussions_watched?': 'boolean',
          'gated_user_access_request?': 'boolean',
          'inference_endpoint_status?': 'boolean',
          'job_status?': 'boolean',
          'launch_autonlp?': 'boolean',
          'launch_spaces?': 'boolean',
          'launch_prepaid_credits?': 'boolean',
          'launch_training_cluster?': 'boolean',
          'org_request?': 'boolean',
          'org_suggestions?': 'boolean',
          'org_verified_suggestions?': 'boolean',
          'org_suggestions_to_create?': 'boolean',
          'posts_participating?': 'boolean',
          'user_follows?': 'boolean',
          'secret_detected?': 'boolean',
          'web_discussions_participating?': 'boolean',
          'web_discussions_watched?': 'boolean',
          'web_posts_participating?': 'boolean',
          'product_updates_after?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          ),
          'api_inference_sunset?': 'boolean',
          'locked_out?': 'boolean',
          'repo_release?': 'boolean',
        }),
        'prepaidAmount?': type('string')
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('To be provided when enabling launch_prepaid_credits'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/settings/watch',
    sValidator(
      'json',
      type({
        'delete?': type(type({ id: 'string', type: "'org' | 'user' | 'repo'" })).array(),
        'add?': type(type({ id: 'string', type: "'org' | 'user' | 'repo'" })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/webhooks',
    sValidator(
      'json',
      type({
        watched: type(
          type(
            type({
              type: "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | 'user' | 'org'",
              name: 'string',
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'url?': 'string.url',
        'job?': type(
          type({
            spaceId: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'dockerImage?': 'string',
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ).or(
          type({
            'spaceId?': 'string',
            dockerImage: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ),
        'jobSourceId?': 'string',
        'secrets?': type({ '[string]': 'string' })
          .narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          )
          .describe(
            "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          ),
        domains: type(type("'repo' | 'discussion'").array()).and(type('unknown[] >= 1')),
        'secret?': type('string').and(/^[\x20-\x7F]*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    sValidator(
      'json',
      type({
        watched: type(
          type(
            type({
              type: "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | 'user' | 'org'",
              name: 'string',
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'url?': 'string.url',
        'job?': type(
          type({
            spaceId: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'dockerImage?': 'string',
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ).or(
          type({
            'spaceId?': 'string',
            dockerImage: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ),
        'jobSourceId?': 'string',
        'secrets?': type({ '[string]': 'string' })
          .narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          )
          .describe(
            "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          ),
        domains: type(type("'repo' | 'discussion'").array()).and(type('unknown[] >= 1')),
        'secret?': type('string').and(/^[\x20-\x7F]*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', type({ webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/:action',
    sValidator('param', type({ webhookId: 'string', action: "'enable' | 'disable'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/replay/:logId',
    sValidator('param', type({ webhookId: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/papers/claim',
    sValidator(
      'json',
      type({
        paperId: type('string')
          .and(/^\d{4}\.\d{4,5}$/)
          .describe('ArXiv paper identifier being claimed.'),
        claimAuthorId: type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Author entry on the paper being claimed.'),
        'targetUserId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('HF user who should receive the claim.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers',
    sValidator(
      'json',
      type({
        '[string]': type({
          enabled: 'boolean',
          position: 'number.integer >= 0 & number.integer <= 9007199254740991',
        }),
      }).narrow((data) =>
        Object.keys(data).every((key) =>
          [
            'baseten',
            'cohere',
            'cerebras',
            'deepinfra',
            'fal-ai',
            'featherless-ai',
            'fireworks-ai',
            'groq',
            'hf-inference',
            'novita',
            'nscale',
            'openrouter',
            'ovhcloud',
            'publicai',
            'replicate',
            'scaleway',
            'together',
            'wavespeed',
            'zai-org',
            'featherless',
            'fireworks',
            'z-ai',
            'digitalocean',
            'coreweave',
            'nebius',
            'parasail',
            'primeintellect',
            'deepseek',
            'liquid',
            'mistral',
            'moonshotai',
            'reka',
            'tencent',
            'other-openrouter-providers',
          ].includes(key),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers/api-key',
    sValidator(
      'json',
      type({
        provider: "'fal-ai' | 'replicate' | 'wavespeed'",
        apiKey: type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/default-billing-entity',
    sValidator(
      'json',
      type({
        'orgId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/usage-limits',
    sValidator(
      'json',
      type({ spendingLimitCents: 'number.integer >= 0 & number.integer <= 200000' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/repositories',
    sValidator(
      'query',
      type({
        'search?': type('string').describe(
          'Filter repositories by name (case-insensitive substring match)',
        ),
        'type?': type("'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'").describe(
          'Filter by repository type',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('Max number of repositories to return'),
        'sort?': type("'storage' | 'updatedAt'").describe('Sort field (default: storage)'),
        'direction?': type("'asc' | 'desc'").describe('Sort direction (default: desc)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Pagination cursor from the `Link` header'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'q?': type('string').describe(
          'Filter on `owner:`, `role:`, `status:` and `token:` (last 4 characters), negatable with `-`. Pass `status:all` to include revoked tokens.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        enforceFineGrained: 'boolean',
        'requiresApproval?': 'boolean',
        'requiresRepoScope?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/approve',
    sValidator('param', type({ name: 'string', tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/deny',
    sValidator('param', type({ name: 'string', tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/revoke',
    sValidator('param', type({ name: 'string', tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/repositories',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'search?': type('string').describe(
          'Filter repositories by name (case-insensitive substring match)',
        ),
        'type?': type("'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'").describe(
          'Filter by repository type',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('Max number of repositories to return'),
        'sort?': type("'storage' | 'updatedAt'").describe('Sort field (default: storage)'),
        'direction?': type("'asc' | 'desc'").describe('Sort direction (default: desc)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/settings/sso/credentials',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type(
        type({
          clientSecret: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        }).describe('OIDC client secret'),
      ).or(
        type({
          x509Cert: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            ),
        }).describe('SAML IdP x509 certificate'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/audit-log/export',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'q?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'spendLimits?': type({
          'total?': 'number.integer >= 0 & number.integer <= 9007199254740991 | null',
          'inferenceProviders?': 'number.integer >= 0 & number.integer <= 9007199254740991 | null',
          'spaces?': 'number.integer >= 0 & number.integer <= 9007199254740991 | null',
          'jobs?': 'number.integer >= 0 & number.integer <= 9007199254740991 | null',
          'endpoints?': 'number.integer >= 0 & number.integer <= 9007199254740991 | null',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'autoJoin?': type(
          type({
            enabled: "true | 'true'",
            role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
            'scope?': "'all' | 'read_plus'",
          }),
        ).or(type({ enabled: "false | 'false'" })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    sValidator(
      'json',
      type({
        users: type(
          type(
            type(
              type({
                name: 'string',
                role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
              }),
            ).or(
              type({
                user: 'string',
                role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
              }),
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    sValidator(
      'json',
      type({
        username: type('string')
          .and(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))
          .describe('Username of an existing Hugging Face user'),
        role: type("'read' | 'write'").describe('Role the invitee gets inside the resource group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator('param', type({ name: 'string', resourceGroupId: 'string', username: 'string' })),
    sValidator(
      'json',
      type(
        type({ role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'" }),
      ).or(
        type({ resetToScimRole: 'true' }).describe(
          'Reset the role to the one mapped from SCIM groups',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'users?': type(
          type({
            user: 'string',
            role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
          }),
        ).array(),
        'repos?': type(RepoIdSchema).array(),
        'autoJoin?': type(
          type({
            enabled: 'true',
            role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
            'scope?': "'all' | 'read_plus'",
          }),
        ).or(type({ enabled: 'false' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        'minRoleToCreate?': type("'admin' | 'write' | 'contributor' | 'read'").describe(
          'Minimum organization role required to create a resource group',
        ),
        'allowExternalInvites?': type('string | boolean').describe(
          'Whether resource group admins may invite users from outside the organization',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        'enforceAuth?': 'boolean',
        'enforceIpRestriction?': 'boolean',
        'highRateLimits?': 'boolean',
        'ipRanges?': type(
          type(
            type(
              /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
            ).and(
              /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
            ),
          ).or(
            type(
              /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
            ).and(
              /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
            ),
          ),
        ).array(),
        'blockedContents?': type(
          type({
            resource: "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | '*'",
            scope: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
        'allowedContents?': type(
          type({
            resource: "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | '*'",
            scope: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          }),
        ).array(),
        'keepReposMetadataVisible?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Display name for the service account'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional description of what this service account is used for'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string' })),
    sValidator(
      'json',
      type({
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Display name for the token'),
        'permissions?': type(
          "'repo.content.read' | 'repo.contribute.write' | 'repo.write' | 'inference.serverless.write' | 'inference.endpoints.infer.write' | 'inference.endpoints.write' | 'org.read' | 'org.write' | 'collection.read' | 'collection.write' | 'resourceGroup.write' | 'job.write' | 'org.serviceAccounts.read' | 'org.serviceAccounts.write' | 'org.auditLog.write'",
        )
          .array()
          .describe('Org-wide permissions for this token'),
        'repoIds?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .array()
          .describe(
            'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          ),
        'repoPermissions?': type("'repo.content.read' | 'repo.write'")
          .array()
          .describe('Permissions granted on the selected `repoIds`.'),
        'resourceGroupIds?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .array()
          .describe(
            'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          ),
        'resourceGroupPermissions?': type("'repo.content.read' | 'repo.write'")
          .array()
          .describe('Permissions granted on the repositories of the selected `resourceGroupIds`.'),
        'userPermissions?': type("'user.gated-repos-requests.write'[]").describe(
          'Permissions on the service account itself.',
        ),
        'endpointPatterns?': type(
          type(
            type('string')
              .and(/^[^.?()\]\\[{}]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe(
            "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          ),
        'skipNetworkSecurity?': type('boolean').describe(
          "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
        ),
        'canReadGatedRepos?': type('boolean').describe(
          'Read contents of gated repos the service account has access to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string', tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string', tokenId: 'string' })),
    sValidator(
      'json',
      type({
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('New display name for the token'),
        'permissions?': type(
          "'repo.content.read' | 'repo.contribute.write' | 'repo.write' | 'inference.serverless.write' | 'inference.endpoints.infer.write' | 'inference.endpoints.write' | 'org.read' | 'org.write' | 'collection.read' | 'collection.write' | 'resourceGroup.write' | 'job.write' | 'org.serviceAccounts.read' | 'org.serviceAccounts.write' | 'org.auditLog.write'",
        )
          .array()
          .describe('Org-wide permissions for this token'),
        'repoIds?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .array()
          .describe(
            'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          ),
        'repoPermissions?': type("'repo.content.read' | 'repo.write'")
          .array()
          .describe('Permissions granted on the selected `repoIds`.'),
        'resourceGroupIds?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .array()
          .describe(
            'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          ),
        'resourceGroupPermissions?': type("'repo.content.read' | 'repo.write'")
          .array()
          .describe('Permissions granted on the repositories of the selected `resourceGroupIds`.'),
        'userPermissions?': type("'user.gated-repos-requests.write'[]").describe(
          'Permissions on the service account itself.',
        ),
        'endpointPatterns?': type(
          type(
            type('string')
              .and(/^[^.?()\]\\[{}]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe(
            "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          ),
        'skipNetworkSecurity?': type('boolean').describe(
          "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
        ),
        'canReadGatedRepos?': type('boolean').describe(
          'Read contents of gated repos the service account has access to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string', tokenId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', type({ name: 'string', serviceAccountId: 'string' })),
    sValidator(
      'json',
      type({
        issuerUrl: type('string.url').describe(
          'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
        ),
        claims: type({
          '[string]': type(type({ kind: "'eq'", value: 'string' }))
            .or(
              type({
                kind: "'prefix'",
                value: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            )
            .describe('The claim must equal `value` (`eq`) or start with it (`prefix`).'),
        }).describe('Claims the OIDC token must match, by claim name. At least one is required.'),
        'capabilities?': type("'inference-api' | 'request-gated-repos'")
          .array()
          .describe(
            'Scopes granted to matching tokens on top of `gated-repos` (read the gated repos the account has access to).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    sValidator(
      'param',
      type({ name: 'string', serviceAccountId: 'string', publisherId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/avatar',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'redirect?': type('string').describe('Redirect to the avatar url instead of returning it'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/members',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'email?': type('string.email').and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 10000'),
        'includeExternal?': type('string').describe(
          'Include external collaborators. Only honored for org admins.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/role',
    sValidator('param', type({ name: 'string', username: 'string' })),
    sValidator(
      'json',
      type({
        role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access'",
        'resourceGroups?': type(
          type({
            id: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
            role: "'admin' | 'write' | 'contributor' | 'read' | 'no_access' | 'inherit'",
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/account-type',
    sValidator('param', type({ name: 'string', username: 'string' })),
    sValidator('json', type({ accountType: "'member' | 'external'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ServiceProviderConfig',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ResourceTypes',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas/:schemaId',
    sValidator('param', type({ name: 'string', schemaId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'filter?': type('string').describe(
          'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type('string[]').and(type('unknown[] >= 1')),
        userName: type('string')
          .and(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))
          .describe(
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          ),
        emails: type(
          type(
            type({
              value: type('string.email').and(
                /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
              ),
            }),
          ).array(),
        ).and(type('unknown[] == 1')),
        name: type({
          givenName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          familyName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'active?': 'boolean',
        externalId: type('string').describe(
          'External ID for the user, it must be unique within the organization and is required for managed users',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type('string[]').and(type('unknown[] >= 1')),
        userName: type('string')
          .and(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))
          .describe(
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          ),
        emails: type(
          type(
            type({
              value: type('string.email').and(
                /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
              ),
            }),
          ).array(),
        ).and(type('unknown[] <= 1')),
        name: type({
          givenName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          familyName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'active?': 'boolean',
        externalId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:api:messages:2.0:PatchOp'[]").and(
          type('unknown[] >= 1'),
        ),
        Operations: type(
          type({
            op: 'string',
            'path?': type.enumerated(
              'active',
              'externalId',
              'userName',
              'emails[type eq "work"].value',
              'name.givenName',
              'name.familyName',
            ),
            value: 'unknown',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'filter?': 'string',
        'excludedAttributes?': "'members'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        displayName: 'string',
        'externalId?': 'string',
        members: type(
          type({
            value: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        )
          .array()
          .describe('Array of SCIM user ids'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator('query', type({ 'excludedAttributes?': "'members'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:schemas:core:2.0:Group'[]").and(
          type('unknown[] >= 1'),
        ),
        displayName: 'string',
        'externalId?': 'string',
        members: type(
          type({
            value: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:api:messages:2.0:PatchOp'[]").and(
          type('unknown[] >= 1'),
        ),
        Operations: type(
          type(
            type({
              op: 'string',
              path: 'string',
              'value?': type(type({ value: 'string' })).array(),
            }),
          ).or(type({ op: 'string', 'path?': 'string', value: 'unknown' })),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'filter?': type('string').describe(
          'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type('string[]').and(type('unknown[] >= 1')),
        userName: type('string').describe(
          'IdP username. Ignored: the user is matched by confirmed email',
        ),
        emails: type(
          type(
            type({
              value: type('string.email').and(
                /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
              ),
            }),
          ).array(),
        ).and(type('unknown[] == 1')),
        'active?': 'boolean',
        externalId: type('string').describe(
          'IdP SCIM identifier, used to look the user up. SSO login matches the SAML NameID or OIDC sub separately',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type('string[]').and(type('unknown[] >= 1')),
        'active?': 'boolean',
        externalId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', type({ name: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:api:messages:2.0:PatchOp'[]").and(
          type('unknown[] >= 1'),
        ),
        Operations: type(
          type({
            op: type('string').describe(
              '`remove` operation is not supported for non-managed organizations',
            ),
            'path?': type.enumerated(
              'active',
              'externalId',
              'userName',
              'emails[type eq "work"].value',
              'name.givenName',
              'name.familyName',
            ),
            value: 'unknown',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'filter?': 'string',
        'excludedAttributes?': "'members'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({
        displayName: 'string',
        'externalId?': 'string',
        members: type(
          type({
            value: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        )
          .array()
          .describe('Array of SCIM user ids'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator('query', type({ 'excludedAttributes?': "'members'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:schemas:core:2.0:Group'[]").and(
          type('unknown[] >= 1'),
        ),
        displayName: 'string',
        'externalId?': 'string',
        members: type(
          type({
            value: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', type({ name: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        schemas: type("'urn:ietf:params:scim:api:messages:2.0:PatchOp'[]").and(
          type('unknown[] >= 1'),
        ),
        Operations: type(
          type(
            type({
              op: 'string',
              path: 'string',
              'value?': type(type({ value: 'string' })).array(),
            }),
          ).or(type({ op: 'string', 'path?': 'string', value: 'unknown' })),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/registry/token',
    sValidator(
      'query',
      type({
        service: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Registry service identifier — placed in the JWT `aud` claim.'),
        'scope?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Docker Distribution scope(s), e.g. `repository:org/img:push,pull`. May be repeated.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment',
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reply',
    sValidator('param', type({ slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reaction',
    sValidator('param', type({ slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        reaction:
          "'🔥' | '🚀' | '👀' | '❤️' | '🤗' | '😎' | '➕' | '🧠' | '👍' | '🤝' | '😔' | '🤯'",
        action: "'add' | 'remove'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/hide',
    sValidator('param', type({ slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        'reason?':
          "'Spam' | 'Abuse' | 'Graphic Content' | 'Resolved' | 'Off-Topic' | 'Low Quality'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/edit',
    sValidator('param', type({ slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reply',
    sValidator('param', type({ namespace: 'string', slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reaction',
    sValidator('param', type({ namespace: 'string', slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        reaction:
          "'🔥' | '🚀' | '👀' | '❤️' | '🤗' | '😎' | '➕' | '🧠' | '👍' | '🤝' | '😔' | '🤯'",
        action: "'add' | 'remove'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/hide',
    sValidator('param', type({ namespace: 'string', slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        'reason?':
          "'Spam' | 'Abuse' | 'Graphic Content' | 'Resolved' | 'Off-Topic' | 'Low Quality'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/edit',
    sValidator('param', type({ namespace: 'string', slug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the blog to. If null, the blog is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/zh',
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'community_sort?': "'trending' | 'recent'",
        'tag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/docs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/docs/search',
    sValidator(
      'query',
      type({
        q: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'product?': type.enumerated(
          'hub',
          'transformers',
          'diffusers',
          'datasets',
          'gradio',
          'trackio',
          'smolagents',
          'huggingface_hub',
          'cli',
          'huggingface.js',
          'transformers.js',
          'inference-providers',
          'inference-endpoints',
          'peft',
          'accelerate',
          'optimum',
          'optimum-habana',
          'optimum-neuron',
          'optimum-intel',
          'optimum-executorch',
          'optimum-tpu',
          'tokenizers',
          'llm-course',
          'context-course',
          'robotics-course',
          'mcp-course',
          'smol-course',
          'agents-course',
          'deep-rl-course',
          'computer-vision-course',
          'evaluate',
          'tasks',
          'dataset-viewer',
          'trl',
          'openenv',
          'simulate',
          'sagemaker',
          'timm',
          'safetensors',
          'tgi',
          'setfit',
          'audio-course',
          'lerobot',
          'reachy_mini',
          'autotrain',
          'tei',
          'bitsandbytes',
          'cookbook',
          'sentence_transformers',
          'ml-games-course',
          'diffusion-course',
          'ml-for-3d-course',
          'chat-ui',
          'leaderboards',
          'lighteval',
          'argilla',
          'distilabel',
          'microsoft-azure',
          'kernels',
          'google-cloud',
          'xet',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/docs/search/full-text',
    sValidator(
      'query',
      type({
        q: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/whoami-v2', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:name/billing/usage-v2',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 9007199254740991'),
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 9007199254740991'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-resource-group',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-inference-session',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/inference',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 31')
          .describe('Number of daily periods per page'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/live',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/credits',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type({ amountUsd: 'number.integer >= 5 & number.integer <= 5000' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/credits', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/billing/prepaid-credits/purchase-link',
    sValidator('json', type({ amountUsd: 'number.integer >= 5 & number.integer <= 5000' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-v2',
    sValidator(
      'query',
      type({
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 9007199254740991'),
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 9007199254740991'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-by-inference-session',
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/usage/jobs', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/billing/usage/live', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/metrics/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/users/:username/billing/usage/live',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/overview',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/:username/socials', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/users/:username/avatar',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'redirect?': type('string').describe('Redirect to the avatar url instead of returning it'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/likes',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('Max number of likes to return'),
        'cursor?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe(
            'Cursor for pagination. Always check to see if more results, a page can be empty or not filled.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/followers',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 10000')
          .describe('Max number of followers to return'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'followedAt'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Cursor for pagination'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following/orgs',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Cursor for pagination'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/organizations/:name/socials', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/avatars/:namespace', sValidator('param', type({ namespace: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/inference-endpoints/:namespace/auth-check/:perms',
    sValidator('param', type({ namespace: 'string', perms: "'read' | 'write' | 'infer'" })),
    sValidator(
      'query',
      type({
        'own?': 'string',
        'is_creator?': 'string',
        'creator_id?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'incur_cost?': 'string',
        'resource_group_id?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'repo_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    sValidator(
      'param',
      type({ namespace: 'string', endpoint: 'string', perms: "'read' | 'write' | 'infer'" }),
    ),
    sValidator(
      'query',
      type({
        'own?': 'string',
        'is_creator?': 'string',
        'creator_id?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'incur_cost?': 'string',
        'resource_group_id?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'repo_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/auth-check/:perms',
    sValidator('param', type({ namespace: 'string', perms: "'read' | 'write'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/auth-check/:perms',
    sValidator('param', type({ namespace: 'string', jobId: 'string', perms: "'read' | 'write'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/likers',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'likedAt'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/likers',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'likedAt'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/likers',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'likedAt'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/likers',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'likedAt'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/safetensors-metadata/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/lfs-files',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': "'size' | 'pushedAt'",
        'xet?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/lfs-files',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': "'size' | 'pushedAt'",
        'xet?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/lfs-files',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'sort?': "'size' | 'pushedAt'",
        'xet?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        deletions: type({
          sha: type('string[]').and(type('1 <= unknown[] <= 1000')),
          'rewriteHistory?': 'boolean',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        deletions: type({
          sha: type('string[]').and(type('1 <= unknown[] <= 1000')),
          'rewriteHistory?': 'boolean',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        deletions: type({
          sha: type('string[]').and(type('1 <= unknown[] <= 1000')),
          'rewriteHistory?': 'boolean',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/lfs-files/:sha',
    sValidator('param', type({ namespace: 'string', repo: 'string', sha: 'string' })),
    sValidator('query', type({ 'rewriteHistory?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/lfs-files/:sha',
    sValidator('param', type({ namespace: 'string', repo: 'string', sha: 'string' })),
    sValidator('query', type({ 'rewriteHistory?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/lfs-files/:sha',
    sValidator('param', type({ namespace: 'string', repo: 'string', sha: 'string' })),
    sValidator('query', type({ 'rewriteHistory?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        target: type({
          type: "'model' | 'space' | 'dataset' | 'kernel'",
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        files: type(
          type(
            type({
              xetHash: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              sha256: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              'filename?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        target: type({
          type: "'model' | 'space' | 'dataset' | 'kernel'",
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        files: type(
          type(
            type({
              xetHash: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              sha256: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              'filename?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        target: type({
          type: "'model' | 'space' | 'dataset' | 'kernel'",
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        files: type(
          type(
            type({
              xetHash: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              sha256: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              'filename?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        target: type({
          type: "'model' | 'space' | 'dataset' | 'kernel'",
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        files: type(
          type(
            type({
              xetHash: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              sha256: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              'filename?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        target: type({
          type: "'model' | 'space' | 'dataset' | 'kernel'",
          name: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        files: type(
          type(
            type({
              xetHash: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              sha256: type('string')
                .and(/^[0-9a-fA-F]{64}$/)
                .narrow(
                  (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
                ),
              'filename?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/commits/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -9007199254740991 & number.integer <= 9007199254740991'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'formatted'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/commits/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -9007199254740991 & number.integer <= 9007199254740991'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'formatted'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/commits/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -9007199254740991 & number.integer <= 9007199254740991'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'formatted'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/refs',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('query', type({ 'include_prs?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/refs',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('query', type({ 'include_prs?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/refs',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('query', type({ 'include_prs?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/compare/:compare',
    sValidator('param', type({ namespace: 'string', repo: 'string', compare: 'string' })),
    sValidator('query', type({ 'raw?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/compare/:compare',
    sValidator('param', type({ namespace: 'string', repo: 'string', compare: 'string' })),
    sValidator('query', type({ 'raw?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/compare/:compare',
    sValidator('param', type({ namespace: 'string', repo: 'string', compare: 'string' })),
    sValidator('query', type({ 'raw?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/paths-info/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        paths: type(type('string[]').and(type('unknown[] <= 2000'))).or('string'),
        'expand?': type('string | boolean').describe(
          'Expand the response with the last commit and security file status',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/paths-info/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        paths: type(type('string[]').and(type('unknown[] <= 2000'))).or('string'),
        'expand?': type('string | boolean').describe(
          'Expand the response with the last commit and security file status',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/paths-info/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        paths: type(type('string[]').and(type('unknown[] <= 2000'))).or('string'),
        'expand?': type('string | boolean').describe(
          'Expand the response with the last commit and security file status',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/preupload/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        files: type(type(type({ path: 'string', size: 'number', sample: 'string' })).array()).and(
          type('unknown[] <= 1000'),
        ),
        'gitAttributes?': type('string').describe(
          'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
        ),
        'gitIgnore?': type('string').describe(
          'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/preupload/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        files: type(type(type({ path: 'string', size: 'number', sample: 'string' })).array()).and(
          type('unknown[] <= 1000'),
        ),
        'gitAttributes?': type('string').describe(
          'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
        ),
        'gitIgnore?': type('string').describe(
          'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/preupload/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        files: type(type(type({ path: 'string', size: 'number', sample: 'string' })).array()).and(
          type('unknown[] <= 1000'),
        ),
        'gitAttributes?': type('string').describe(
          'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
        ),
        'gitIgnore?': type('string').describe(
          'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-write-token',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-write-token',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-read-token',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-read-token',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/commit/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'create_pr?': type('string').describe('Whether to create a pull request from the commit'),
        'hot_reload?': type('string').describe(
          'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'content-type?': type("'application/json' | 'application/x-ndjson'").describe(
          '`application/x-ndjson` if you to commit by json lines',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/commit/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'create_pr?': type('string').describe('Whether to create a pull request from the commit'),
        'hot_reload?': type('string').describe(
          'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'content-type?': type("'application/json' | 'application/x-ndjson'").describe(
          '`application/x-ndjson` if you to commit by json lines',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/commit/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'query',
      type({
        'create_pr?': type('string').describe('Whether to create a pull request from the commit'),
        'hot_reload?': type('string').describe(
          'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'content-type?': type("'application/json' | 'application/x-ndjson'").describe(
          '`application/x-ndjson` if you to commit by json lines',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator('json', type({ tag: 'string', 'message?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator('json', type({ tag: 'string', 'message?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator('json', type({ tag: 'string', 'message?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'startingPoint?': type('string').describe('The commit to start from'),
        'emptyBranch?': type('boolean').describe('Create an empty branch'),
        'overwrite?': type('boolean').describe('Overwrite the branch if it already exists'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'startingPoint?': type('string').describe('The commit to start from'),
        'emptyBranch?': type('boolean').describe('Create an empty branch'),
        'overwrite?': type('boolean').describe('Overwrite the branch if it already exists'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'startingPoint?': type('string').describe('The commit to start from'),
        'emptyBranch?': type('boolean').describe('Create an empty branch'),
        'overwrite?': type('boolean').describe('Overwrite the branch if it already exists'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/super-squash/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/super-squash/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/super-squash/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/models/:namespace/:repo/settings',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': 'boolean',
        'visibility?': type("'private' | 'public' | 'protected'").describe(
          'Repository visibility. `protected` is only supported for Spaces.',
        ),
        'discussionsDisabled?': 'boolean',
        'discussionsSorting?': "'recently-created' | 'trending' | 'reactions'",
        'gated?': "false | 'auto' | 'manual'",
        'orgMembersGated?': type('boolean').describe(
          'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
        ),
        'gatedProfileSharing?': type(type({ username: 'true', email: 'boolean' }))
          .or(type({ username: 'false', email: 'false' }))
          .describe(
            'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          ),
        'gatedNotificationsEmail?': type('string.email').and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        'gatedNotificationsMode?': "'bulk' | 'real-time'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/settings',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': 'boolean',
        'visibility?': type("'private' | 'public' | 'protected'").describe(
          'Repository visibility. `protected` is only supported for Spaces.',
        ),
        'discussionsDisabled?': 'boolean',
        'discussionsSorting?': "'recently-created' | 'trending' | 'reactions'",
        'gated?': "false | 'auto' | 'manual'",
        'orgMembersGated?': type('boolean').describe(
          'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
        ),
        'gatedProfileSharing?': type(type({ username: 'true', email: 'boolean' }))
          .or(type({ username: 'false', email: 'false' }))
          .describe(
            'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          ),
        'gatedNotificationsEmail?': type('string.email').and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        'gatedNotificationsMode?': "'bulk' | 'real-time'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/datasets/:namespace/:repo/settings',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': 'boolean',
        'visibility?': type("'private' | 'public' | 'protected'").describe(
          'Repository visibility. `protected` is only supported for Spaces.',
        ),
        'discussionsDisabled?': 'boolean',
        'discussionsSorting?': "'recently-created' | 'trending' | 'reactions'",
        'gated?': "false | 'auto' | 'manual'",
        'orgMembersGated?': type('boolean').describe(
          'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
        ),
        'gatedProfileSharing?': type(type({ username: 'true', email: 'boolean' }))
          .or(type({ username: 'false', email: 'false' }))
          .describe(
            'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          ),
        'gatedNotificationsEmail?': type('string.email').and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        'gatedNotificationsMode?': "'bulk' | 'real-time'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels' | 'buckets' | 'containers'",
        namespace: 'string',
        repo: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels' | 'buckets' | 'containers'",
        namespace: 'string',
        repo: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        issuerUrl: type('string.url').describe(
          'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
        ),
        claims: type({
          '[string]': type(type({ kind: "'eq'", value: 'string' }))
            .or(
              type({
                kind: "'prefix'",
                value: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            )
            .describe('The claim must equal `value` (`eq`) or start with it (`prefix`).'),
        }).describe('Claims the OIDC token must match, by claim name. At least one is required.'),
        'permissions?': type(type("'repo.content.read' | 'repo.content.write'").array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Permissions granted on the repo to matching tokens. Defaults to `["repo.content.write"]`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels' | 'buckets' | 'containers'",
        namespace: 'string',
        repo: 'string',
        publisherId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'If true, returns returns associated commit data for each entry and security scanner metadata.',
        ),
        'recursive?': type('string').describe('If true, returns the tree recursively.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('1.000 by default, 100 by default for expand=true'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'If true, returns returns associated commit data for each entry and security scanner metadata.',
        ),
        'recursive?': type('string').describe('If true, returns the tree recursively.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('1.000 by default, 100 by default for expand=true'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand?': type('string').describe(
          'If true, returns returns associated commit data for each entry and security scanner metadata.',
        ),
        'recursive?': type('string').describe('If true, returns the tree recursively.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991')
          .describe('1.000 by default, 100 by default for expand=true'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/scan',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/scan',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/scan',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/scan',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'type?': "'all' | 'discussion' | 'pull_request'",
        'status?': "'all' | 'open' | 'closed'",
        'author?': type('string')
          .and(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters')),
        'search?': 'string',
        'sort?': "'recently-created' | 'trending' | 'reactions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
        ),
        'pullRequest?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/status',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator('json', type({ status: "'open' | 'closed'", 'comment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/title',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/pin',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator('json', type({ pinned: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/merge',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator('json', type({ 'comment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num/ref',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num/storage',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/ignore',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
      }),
    ),
    sValidator('json', type({ action: "'add' | 'remove'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
        commentId: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
        commentId: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'reason?':
          "'Spam' | 'Abuse' | 'Graphic Content' | 'Resolved' | 'Off-Topic' | 'Low Quality'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    sValidator(
      'param',
      type({
        repoType: "'models' | 'spaces' | 'datasets' | 'kernels'",
        namespace: 'string',
        repo: 'string',
        num: 'string',
        commentId: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        reaction:
          "'🔥' | '🚀' | '👀' | '❤️' | '🤗' | '😎' | '➕' | '🧠' | '👍' | '🤝' | '😔' | '🤯'",
        action: "'add' | 'remove'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels',
    sValidator(
      'query',
      type({
        'search?': type('string').describe('Filter by search term'),
        'author?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by author'),
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by ID'),
        'arxivIds?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Arxiv ID'),
        'filter?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by tags'),
        'sort?': type(
          "'downloads' | 'likes' | 'lastModified' | 'trendingScore' | 'likes30d' | '_id' | 'id'",
        ).describe('Sort field (e.g. downloads, likes, lastModified, trendingScore)'),
        'direction?': type("'1' | '-1'").describe(
          'Sort direction: 1 for ascending, -1 for descending',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('Maximum number of results to return'),
        'cursor?': type('string').describe('Pagination cursor from Link header'),
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Return full kernel info including author, sha, lastModified, files, gated'),
        'gated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by gated'),
        'expand?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type.enumerated(
                'author',
                'cardData',
                'disabled',
                'downloads',
                'downloadsAllTime',
                'gated',
                'lastModified',
                'createdAt',
                'likes',
                'private',
                'sha',
                'files',
                'tags',
                'trendingScore',
                'buildMetadata',
                'supportedDriverFamilies',
                'resourceGroup',
                'arxivIds',
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type.enumerated(
                    'author',
                    'cardData',
                    'disabled',
                    'downloads',
                    'downloadsAllTime',
                    'gated',
                    'lastModified',
                    'createdAt',
                    'likes',
                    'private',
                    'sha',
                    'files',
                    'tags',
                    'trendingScore',
                    'buildMetadata',
                    'supportedDriverFamilies',
                    'resourceGroup',
                    'arxivIds',
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Display specific fields in the response'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/revision/:rev',
    sValidator('param', type({ namespace: 'string', repo: 'string', rev: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/access-request/approve',
    sValidator(
      'json',
      type({
        namespace: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sendEmail?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/leaderboard',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({ 'task_id?': 'string', 'max_params?': 'string', 'base_model?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/jwt',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'write?': 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .describe(
            'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
          ),
        'expires_in?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 60 & number.integer <= 86400')
          .describe(
            'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          ),
        'encrypted?': 'string',
        'inference_api?': 'string',
        'include_pro_status?': type('string').describe('Use billing_details instead.'),
        'billing_details?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/jwt',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'write?': 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .describe(
            'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
          ),
        'expires_in?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 60 & number.integer <= 86400')
          .describe(
            'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          ),
        'encrypted?': 'string',
        'inference_api?': 'string',
        'include_pro_status?': type('string').describe('Use billing_details instead.'),
        'billing_details?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/jwt',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'write?': 'string',
        'expiration?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .describe(
            'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
          ),
        'expires_in?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 60 & number.integer <= 86400')
          .describe(
            'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          ),
        'encrypted?': 'string',
        'inference_api?': 'string',
        'include_pro_status?': type('string').describe('Use billing_details instead.'),
        'billing_details?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/agent-harnesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/models-tags-by-type',
    sValidator(
      'query',
      type({
        'type?':
          "'pipeline_tag' | 'library' | 'dataset' | 'bucket' | 'language' | 'license' | 'arxiv' | 'doi' | 'region' | 'deploy' | 'other'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets-tags-by-type',
    sValidator(
      'query',
      type({
        'type?': type.enumerated(
          'benchmark',
          'task_categories',
          'size_categories',
          'modality',
          'format',
          'library',
          'language',
          'license',
          'arxiv',
          'doi',
          'region',
          'other',
          'task_ids',
          'annotations_creators',
          'language_creators',
          'multilinguality',
          'source_datasets',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trending',
    sValidator(
      'query',
      type({
        'type?': "'all' | 'model' | 'space' | 'dataset'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quicksearch',
    sValidator(
      'query',
      type({
        'q?': 'string',
        'limit?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 20'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 20'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'lang?': type(
          type.enumerated(
            'aa',
            'ab',
            'ae',
            'af',
            'ak',
            'am',
            'an',
            'ar',
            'as',
            'av',
            'ay',
            'az',
            'ba',
            'be',
            'bg',
            'bh',
            'bi',
            'bm',
            'bn',
            'bo',
            'br',
            'bs',
            'ca',
            'ce',
            'ch',
            'co',
            'cr',
            'cs',
            'cu',
            'cv',
            'cy',
            'da',
            'de',
            'dv',
            'dz',
            'ee',
            'el',
            'en',
            'eo',
            'es',
            'et',
            'eu',
            'fa',
            'ff',
            'fi',
            'fj',
            'fo',
            'fr',
            'fy',
            'ga',
            'gd',
            'gl',
            'gn',
            'gu',
            'gv',
            'ha',
            'he',
            'hi',
            'ho',
            'hr',
            'ht',
            'hu',
            'hy',
            'hz',
            'ia',
            'id',
            'ie',
            'ig',
            'ii',
            'ik',
            'io',
            'is',
            'it',
            'iu',
            'ja',
            'jv',
            'ka',
            'kg',
            'ki',
            'kj',
            'kk',
            'kl',
            'km',
            'kn',
            'ko',
            'kr',
            'ks',
            'ku',
            'kv',
            'kw',
            'ky',
            'la',
            'lb',
            'lg',
            'li',
            'ln',
            'lo',
            'lt',
            'lu',
            'lv',
            'mg',
            'mh',
            'mi',
            'mk',
            'ml',
            'mn',
            'mr',
            'ms',
            'mt',
            'my',
            'na',
            'nb',
            'nd',
            'ne',
            'ng',
            'nl',
            'nn',
            'no',
            'nr',
            'nv',
            'ny',
            'oc',
            'oj',
            'om',
            'or',
            'os',
            'pa',
            'pi',
            'pl',
            'ps',
            'pt',
            'qu',
            'rm',
            'rn',
            'ro',
            'ru',
            'rw',
            'sa',
            'sc',
            'sd',
            'se',
            'sg',
            'si',
            'sk',
            'sl',
            'sm',
            'sn',
            'so',
            'sq',
            'sr',
            'ss',
            'st',
            'su',
            'sv',
            'sw',
            'ta',
            'te',
            'tg',
            'th',
            'ti',
            'tk',
            'tl',
            'tn',
            'to',
            'tr',
            'ts',
            'tt',
            'tw',
            'ty',
            'ug',
            'uk',
            'ur',
            'uz',
            've',
            'vi',
            'vo',
            'wa',
            'wo',
            'xh',
            'yi',
            'yo',
            'za',
            'zh',
            'zu',
          ),
        ).or('string'),
        'library?': type(
          type.enumerated(
            'aadya-neural',
            'acestep',
            'adapter-transformers',
            'akeratos',
            'alkove',
            'allennlp',
            'aneforge',
            'anemoi',
            'antinet',
            'araclip',
            'asimov',
            'aviation-ner',
            'asteroid',
            'audiocraft',
            'audioseal',
            'bagel-mot',
            'basalt',
            'basedecision',
            'bboxmaskpose',
            'ben2',
            'bertopic',
            'big_vision',
            'bionemo',
            'birder',
            'birefnet',
            'bm25s',
            'boltzgen',
            'cancertathomev2',
            'cartesia_pytorch',
            'cartesia_mlx',
            'causilo',
            'ccpfn',
            'champ',
            'chatterbox',
            'chaossim',
            'chat_tts',
            'chessqueries',
            'chexmix',
            'chronos-forecasting',
            'circuit-tracer',
            'clara',
            'clipscope',
            'cloud-agents',
            'collectorvision',
            'colipri',
            'cooperscene',
            'cosyvoice',
            'cotracker',
            'colpali',
            'comet',
            'cortiq',
            'cosmos',
            'cxr-foundation',
            'deepforest',
            'depth-anything-v2',
            'depth-pro',
            'derm-foundation',
            'describe-anything',
            'dewml',
            'dia-tts',
            'dia2',
            'diff-interpretation-tuning',
            'diffree',
            'diffusers',
            'diffusionkit',
            'docking-at-home',
            'doctr',
            'drinkme',
            'duo-world-model',
            'edsnlp',
            'egohand',
            'elm',
            'encoderfile',
            'ensomi',
            'espnet',
            'eupe',
            'fahr-face',
            'fairseq',
            'fastai',
            'fastprint',
            'fasttext',
            'fixer',
            'flair',
            'flexray',
            'flextab',
            'fme',
            'fse',
            'gaussianformer',
            'gemma.cpp',
            'geometry-crafter',
            'gliformer',
            'gliner',
            'gliner2',
            'glm-tts',
            'glyd',
            'glyph-byt5',
            'granite-library',
            'grok',
            'habibi-tts',
            'hallo',
            'minimax-h3',
            'mect',
            'hermes',
            'holomotion',
            'hezar',
            'hrx-loom',
            'htrflow',
            'hunyuan-dit',
            'hunyuan3d-2',
            'hunyuanworld-voyager',
            'hy-worldplay',
            'hy-world-2',
            'image-matching-models',
            'imstoucan',
            'index-tts',
            'infinitetalk',
            'infinite-you',
            'intellifold',
            'inworld-sava',
            'inworld-voice-isolation',
            'ising-decoding',
            'jev-style',
            'keras',
            'tf-keras',
            'keras-hub',
            'zeromodels',
            'kernels',
            'kimi-audio',
            'kittentts',
            'konfai',
            'kronos',
            'k2',
            'lyra-2.0',
            'lagernvs',
            'laya',
            'ltx',
            'lightning-ir',
            'liteparse',
            'litert',
            'litert-lm',
            'lerobot',
            'libreyolo',
            'lightglue',
            'limx-dynamics',
            'lingbot-map',
            'liveportrait',
            'longcat-video-avatar-1.5',
            'linnet-tts',
            'llama-cpp-python',
            'mini-omni2',
            'mindspore',
            'magi-1',
            'magenta-realtime',
            'magenta-realtime-2',
            'mamba-ssm',
            'manas-1',
            'mars5-tts',
            'matanyone',
            'mediapipe',
            'memra',
            'mesh-anything',
            'merlin',
            'medvae',
            'mflux',
            'microduck',
            'minicpm-ocr',
            'mitie',
            'mjlab',
            'ml-agents',
            'ml-sharp',
            'mlx',
            'mlx-image',
            'mlc-llm',
            'mlpf',
            'model2vec',
            'mobilint',
            'montreal-forced-aligner',
            'moshi',
            'mtvcraft',
            'multimolecule',
            'nemo',
            'neurobrix',
            'ninfer',
            'nobg',
            'nv-medtech',
            'onnxruntime-genai',
            'open-oasis',
            'open_clip',
            'openasr',
            'opendde',
            'opendecision',
            'openpeerllm',
            'open-sora',
            'outetts',
            'paddlenlp',
            'PaddleOCR',
            'peft',
            'perception-encoder',
            'phantom-wan',
            'pika-h3-flex',
            'piper',
            'pixeldense',
            'pocket-tts',
            'pqgan',
            'protomotions',
            'pruna-ai',
            'pxia',
            'pyannote-audio',
            'py-feat',
            'pythae',
            'quantumpeer',
            'qwen3_tts',
            'recurrentgemma',
            'redefiner',
            'relik',
            'refiners',
            'renderformer',
            'reverb',
            'reverb-tts',
            'rkllm',
            'robo-orchard-lab',
            'routee-powertrain',
            'rt-detr-hand-detector-v1',
            'rwkv',
            's1s2',
            'saelens',
            'sage-music',
            'scail-2',
            'sam2',
            'sam-3d-body',
            'sam-3d-objects',
            'same',
            'sample-factory',
            'sap-case',
            'sap-rpt-1-oss',
            'sapiens',
            'sapiens2',
            'seedvr',
            'self-forcing',
            'sentence-transformers',
            'setfit',
            'shadow',
            'sklearn',
            'spacy',
            'span-marker',
            'speechbrain',
            'ssr-speech',
            'stable-audio-3',
            'stable-audio-tools',
            'monkeyocr',
            'diffusion-single-file',
            'seed-story',
            'skala',
            'soloaudio',
            'songbloom',
            'stable-baselines3',
            'stanza',
            'strands-decider',
            'supertonic',
            'svdtrunc',
            'swarmformer',
            'synthefy-migas',
            'f5-tts',
            'genmo',
            'tencent-song-generation',
            'tensorflowtts',
            'tensorrt',
            'tabpfn',
            'terratorch',
            'tic-clip',
            'timesfm',
            'timee-ts',
            'timm',
            'tirex',
            'tirex-2',
            'torchgeo',
            'torch-pointcloud',
            'transformers',
            'transformers.js',
            'trellis',
            'trellis2',
            'tunejury',
            'ultralytics',
            'unitree-rl',
            'univa',
            'uni-3dar',
            'unity-sentis',
            'sana',
            'videoprism',
            'verto-asr',
            'vfi-mamba',
            'vismatch',
            'lvface',
            'voicecraft',
            'voxcpm',
            'vui',
            'vqweb',
            'vibevoice',
            'videox_fun',
            'wan2.2',
            'wavegen',
            'wham',
            'whisperkit',
            'wilddet3d',
            'yhatmodels',
            'yolov10',
            'yolov26',
            'zao-lib',
            'zipsplat',
            'zonos',
            '3dtopia-xl',
          ),
        ).or('string'),
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'model' | 'dataset' | 'space' | 'org' | 'user' | 'paper' | 'collection' | 'bucket' | 'container' | 'kernel' | 'blog'",
              ).array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'orgsFilter?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'own' | 'unwatched'").array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'reposFilter?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'skip_disabled' | 'skip_gated' | 'own' | 'own_orgs' | 'granted_access'",
              ).array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'pipelines?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type.enumerated(
                    'text-classification',
                    'token-classification',
                    'table-question-answering',
                    'question-answering',
                    'zero-shot-classification',
                    'translation',
                    'summarization',
                    'feature-extraction',
                    'text-generation',
                    'fill-mask',
                    'sentence-similarity',
                    'text-to-speech',
                    'text-to-audio',
                    'automatic-speech-recognition',
                    'audio-to-audio',
                    'audio-classification',
                    'audio-text-to-text',
                    'voice-activity-detection',
                    'depth-estimation',
                    'image-classification',
                    'object-detection',
                    'image-segmentation',
                    'text-to-image',
                    'image-to-text',
                    'image-to-image',
                    'image-to-video',
                    'unconditional-image-generation',
                    'video-classification',
                    'reinforcement-learning',
                    'robotics',
                    'tabular-classification',
                    'tabular-regression',
                    'tabular-to-text',
                    'table-to-text',
                    'multiple-choice',
                    'text-ranking',
                    'text-retrieval',
                    'time-series-forecasting',
                    'text-to-video',
                    'image-text-to-text',
                    'image-text-to-image',
                    'image-text-to-video',
                    'visual-question-answering',
                    'document-question-answering',
                    'zero-shot-image-classification',
                    'graph-ml',
                    'mask-generation',
                    'zero-shot-object-detection',
                    'text-to-3d',
                    'image-to-3d',
                    'image-feature-extraction',
                    'video-text-to-text',
                    'keypoint-detection',
                    'visual-document-retrieval',
                    'any-to-any',
                    'video-to-video',
                    'other',
                  ),
                ).array(),
              ),
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Comma-separated or array of pipeline types'),
        'exclude?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').and(
                /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
              ),
            ).array(),
          )
          .describe(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        'namespace?': type('string').describe('Namespace to filter by'),
        'includeInvitees?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'repoName?': 'string',
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | string",
        'discussionId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'discussionCollectionName?': 'string',
        'spacesTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quicksearch',
    sValidator(
      'query',
      type({
        'q?': 'string',
        'limit?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 20'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 20'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'lang?': type(
          type.enumerated(
            'aa',
            'ab',
            'ae',
            'af',
            'ak',
            'am',
            'an',
            'ar',
            'as',
            'av',
            'ay',
            'az',
            'ba',
            'be',
            'bg',
            'bh',
            'bi',
            'bm',
            'bn',
            'bo',
            'br',
            'bs',
            'ca',
            'ce',
            'ch',
            'co',
            'cr',
            'cs',
            'cu',
            'cv',
            'cy',
            'da',
            'de',
            'dv',
            'dz',
            'ee',
            'el',
            'en',
            'eo',
            'es',
            'et',
            'eu',
            'fa',
            'ff',
            'fi',
            'fj',
            'fo',
            'fr',
            'fy',
            'ga',
            'gd',
            'gl',
            'gn',
            'gu',
            'gv',
            'ha',
            'he',
            'hi',
            'ho',
            'hr',
            'ht',
            'hu',
            'hy',
            'hz',
            'ia',
            'id',
            'ie',
            'ig',
            'ii',
            'ik',
            'io',
            'is',
            'it',
            'iu',
            'ja',
            'jv',
            'ka',
            'kg',
            'ki',
            'kj',
            'kk',
            'kl',
            'km',
            'kn',
            'ko',
            'kr',
            'ks',
            'ku',
            'kv',
            'kw',
            'ky',
            'la',
            'lb',
            'lg',
            'li',
            'ln',
            'lo',
            'lt',
            'lu',
            'lv',
            'mg',
            'mh',
            'mi',
            'mk',
            'ml',
            'mn',
            'mr',
            'ms',
            'mt',
            'my',
            'na',
            'nb',
            'nd',
            'ne',
            'ng',
            'nl',
            'nn',
            'no',
            'nr',
            'nv',
            'ny',
            'oc',
            'oj',
            'om',
            'or',
            'os',
            'pa',
            'pi',
            'pl',
            'ps',
            'pt',
            'qu',
            'rm',
            'rn',
            'ro',
            'ru',
            'rw',
            'sa',
            'sc',
            'sd',
            'se',
            'sg',
            'si',
            'sk',
            'sl',
            'sm',
            'sn',
            'so',
            'sq',
            'sr',
            'ss',
            'st',
            'su',
            'sv',
            'sw',
            'ta',
            'te',
            'tg',
            'th',
            'ti',
            'tk',
            'tl',
            'tn',
            'to',
            'tr',
            'ts',
            'tt',
            'tw',
            'ty',
            'ug',
            'uk',
            'ur',
            'uz',
            've',
            'vi',
            'vo',
            'wa',
            'wo',
            'xh',
            'yi',
            'yo',
            'za',
            'zh',
            'zu',
          ),
        ).or('string'),
        'library?': type(
          type.enumerated(
            'aadya-neural',
            'acestep',
            'adapter-transformers',
            'akeratos',
            'alkove',
            'allennlp',
            'aneforge',
            'anemoi',
            'antinet',
            'araclip',
            'asimov',
            'aviation-ner',
            'asteroid',
            'audiocraft',
            'audioseal',
            'bagel-mot',
            'basalt',
            'basedecision',
            'bboxmaskpose',
            'ben2',
            'bertopic',
            'big_vision',
            'bionemo',
            'birder',
            'birefnet',
            'bm25s',
            'boltzgen',
            'cancertathomev2',
            'cartesia_pytorch',
            'cartesia_mlx',
            'causilo',
            'ccpfn',
            'champ',
            'chatterbox',
            'chaossim',
            'chat_tts',
            'chessqueries',
            'chexmix',
            'chronos-forecasting',
            'circuit-tracer',
            'clara',
            'clipscope',
            'cloud-agents',
            'collectorvision',
            'colipri',
            'cooperscene',
            'cosyvoice',
            'cotracker',
            'colpali',
            'comet',
            'cortiq',
            'cosmos',
            'cxr-foundation',
            'deepforest',
            'depth-anything-v2',
            'depth-pro',
            'derm-foundation',
            'describe-anything',
            'dewml',
            'dia-tts',
            'dia2',
            'diff-interpretation-tuning',
            'diffree',
            'diffusers',
            'diffusionkit',
            'docking-at-home',
            'doctr',
            'drinkme',
            'duo-world-model',
            'edsnlp',
            'egohand',
            'elm',
            'encoderfile',
            'ensomi',
            'espnet',
            'eupe',
            'fahr-face',
            'fairseq',
            'fastai',
            'fastprint',
            'fasttext',
            'fixer',
            'flair',
            'flexray',
            'flextab',
            'fme',
            'fse',
            'gaussianformer',
            'gemma.cpp',
            'geometry-crafter',
            'gliformer',
            'gliner',
            'gliner2',
            'glm-tts',
            'glyd',
            'glyph-byt5',
            'granite-library',
            'grok',
            'habibi-tts',
            'hallo',
            'minimax-h3',
            'mect',
            'hermes',
            'holomotion',
            'hezar',
            'hrx-loom',
            'htrflow',
            'hunyuan-dit',
            'hunyuan3d-2',
            'hunyuanworld-voyager',
            'hy-worldplay',
            'hy-world-2',
            'image-matching-models',
            'imstoucan',
            'index-tts',
            'infinitetalk',
            'infinite-you',
            'intellifold',
            'inworld-sava',
            'inworld-voice-isolation',
            'ising-decoding',
            'jev-style',
            'keras',
            'tf-keras',
            'keras-hub',
            'zeromodels',
            'kernels',
            'kimi-audio',
            'kittentts',
            'konfai',
            'kronos',
            'k2',
            'lyra-2.0',
            'lagernvs',
            'laya',
            'ltx',
            'lightning-ir',
            'liteparse',
            'litert',
            'litert-lm',
            'lerobot',
            'libreyolo',
            'lightglue',
            'limx-dynamics',
            'lingbot-map',
            'liveportrait',
            'longcat-video-avatar-1.5',
            'linnet-tts',
            'llama-cpp-python',
            'mini-omni2',
            'mindspore',
            'magi-1',
            'magenta-realtime',
            'magenta-realtime-2',
            'mamba-ssm',
            'manas-1',
            'mars5-tts',
            'matanyone',
            'mediapipe',
            'memra',
            'mesh-anything',
            'merlin',
            'medvae',
            'mflux',
            'microduck',
            'minicpm-ocr',
            'mitie',
            'mjlab',
            'ml-agents',
            'ml-sharp',
            'mlx',
            'mlx-image',
            'mlc-llm',
            'mlpf',
            'model2vec',
            'mobilint',
            'montreal-forced-aligner',
            'moshi',
            'mtvcraft',
            'multimolecule',
            'nemo',
            'neurobrix',
            'ninfer',
            'nobg',
            'nv-medtech',
            'onnxruntime-genai',
            'open-oasis',
            'open_clip',
            'openasr',
            'opendde',
            'opendecision',
            'openpeerllm',
            'open-sora',
            'outetts',
            'paddlenlp',
            'PaddleOCR',
            'peft',
            'perception-encoder',
            'phantom-wan',
            'pika-h3-flex',
            'piper',
            'pixeldense',
            'pocket-tts',
            'pqgan',
            'protomotions',
            'pruna-ai',
            'pxia',
            'pyannote-audio',
            'py-feat',
            'pythae',
            'quantumpeer',
            'qwen3_tts',
            'recurrentgemma',
            'redefiner',
            'relik',
            'refiners',
            'renderformer',
            'reverb',
            'reverb-tts',
            'rkllm',
            'robo-orchard-lab',
            'routee-powertrain',
            'rt-detr-hand-detector-v1',
            'rwkv',
            's1s2',
            'saelens',
            'sage-music',
            'scail-2',
            'sam2',
            'sam-3d-body',
            'sam-3d-objects',
            'same',
            'sample-factory',
            'sap-case',
            'sap-rpt-1-oss',
            'sapiens',
            'sapiens2',
            'seedvr',
            'self-forcing',
            'sentence-transformers',
            'setfit',
            'shadow',
            'sklearn',
            'spacy',
            'span-marker',
            'speechbrain',
            'ssr-speech',
            'stable-audio-3',
            'stable-audio-tools',
            'monkeyocr',
            'diffusion-single-file',
            'seed-story',
            'skala',
            'soloaudio',
            'songbloom',
            'stable-baselines3',
            'stanza',
            'strands-decider',
            'supertonic',
            'svdtrunc',
            'swarmformer',
            'synthefy-migas',
            'f5-tts',
            'genmo',
            'tencent-song-generation',
            'tensorflowtts',
            'tensorrt',
            'tabpfn',
            'terratorch',
            'tic-clip',
            'timesfm',
            'timee-ts',
            'timm',
            'tirex',
            'tirex-2',
            'torchgeo',
            'torch-pointcloud',
            'transformers',
            'transformers.js',
            'trellis',
            'trellis2',
            'tunejury',
            'ultralytics',
            'unitree-rl',
            'univa',
            'uni-3dar',
            'unity-sentis',
            'sana',
            'videoprism',
            'verto-asr',
            'vfi-mamba',
            'vismatch',
            'lvface',
            'voicecraft',
            'voxcpm',
            'vui',
            'vqweb',
            'vibevoice',
            'videox_fun',
            'wan2.2',
            'wavegen',
            'wham',
            'whisperkit',
            'wilddet3d',
            'yhatmodels',
            'yolov10',
            'yolov26',
            'zao-lib',
            'zipsplat',
            'zonos',
            '3dtopia-xl',
          ),
        ).or('string'),
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'model' | 'dataset' | 'space' | 'org' | 'user' | 'paper' | 'collection' | 'bucket' | 'container' | 'kernel' | 'blog'",
              ).array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'orgsFilter?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'own' | 'unwatched'").array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'reposFilter?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'skip_disabled' | 'skip_gated' | 'own' | 'own_orgs' | 'granted_access'",
              ).array(),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'pipelines?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type.enumerated(
                    'text-classification',
                    'token-classification',
                    'table-question-answering',
                    'question-answering',
                    'zero-shot-classification',
                    'translation',
                    'summarization',
                    'feature-extraction',
                    'text-generation',
                    'fill-mask',
                    'sentence-similarity',
                    'text-to-speech',
                    'text-to-audio',
                    'automatic-speech-recognition',
                    'audio-to-audio',
                    'audio-classification',
                    'audio-text-to-text',
                    'voice-activity-detection',
                    'depth-estimation',
                    'image-classification',
                    'object-detection',
                    'image-segmentation',
                    'text-to-image',
                    'image-to-text',
                    'image-to-image',
                    'image-to-video',
                    'unconditional-image-generation',
                    'video-classification',
                    'reinforcement-learning',
                    'robotics',
                    'tabular-classification',
                    'tabular-regression',
                    'tabular-to-text',
                    'table-to-text',
                    'multiple-choice',
                    'text-ranking',
                    'text-retrieval',
                    'time-series-forecasting',
                    'text-to-video',
                    'image-text-to-text',
                    'image-text-to-image',
                    'image-text-to-video',
                    'visual-question-answering',
                    'document-question-answering',
                    'zero-shot-image-classification',
                    'graph-ml',
                    'mask-generation',
                    'zero-shot-object-detection',
                    'text-to-3d',
                    'image-to-3d',
                    'image-feature-extraction',
                    'video-text-to-text',
                    'keypoint-detection',
                    'visual-document-retrieval',
                    'any-to-any',
                    'video-to-video',
                    'other',
                  ),
                ).array(),
              ),
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Comma-separated or array of pipeline types'),
        'exclude?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').and(
                /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
              ),
            ).array(),
          )
          .describe(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        'namespace?': type('string').describe('Namespace to filter by'),
        'includeInvitees?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'repoName?': 'string',
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | string",
        'discussionId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'discussionCollectionName?': 'string',
        'spacesTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'json',
      type({
        'q?': 'string',
        'limit?':
          'number.integer >= 1 & number.integer <= 20 | number.integer >= 1 & number.integer <= 20',
        'lang?': type(
          type.enumerated(
            'aa',
            'ab',
            'ae',
            'af',
            'ak',
            'am',
            'an',
            'ar',
            'as',
            'av',
            'ay',
            'az',
            'ba',
            'be',
            'bg',
            'bh',
            'bi',
            'bm',
            'bn',
            'bo',
            'br',
            'bs',
            'ca',
            'ce',
            'ch',
            'co',
            'cr',
            'cs',
            'cu',
            'cv',
            'cy',
            'da',
            'de',
            'dv',
            'dz',
            'ee',
            'el',
            'en',
            'eo',
            'es',
            'et',
            'eu',
            'fa',
            'ff',
            'fi',
            'fj',
            'fo',
            'fr',
            'fy',
            'ga',
            'gd',
            'gl',
            'gn',
            'gu',
            'gv',
            'ha',
            'he',
            'hi',
            'ho',
            'hr',
            'ht',
            'hu',
            'hy',
            'hz',
            'ia',
            'id',
            'ie',
            'ig',
            'ii',
            'ik',
            'io',
            'is',
            'it',
            'iu',
            'ja',
            'jv',
            'ka',
            'kg',
            'ki',
            'kj',
            'kk',
            'kl',
            'km',
            'kn',
            'ko',
            'kr',
            'ks',
            'ku',
            'kv',
            'kw',
            'ky',
            'la',
            'lb',
            'lg',
            'li',
            'ln',
            'lo',
            'lt',
            'lu',
            'lv',
            'mg',
            'mh',
            'mi',
            'mk',
            'ml',
            'mn',
            'mr',
            'ms',
            'mt',
            'my',
            'na',
            'nb',
            'nd',
            'ne',
            'ng',
            'nl',
            'nn',
            'no',
            'nr',
            'nv',
            'ny',
            'oc',
            'oj',
            'om',
            'or',
            'os',
            'pa',
            'pi',
            'pl',
            'ps',
            'pt',
            'qu',
            'rm',
            'rn',
            'ro',
            'ru',
            'rw',
            'sa',
            'sc',
            'sd',
            'se',
            'sg',
            'si',
            'sk',
            'sl',
            'sm',
            'sn',
            'so',
            'sq',
            'sr',
            'ss',
            'st',
            'su',
            'sv',
            'sw',
            'ta',
            'te',
            'tg',
            'th',
            'ti',
            'tk',
            'tl',
            'tn',
            'to',
            'tr',
            'ts',
            'tt',
            'tw',
            'ty',
            'ug',
            'uk',
            'ur',
            'uz',
            've',
            'vi',
            'vo',
            'wa',
            'wo',
            'xh',
            'yi',
            'yo',
            'za',
            'zh',
            'zu',
          ),
        ).or('string'),
        'library?': type(
          type.enumerated(
            'aadya-neural',
            'acestep',
            'adapter-transformers',
            'akeratos',
            'alkove',
            'allennlp',
            'aneforge',
            'anemoi',
            'antinet',
            'araclip',
            'asimov',
            'aviation-ner',
            'asteroid',
            'audiocraft',
            'audioseal',
            'bagel-mot',
            'basalt',
            'basedecision',
            'bboxmaskpose',
            'ben2',
            'bertopic',
            'big_vision',
            'bionemo',
            'birder',
            'birefnet',
            'bm25s',
            'boltzgen',
            'cancertathomev2',
            'cartesia_pytorch',
            'cartesia_mlx',
            'causilo',
            'ccpfn',
            'champ',
            'chatterbox',
            'chaossim',
            'chat_tts',
            'chessqueries',
            'chexmix',
            'chronos-forecasting',
            'circuit-tracer',
            'clara',
            'clipscope',
            'cloud-agents',
            'collectorvision',
            'colipri',
            'cooperscene',
            'cosyvoice',
            'cotracker',
            'colpali',
            'comet',
            'cortiq',
            'cosmos',
            'cxr-foundation',
            'deepforest',
            'depth-anything-v2',
            'depth-pro',
            'derm-foundation',
            'describe-anything',
            'dewml',
            'dia-tts',
            'dia2',
            'diff-interpretation-tuning',
            'diffree',
            'diffusers',
            'diffusionkit',
            'docking-at-home',
            'doctr',
            'drinkme',
            'duo-world-model',
            'edsnlp',
            'egohand',
            'elm',
            'encoderfile',
            'ensomi',
            'espnet',
            'eupe',
            'fahr-face',
            'fairseq',
            'fastai',
            'fastprint',
            'fasttext',
            'fixer',
            'flair',
            'flexray',
            'flextab',
            'fme',
            'fse',
            'gaussianformer',
            'gemma.cpp',
            'geometry-crafter',
            'gliformer',
            'gliner',
            'gliner2',
            'glm-tts',
            'glyd',
            'glyph-byt5',
            'granite-library',
            'grok',
            'habibi-tts',
            'hallo',
            'minimax-h3',
            'mect',
            'hermes',
            'holomotion',
            'hezar',
            'hrx-loom',
            'htrflow',
            'hunyuan-dit',
            'hunyuan3d-2',
            'hunyuanworld-voyager',
            'hy-worldplay',
            'hy-world-2',
            'image-matching-models',
            'imstoucan',
            'index-tts',
            'infinitetalk',
            'infinite-you',
            'intellifold',
            'inworld-sava',
            'inworld-voice-isolation',
            'ising-decoding',
            'jev-style',
            'keras',
            'tf-keras',
            'keras-hub',
            'zeromodels',
            'kernels',
            'kimi-audio',
            'kittentts',
            'konfai',
            'kronos',
            'k2',
            'lyra-2.0',
            'lagernvs',
            'laya',
            'ltx',
            'lightning-ir',
            'liteparse',
            'litert',
            'litert-lm',
            'lerobot',
            'libreyolo',
            'lightglue',
            'limx-dynamics',
            'lingbot-map',
            'liveportrait',
            'longcat-video-avatar-1.5',
            'linnet-tts',
            'llama-cpp-python',
            'mini-omni2',
            'mindspore',
            'magi-1',
            'magenta-realtime',
            'magenta-realtime-2',
            'mamba-ssm',
            'manas-1',
            'mars5-tts',
            'matanyone',
            'mediapipe',
            'memra',
            'mesh-anything',
            'merlin',
            'medvae',
            'mflux',
            'microduck',
            'minicpm-ocr',
            'mitie',
            'mjlab',
            'ml-agents',
            'ml-sharp',
            'mlx',
            'mlx-image',
            'mlc-llm',
            'mlpf',
            'model2vec',
            'mobilint',
            'montreal-forced-aligner',
            'moshi',
            'mtvcraft',
            'multimolecule',
            'nemo',
            'neurobrix',
            'ninfer',
            'nobg',
            'nv-medtech',
            'onnxruntime-genai',
            'open-oasis',
            'open_clip',
            'openasr',
            'opendde',
            'opendecision',
            'openpeerllm',
            'open-sora',
            'outetts',
            'paddlenlp',
            'PaddleOCR',
            'peft',
            'perception-encoder',
            'phantom-wan',
            'pika-h3-flex',
            'piper',
            'pixeldense',
            'pocket-tts',
            'pqgan',
            'protomotions',
            'pruna-ai',
            'pxia',
            'pyannote-audio',
            'py-feat',
            'pythae',
            'quantumpeer',
            'qwen3_tts',
            'recurrentgemma',
            'redefiner',
            'relik',
            'refiners',
            'renderformer',
            'reverb',
            'reverb-tts',
            'rkllm',
            'robo-orchard-lab',
            'routee-powertrain',
            'rt-detr-hand-detector-v1',
            'rwkv',
            's1s2',
            'saelens',
            'sage-music',
            'scail-2',
            'sam2',
            'sam-3d-body',
            'sam-3d-objects',
            'same',
            'sample-factory',
            'sap-case',
            'sap-rpt-1-oss',
            'sapiens',
            'sapiens2',
            'seedvr',
            'self-forcing',
            'sentence-transformers',
            'setfit',
            'shadow',
            'sklearn',
            'spacy',
            'span-marker',
            'speechbrain',
            'ssr-speech',
            'stable-audio-3',
            'stable-audio-tools',
            'monkeyocr',
            'diffusion-single-file',
            'seed-story',
            'skala',
            'soloaudio',
            'songbloom',
            'stable-baselines3',
            'stanza',
            'strands-decider',
            'supertonic',
            'svdtrunc',
            'swarmformer',
            'synthefy-migas',
            'f5-tts',
            'genmo',
            'tencent-song-generation',
            'tensorflowtts',
            'tensorrt',
            'tabpfn',
            'terratorch',
            'tic-clip',
            'timesfm',
            'timee-ts',
            'timm',
            'tirex',
            'tirex-2',
            'torchgeo',
            'torch-pointcloud',
            'transformers',
            'transformers.js',
            'trellis',
            'trellis2',
            'tunejury',
            'ultralytics',
            'unitree-rl',
            'univa',
            'uni-3dar',
            'unity-sentis',
            'sana',
            'videoprism',
            'verto-asr',
            'vfi-mamba',
            'vismatch',
            'lvface',
            'voicecraft',
            'voxcpm',
            'vui',
            'vqweb',
            'vibevoice',
            'videox_fun',
            'wan2.2',
            'wavegen',
            'wham',
            'whisperkit',
            'wilddet3d',
            'yhatmodels',
            'yolov10',
            'yolov26',
            'zao-lib',
            'zipsplat',
            'zonos',
            '3dtopia-xl',
          ),
        ).or('string'),
        'type?': type(
          type(
            "'model' | 'dataset' | 'space' | 'org' | 'user' | 'paper' | 'collection' | 'bucket' | 'container' | 'kernel' | 'blog'",
          ).array(),
        ).or('string[]'),
        'orgsFilter?': type(type("'own' | 'unwatched'").array()).or('string[]'),
        'reposFilter?': type(
          type("'skip_disabled' | 'skip_gated' | 'own' | 'own_orgs' | 'granted_access'").array(),
        ).or('string[]'),
        'pipelines?': type(
          type(
            type.enumerated(
              'text-classification',
              'token-classification',
              'table-question-answering',
              'question-answering',
              'zero-shot-classification',
              'translation',
              'summarization',
              'feature-extraction',
              'text-generation',
              'fill-mask',
              'sentence-similarity',
              'text-to-speech',
              'text-to-audio',
              'automatic-speech-recognition',
              'audio-to-audio',
              'audio-classification',
              'audio-text-to-text',
              'voice-activity-detection',
              'depth-estimation',
              'image-classification',
              'object-detection',
              'image-segmentation',
              'text-to-image',
              'image-to-text',
              'image-to-image',
              'image-to-video',
              'unconditional-image-generation',
              'video-classification',
              'reinforcement-learning',
              'robotics',
              'tabular-classification',
              'tabular-regression',
              'tabular-to-text',
              'table-to-text',
              'multiple-choice',
              'text-ranking',
              'text-retrieval',
              'time-series-forecasting',
              'text-to-video',
              'image-text-to-text',
              'image-text-to-image',
              'image-text-to-video',
              'visual-question-answering',
              'document-question-answering',
              'zero-shot-image-classification',
              'graph-ml',
              'mask-generation',
              'zero-shot-object-detection',
              'text-to-3d',
              'image-to-3d',
              'image-feature-extraction',
              'video-text-to-text',
              'keypoint-detection',
              'visual-document-retrieval',
              'any-to-any',
              'video-to-video',
              'other',
            ),
          ).array(),
        )
          .or('string | string[]')
          .describe('Comma-separated or array of pipeline types'),
        'exclude?': type(
          type('string').and(
            /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
          ),
        )
          .array()
          .describe(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        'namespace?': type('string').describe('Namespace to filter by'),
        'includeInvitees?': 'boolean | string',
        'repoName?': 'string',
        'repoType?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container' | string",
        'discussionId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'discussionCollectionName?': 'string',
        'spacesTags?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/search/full-text',
    sValidator(
      'query',
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'filter?': type('string').narrow(
          (data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/hardware', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/templates', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/zero-gpu/quota', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
        'description?': 'string',
        'value?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('json', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
        'description?': 'string',
        'value?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('json', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/duplicate',
    sValidator('param', type({ repoType: "'spaces'", namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        repository: 'string',
        'private?': 'boolean',
        'visibility?': "'private' | 'public' | 'protected'",
        'resourceGroupId?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).or('null'),
        'hardware?': type.enumerated(
          'cpu-basic',
          'cpu-upgrade',
          'cpu-performance',
          'cpu-xl',
          'sprx8',
          'zero-a10g',
          't4-small',
          't4-medium',
          'l4x1',
          'l4x4',
          'l40sx1',
          'l40sx4',
          'l40sx8',
          'a10g-small',
          'a10g-large',
          'a10g-largex2',
          'a10g-largex4',
          'a100-large',
          'a100x4',
          'a100x8',
          'h200',
          'h200x2',
          'h200x4',
          'h200x8',
          'rtx-pro-6000',
          'rtx-pro-6000x2',
          'rtx-pro-6000x4',
          'rtx-pro-6000x8',
          'inf2x6',
          '',
        ),
        'sleepTimeSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | -1',
        'secrets?': type(
          type({
            key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
            'description?': 'string',
            value: 'string',
          }),
        ).array(),
        'variables?': type(
          type({
            key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
            'description?': 'string',
            value: 'string',
          }),
        ).array(),
        'volumes?': type(
          type({
            type: "'bucket' | 'model' | 'dataset' | 'space'",
            source: type('string').describe(
              "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
            ),
            mountPath: type('string')
              .and(/^\/.*/)
              .describe("Mount path inside the container, e.g. '/data'"),
            'revision?': type('string').describe(
              "Git revision (only for repos, defaults to 'main')",
            ),
            'readOnly?': type('boolean').describe(
              'Read-only mount (true for repos, false default for buckets)',
            ),
            'path?': type('string').describe(
              "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
            ),
          }),
        )
          .array()
          .describe('HuggingFace Buckets or Repos to mount as volumes in the duplicated Space.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/duplicate/status',
    sValidator(
      'param',
      type({ repoType: "'models' | 'datasets' | 'spaces'", namespace: 'string', repo: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/create',
    sValidator(
      'json',
      type(
        type(
          type(
            type({
              name: 'string',
              'organization?': 'string | null',
              'region?': type("'us' | 'eu'").describe('The region where the repository is hosted.'),
              'license?': type
                .enumerated(
                  'apache-2.0',
                  'mit',
                  'openrail',
                  'bigscience-openrail-m',
                  'creativeml-openrail-m',
                  'bigscience-bloom-rail-1.0',
                  'bigcode-openrail-m',
                  'afl-3.0',
                  'artistic-2.0',
                  'bsl-1.0',
                  'bsd',
                  'bsd-2-clause',
                  'bsd-3-clause',
                  'bsd-3-clause-clear',
                  'c-uda',
                  'cc',
                  'cc0-1.0',
                  'cc-by-2.0',
                  'cc-by-2.5',
                  'cc-by-3.0',
                  'cc-by-4.0',
                  'cc-by-sa-3.0',
                  'cc-by-sa-4.0',
                  'cc-by-nc-2.0',
                  'cc-by-nc-3.0',
                  'cc-by-nc-4.0',
                  'cc-by-nd-4.0',
                  'cc-by-nc-nd-3.0',
                  'cc-by-nc-nd-4.0',
                  'cc-by-nc-sa-2.0',
                  'cc-by-nc-sa-3.0',
                  'cc-by-nc-sa-4.0',
                  'cdla-sharing-1.0',
                  'cdla-permissive-1.0',
                  'cdla-permissive-2.0',
                  'wtfpl',
                  'ecl-2.0',
                  'epl-1.0',
                  'epl-2.0',
                  'etalab-2.0',
                  'eupl-1.1',
                  'eupl-1.2',
                  'agpl-3.0',
                  'gfdl',
                  'gpl',
                  'gpl-2.0',
                  'gpl-3.0',
                  'lgpl',
                  'lgpl-2.1',
                  'lgpl-3.0',
                  'isc',
                  'h-research',
                  'intel-research',
                  'lppl-1.3c',
                  'ms-pl',
                  'apple-ascl',
                  'apple-amlr',
                  'mpl-2.0',
                  'odc-by',
                  'odbl',
                  'openmdw-1.0',
                  'openmdw-1.1',
                  'openrail++',
                  'osl-3.0',
                  'postgresql',
                  'ofl-1.1',
                  'ncsa',
                  'unlicense',
                  'zlib',
                  'pddl',
                  'lgpl-lr',
                  'deepfloyd-if-license',
                  'fair-noncommercial-research-license',
                  'llama2',
                  'llama3',
                  'llama3.1',
                  'llama3.2',
                  'llama3.3',
                  'llama4',
                  'grok2-community',
                  'gemma',
                  'unknown',
                  'other',
                )
                .describe(
                  "The license of the repository. You can select 'Other' if your license is not in the list",
                ),
              'license_name?': type('string').and(/^[a-z0-9-.]+$/),
              'license_link?': "'LICENSE' | 'LICENSE.md' | string.url",
              'private?': type('boolean | null').describe(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
              'visibility?': type("'private' | 'public' | 'protected'").describe(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
              'resourceGroupId?': type(
                type('string')
                  .and(/^[0-9a-fA-F]{24}$/)
                  .narrow(
                    (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                  ),
              ).or('null'),
              'files?': type(
                type({ content: 'string', path: 'string', 'encoding?': "'utf-8' | 'base64'" }),
              ).array(),
              type: "'dataset'",
            }),
          ).or(
            type({
              name: 'string',
              'organization?': 'string | null',
              'region?': type("'us' | 'eu'").describe('The region where the repository is hosted.'),
              'license?': type
                .enumerated(
                  'apache-2.0',
                  'mit',
                  'openrail',
                  'bigscience-openrail-m',
                  'creativeml-openrail-m',
                  'bigscience-bloom-rail-1.0',
                  'bigcode-openrail-m',
                  'afl-3.0',
                  'artistic-2.0',
                  'bsl-1.0',
                  'bsd',
                  'bsd-2-clause',
                  'bsd-3-clause',
                  'bsd-3-clause-clear',
                  'c-uda',
                  'cc',
                  'cc0-1.0',
                  'cc-by-2.0',
                  'cc-by-2.5',
                  'cc-by-3.0',
                  'cc-by-4.0',
                  'cc-by-sa-3.0',
                  'cc-by-sa-4.0',
                  'cc-by-nc-2.0',
                  'cc-by-nc-3.0',
                  'cc-by-nc-4.0',
                  'cc-by-nd-4.0',
                  'cc-by-nc-nd-3.0',
                  'cc-by-nc-nd-4.0',
                  'cc-by-nc-sa-2.0',
                  'cc-by-nc-sa-3.0',
                  'cc-by-nc-sa-4.0',
                  'cdla-sharing-1.0',
                  'cdla-permissive-1.0',
                  'cdla-permissive-2.0',
                  'wtfpl',
                  'ecl-2.0',
                  'epl-1.0',
                  'epl-2.0',
                  'etalab-2.0',
                  'eupl-1.1',
                  'eupl-1.2',
                  'agpl-3.0',
                  'gfdl',
                  'gpl',
                  'gpl-2.0',
                  'gpl-3.0',
                  'lgpl',
                  'lgpl-2.1',
                  'lgpl-3.0',
                  'isc',
                  'h-research',
                  'intel-research',
                  'lppl-1.3c',
                  'ms-pl',
                  'apple-ascl',
                  'apple-amlr',
                  'mpl-2.0',
                  'odc-by',
                  'odbl',
                  'openmdw-1.0',
                  'openmdw-1.1',
                  'openrail++',
                  'osl-3.0',
                  'postgresql',
                  'ofl-1.1',
                  'ncsa',
                  'unlicense',
                  'zlib',
                  'pddl',
                  'lgpl-lr',
                  'deepfloyd-if-license',
                  'fair-noncommercial-research-license',
                  'llama2',
                  'llama3',
                  'llama3.1',
                  'llama3.2',
                  'llama3.3',
                  'llama4',
                  'grok2-community',
                  'gemma',
                  'unknown',
                  'other',
                )
                .describe(
                  "The license of the repository. You can select 'Other' if your license is not in the list",
                ),
              'license_name?': type('string').and(/^[a-z0-9-.]+$/),
              'license_link?': "'LICENSE' | 'LICENSE.md' | string.url",
              'private?': type('boolean | null').describe(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
              'visibility?': type("'private' | 'public' | 'protected'").describe(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
              'resourceGroupId?': type(
                type('string')
                  .and(/^[0-9a-fA-F]{24}$/)
                  .narrow(
                    (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                  ),
              ).or('null'),
              'files?': type(
                type({ content: 'string', path: 'string', 'encoding?': "'utf-8' | 'base64'" }),
              ).array(),
              'type?': "'model'",
            }),
          ),
        ).or(
          type({
            name: 'string',
            'organization?': 'string | null',
            'region?': type("'us' | 'eu'").describe('The region where the repository is hosted.'),
            'license?': type
              .enumerated(
                'apache-2.0',
                'mit',
                'openrail',
                'bigscience-openrail-m',
                'creativeml-openrail-m',
                'bigscience-bloom-rail-1.0',
                'bigcode-openrail-m',
                'afl-3.0',
                'artistic-2.0',
                'bsl-1.0',
                'bsd',
                'bsd-2-clause',
                'bsd-3-clause',
                'bsd-3-clause-clear',
                'c-uda',
                'cc',
                'cc0-1.0',
                'cc-by-2.0',
                'cc-by-2.5',
                'cc-by-3.0',
                'cc-by-4.0',
                'cc-by-sa-3.0',
                'cc-by-sa-4.0',
                'cc-by-nc-2.0',
                'cc-by-nc-3.0',
                'cc-by-nc-4.0',
                'cc-by-nd-4.0',
                'cc-by-nc-nd-3.0',
                'cc-by-nc-nd-4.0',
                'cc-by-nc-sa-2.0',
                'cc-by-nc-sa-3.0',
                'cc-by-nc-sa-4.0',
                'cdla-sharing-1.0',
                'cdla-permissive-1.0',
                'cdla-permissive-2.0',
                'wtfpl',
                'ecl-2.0',
                'epl-1.0',
                'epl-2.0',
                'etalab-2.0',
                'eupl-1.1',
                'eupl-1.2',
                'agpl-3.0',
                'gfdl',
                'gpl',
                'gpl-2.0',
                'gpl-3.0',
                'lgpl',
                'lgpl-2.1',
                'lgpl-3.0',
                'isc',
                'h-research',
                'intel-research',
                'lppl-1.3c',
                'ms-pl',
                'apple-ascl',
                'apple-amlr',
                'mpl-2.0',
                'odc-by',
                'odbl',
                'openmdw-1.0',
                'openmdw-1.1',
                'openrail++',
                'osl-3.0',
                'postgresql',
                'ofl-1.1',
                'ncsa',
                'unlicense',
                'zlib',
                'pddl',
                'lgpl-lr',
                'deepfloyd-if-license',
                'fair-noncommercial-research-license',
                'llama2',
                'llama3',
                'llama3.1',
                'llama3.2',
                'llama3.3',
                'llama4',
                'grok2-community',
                'gemma',
                'unknown',
                'other',
              )
              .describe(
                "The license of the repository. You can select 'Other' if your license is not in the list",
              ),
            'license_name?': type('string').and(/^[a-z0-9-.]+$/),
            'license_link?': "'LICENSE' | 'LICENSE.md' | string.url",
            'private?': type('boolean | null').describe(
              'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
            ),
            'visibility?': type("'private' | 'public' | 'protected'").describe(
              'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
            ),
            'resourceGroupId?': type(
              type('string')
                .and(/^[0-9a-fA-F]{24}$/)
                .narrow(
                  (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                ),
            ).or('null'),
            'files?': type(
              type({ content: 'string', path: 'string', 'encoding?': "'utf-8' | 'base64'" }),
            ).array(),
            type: "'kernel'",
          }),
        ),
      ).or(
        type({
          name: 'string',
          'organization?': 'string | null',
          'region?': type("'us' | 'eu'").describe('The region where the repository is hosted.'),
          'license?': type
            .enumerated(
              'apache-2.0',
              'mit',
              'openrail',
              'bigscience-openrail-m',
              'creativeml-openrail-m',
              'bigscience-bloom-rail-1.0',
              'bigcode-openrail-m',
              'afl-3.0',
              'artistic-2.0',
              'bsl-1.0',
              'bsd',
              'bsd-2-clause',
              'bsd-3-clause',
              'bsd-3-clause-clear',
              'c-uda',
              'cc',
              'cc0-1.0',
              'cc-by-2.0',
              'cc-by-2.5',
              'cc-by-3.0',
              'cc-by-4.0',
              'cc-by-sa-3.0',
              'cc-by-sa-4.0',
              'cc-by-nc-2.0',
              'cc-by-nc-3.0',
              'cc-by-nc-4.0',
              'cc-by-nd-4.0',
              'cc-by-nc-nd-3.0',
              'cc-by-nc-nd-4.0',
              'cc-by-nc-sa-2.0',
              'cc-by-nc-sa-3.0',
              'cc-by-nc-sa-4.0',
              'cdla-sharing-1.0',
              'cdla-permissive-1.0',
              'cdla-permissive-2.0',
              'wtfpl',
              'ecl-2.0',
              'epl-1.0',
              'epl-2.0',
              'etalab-2.0',
              'eupl-1.1',
              'eupl-1.2',
              'agpl-3.0',
              'gfdl',
              'gpl',
              'gpl-2.0',
              'gpl-3.0',
              'lgpl',
              'lgpl-2.1',
              'lgpl-3.0',
              'isc',
              'h-research',
              'intel-research',
              'lppl-1.3c',
              'ms-pl',
              'apple-ascl',
              'apple-amlr',
              'mpl-2.0',
              'odc-by',
              'odbl',
              'openmdw-1.0',
              'openmdw-1.1',
              'openrail++',
              'osl-3.0',
              'postgresql',
              'ofl-1.1',
              'ncsa',
              'unlicense',
              'zlib',
              'pddl',
              'lgpl-lr',
              'deepfloyd-if-license',
              'fair-noncommercial-research-license',
              'llama2',
              'llama3',
              'llama3.1',
              'llama3.2',
              'llama3.3',
              'llama4',
              'grok2-community',
              'gemma',
              'unknown',
              'other',
            )
            .describe(
              "The license of the repository. You can select 'Other' if your license is not in the list",
            ),
          'license_name?': type('string').and(/^[a-z0-9-.]+$/),
          'license_link?': "'LICENSE' | 'LICENSE.md' | string.url",
          'private?': type('boolean | null').describe(
            'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
          ),
          'visibility?': type("'private' | 'public' | 'protected'").describe(
            'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
          ),
          'resourceGroupId?': type(
            type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          ).or('null'),
          'files?': type(
            type({ content: 'string', path: 'string', 'encoding?': "'utf-8' | 'base64'" }),
          ).array(),
          type: "'space'",
          'template?': 'string',
          'short_description?': type('string').narrow(
            (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
          ),
          'hardware?': type
            .enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
              'zerogpu',
            )
            .describe(
              "The hardware flavor of the space. If you select 'zero-a10g' or 'zerogpu', the SDK must be Gradio.",
            ),
          'secrets?': type(
            type({
              key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
              'description?': 'string',
              value: 'string',
            }),
          ).array(),
          'variables?': type(
            type({
              key: type('string').and(/^[a-zA-Z][_a-zA-Z0-9]*$/),
              'description?': 'string',
              value: 'string',
            }),
          ).array(),
          'sleepTimeSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | -1',
          'volumes?': type(
            type({
              type: "'bucket' | 'model' | 'dataset' | 'space'",
              source: type('string').describe(
                "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
              ),
              mountPath: type('string')
                .and(/^\/.*/)
                .describe("Mount path inside the container, e.g. '/data'"),
              'revision?': type('string').describe(
                "Git revision (only for repos, defaults to 'main')",
              ),
              'readOnly?': type('boolean').describe(
                'Read-only mount (true for repos, false default for buckets)',
              ),
              'path?': type('string').describe(
                "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
              ),
            }),
          )
            .array()
            .describe('HuggingFace Buckets or Repos to mount as volumes in the Space container.'),
          sdk: type("'gradio' | 'docker' | 'static'").describe(
            'The Space SDK. `static` is free for everyone. `gradio` and `docker` run on compute: on the free `cpu-basic` flavor they require a subscription (PRO for users, Team/Enterprise for orgs), while paid hardware only requires billing (a payment method and prepaid credits).',
          ),
          'sdkVersion?': 'string | null',
          'devModeEnabled?': 'boolean',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/move',
    sValidator(
      'json',
      type({
        fromRepo: 'string',
        toRepo: 'string',
        'type?': "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      type({ repoType: "'datasets'", namespace: 'string', repo: 'string', id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      type({ repoType: "'datasets'", namespace: 'string', repo: 'string', id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'private?': 'boolean',
        'sql?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide',
    sValidator(
      'param',
      type({ repoType: "'datasets'", namespace: 'string', repo: 'string', id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed',
    sValidator('param', type({ repoType: "'datasets'", namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        sql: 'string',
        title: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'private?': 'boolean',
        views: type(
          type(type({ key: 'string', displayName: 'string', viewName: 'string' })).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/spaces/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'header',
      type({
        'range?': type('string').describe('The range in bytes of the file to download'),
        'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
          'Returns json information about the XET file info - if the file is a xet file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/datasets/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'header',
      type({
        'range?': type('string').describe('The range in bytes of the file to download'),
        'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
          'Returns json information about the XET file info - if the file is a xet file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/models/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'header',
      type({
        'range?': type('string').describe('The range in bytes of the file to download'),
        'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
          'Returns json information about the XET file info - if the file is a xet file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/cancel',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/cancel',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        status: "'pending' | 'accepted' | 'rejected' | 'reset'",
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 1000'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'q?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe(
            'Search requests by requester username, fullname, email, email domain or verified organization',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        status: "'pending' | 'accepted' | 'rejected' | 'reset'",
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 1000'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'q?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe(
            'Search requests by requester username, fullname, email, email domain or verified organization',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/handle',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            status: "'accepted' | 'rejected' | 'pending' | 'reset'",
            'rejectionReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'resetReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            requestId: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
              .describe(
                "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
              ),
          }),
        ).or(
          type({
            status: "'accepted' | 'rejected' | 'pending' | 'reset'",
            'rejectionReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'resetReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            userId: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ),
      ).or(
        type({
          status: "'accepted' | 'rejected' | 'pending' | 'reset'",
          'rejectionReason?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'resetReason?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          user: 'string',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/handle',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            status: "'accepted' | 'rejected' | 'pending' | 'reset'",
            'rejectionReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'resetReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            requestId: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
              .describe(
                "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
              ),
          }),
        ).or(
          type({
            status: "'accepted' | 'rejected' | 'pending' | 'reset'",
            'rejectionReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            'resetReason?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
            userId: type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ),
      ).or(
        type({
          status: "'accepted' | 'rejected' | 'pending' | 'reset'",
          'rejectionReason?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          'resetReason?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
          user: 'string',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        status: "'accepted' | 'rejected' | 'pending' | 'reset'",
        'rejectionReason?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'resetReason?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        requests: type(
          type(
            type(
              type(
                type({
                  requestId: type('string')
                    .and(/^[0-9a-fA-F]{24}$/)
                    .narrow(
                      (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                    )
                    .describe(
                      "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                    ),
                }),
              ).or(
                type({
                  userId: type('string')
                    .and(/^[0-9a-fA-F]{24}$/)
                    .narrow(
                      (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                    ),
                }),
              ),
            ).or(type({ user: 'string' })),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        status: "'accepted' | 'rejected' | 'pending' | 'reset'",
        'rejectionReason?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'resetReason?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        requests: type(
          type(
            type(
              type(
                type({
                  requestId: type('string')
                    .and(/^[0-9a-fA-F]{24}$/)
                    .narrow(
                      (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                    )
                    .describe(
                      "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                    ),
                }),
              ).or(
                type({
                  userId: type('string')
                    .and(/^[0-9a-fA-F]{24}$/)
                    .narrow(
                      (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
                    ),
                }),
              ),
            ).or(type({ user: 'string' })),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/grant',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'userId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'user?': 'string',
      }).describe('The user to grant access to either by userId or user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/grant',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'userId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'user?': 'string',
      }).describe('The user to grant access to either by userId or user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        volumes: type(
          type(
            type({
              type: "'bucket' | 'model' | 'dataset' | 'space'",
              source: type('string').describe(
                "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
              ),
              mountPath: type('string')
                .and(/^\/.*/)
                .describe("Mount path inside the container, e.g. '/data'"),
              'revision?': type('string').describe(
                "Git revision (only for repos, defaults to 'main')",
              ),
              'readOnly?': type('boolean').describe(
                'Read-only mount (true for repos, false default for buckets)',
              ),
              'path?': type('string').describe(
                "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
              ),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/hardware',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        flavor: type.enumerated(
          'cpu-basic',
          'cpu-upgrade',
          'cpu-performance',
          'cpu-xl',
          'sprx8',
          'zero-a10g',
          't4-small',
          't4-medium',
          'l4x1',
          'l4x4',
          'l40sx1',
          'l40sx4',
          'l40sx8',
          'a10g-small',
          'a10g-large',
          'a10g-largex2',
          'a10g-largex4',
          'a100-large',
          'a100x4',
          'a100x8',
          'h200',
          'h200x2',
          'h200x4',
          'h200x8',
          'rtx-pro-6000',
          'rtx-pro-6000x2',
          'rtx-pro-6000x4',
          'rtx-pro-6000x8',
          'inf2x6',
        ),
        'sleepTimeSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | -1',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/sleeptime',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({ seconds: 'number.integer > 0 & number.integer <= 9007199254740991 | -1' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/logs/:logType',
    sValidator('param', type({ namespace: 'string', repo: 'string', logType: "'build' | 'run'" })),
    sValidator(
      'query',
      type({
        'tail?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991')
          .describe('Maximum number of lines to return from the logs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/events',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('query', type({ 'session_uuid?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/metrics',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/dev-mode',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator('json', type({ enabled: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/custom-domain',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({ domain: type('string').and(/^([a-z0-9]+(-[a-z0-9_]+)*\.)+[a-z]{2,}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/semantic-search',
    sValidator(
      'query',
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'category?': type.enumerated(
          'image-generation',
          'video-generation',
          'text-generation',
          'language-translation',
          'speech-synthesis',
          'voice-cloning',
          'face-recognition',
          'object-detection',
          'pose-estimation',
          'text-analysis',
          'sentiment-analysis',
          'question-answering',
          'code-generation',
          'data-visualization',
          '3d-modeling',
          'image-editing',
          'background-removal',
          'image-upscaling',
          'ocr',
          'document-analysis',
          'visual-qa',
          'image-captioning',
          'chatbots',
          'text-summarization',
          'music-generation',
          'medical-imaging',
          'financial-analysis',
          'game-ai',
          'model-benchmarking',
          'fine-tuning-tools',
          'dataset-creation',
          'anomaly-detection',
          'recommendation-systems',
          'character-animation',
          'style-transfer',
          'agent-environment',
          'image',
          'other',
        ),
        'includeNonRunning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sdk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'gradio' | 'docker' | 'static' | 'streamlit'").array(),
        ),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'agents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/featured', sValidator('query', type({ 'date?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/daily_papers',
    sValidator(
      'query',
      type({
        'p?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'week?': type('string').and(/^\d{4}-W(0[1-9]|[1-4][0-9]|5[0-2])$/),
        'month?': type('string').and(/^\d{4}-(0[1-9]|1[0-2])$/),
        'submitter?': 'string',
        'sort?': "'publishedAt' | 'trending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Pagination cursor'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/search',
    sValidator(
      'query',
      type({
        'q?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 120'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/index',
    sValidator(
      'json',
      type({
        arxivId: type('string')
          .and(/^\d{4}\.\d{4,5}$/)
          .describe('The arXiv ID of the paper to index (e.g. 2301.00001)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/:paperId',
    sValidator('param', type({ paperId: 'string' })),
    sValidator(
      'query',
      type({
        'field?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'submissionDeadline' | 'comments'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'submissionDeadline' | 'comments'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment',
    sValidator('param', type({ paperId: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reply',
    sValidator('param', type({ paperId: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/edit',
    sValidator('param', type({ paperId: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/hide',
    sValidator('param', type({ paperId: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        'reason?':
          "'Spam' | 'Abuse' | 'Graphic Content' | 'Resolved' | 'Off-Topic' | 'Low Quality'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reaction',
    sValidator('param', type({ paperId: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        reaction:
          "'🔥' | '🚀' | '👀' | '❤️' | '🤗' | '😎' | '➕' | '🧠' | '👍' | '🤝' | '😔' | '🤯'",
        action: "'add' | 'remove'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/links',
    sValidator('param', type({ paperId: 'string' })),
    sValidator(
      'json',
      type({
        'projectPage?': 'string.url | null',
        'githubRepo?': 'string.url | null',
        'organizationId?': type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/media',
    sValidator('param', type({ paperId: 'string' })),
    sValidator(
      'json',
      type({
        mediaUrls: type(
          type('string').and(
            /(^https:\/\/s3\.amazonaws\.com\/hf-hub-cdn-uploads\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)|(^https:\/\/cdn-uploads\.huggingface\.co\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)/,
          ),
        )
          .array()
          .describe('Media URLs, in display order'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/posts/:username/:postSlug',
    sValidator('param', type({ username: 'string', postSlug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment',
    sValidator('param', type({ username: 'string', postSlug: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reply',
    sValidator('param', type({ username: 'string', postSlug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        comment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reaction',
    sValidator('param', type({ username: 'string', postSlug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        reaction:
          "'🔥' | '🚀' | '👀' | '❤️' | '🤗' | '😎' | '➕' | '🧠' | '👍' | '🤝' | '😔' | '🤯'",
        action: "'add' | 'remove'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/hide',
    sValidator('param', type({ username: 'string', postSlug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        'reason?':
          "'Spam' | 'Abuse' | 'Graphic Content' | 'Resolved' | 'Off-Topic' | 'Low Quality'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/edit',
    sValidator('param', type({ username: 'string', postSlug: 'string', commentId: 'string' })),
    sValidator(
      'json',
      type({
        content: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
        'private?': 'boolean',
        'theme?': "'orange' | 'blue' | 'green' | 'purple' | 'pink' | 'indigo'",
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'gating?': type(
          type('false').or(
            type({
              mode: "'auto'",
              'profileSharing?': type(type({ username: 'true', email: 'boolean' }))
                .or(type({ username: 'false', email: 'false' }))
                .describe(
                  'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                ),
            }),
          ),
        ).or(
          type({
            mode: "'manual'",
            notifications: type({ mode: "'bulk' | 'real-time'", 'email?': 'string' }),
            'profileSharing?': type(type({ username: 'true', email: 'boolean' }))
              .or(type({ username: 'false', email: 'false' }))
              .describe(
                'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
              ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
        'private?': 'boolean',
        'theme?': "'orange' | 'blue' | 'green' | 'purple' | 'pink' | 'indigo'",
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'gating?': type(
          type('false').or(
            type({
              mode: "'auto'",
              'profileSharing?': type(type({ username: 'true', email: 'boolean' }))
                .or(type({ username: 'false', email: 'false' }))
                .describe(
                  'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                ),
            }),
          ),
        ).or(
          type({
            mode: "'manual'",
            notifications: type({ mode: "'bulk' | 'real-time'", 'email?': 'string' }),
            'profileSharing?': type(type({ username: 'true', email: 'boolean' }))
              .or(type({ username: 'false', email: 'false' }))
              .describe(
                'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
              ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        item: type({
          type: "'paper' | 'collection' | 'space' | 'model' | 'dataset' | 'bucket'",
          id: 'string',
        }),
        'note?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        item: type({
          type: "'paper' | 'collection' | 'space' | 'model' | 'dataset' | 'bucket'",
          id: 'string',
        }),
        'note?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items/batch',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    sValidator(
      'json',
      type(
        type({
          action: "'update'",
          _id: type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
          data: type({
            'gallery?': 'string.url[]',
            'note?': type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
            'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
          }),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items/batch',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type(
        type({
          action: "'update'",
          _id: type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
          data: type({
            'gallery?': 'string.url[]',
            'note?': type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
            'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
          }),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      type({ namespace: 'string', slug: 'string', id: 'string', itemId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      type({ namespace: 'string', slug: 'string', id: 'string', itemId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'gallery?': 'string.url[]',
        'note?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        'gallery?': 'string.url[]',
        'note?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'position?': 'number.integer >= 0 & number.integer <= 9007199254740991',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections',
    sValidator(
      'query',
      type({
        'item?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').and(/^spaces|models|datasets|papers\/.*/)).array(),
            ),
            type('string').and(/^spaces|models|datasets|papers\/.*/),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'owner?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            type('string'),
            type({ '[string]': 'string' }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': 'string',
        'sort?': "'upvotes' | 'lastModified' | 'trending'",
        'cursor?': 'string',
        'expand?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections',
    sValidator(
      'json',
      type({
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        namespace: 'string',
        'item?': type({
          type: "'paper' | 'collection' | 'space' | 'model' | 'dataset' | 'bucket'",
          id: 'string',
        }),
        'private?': type('boolean').describe(
          "If not provided, the collection will be public. This field will respect the organization's visibility setting.",
        ),
        'resourceGroupId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe(
            'Assign the collection to a resource group of the owning organization. Only valid for organization-owned collections.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', type({ namespace: 'string', slug: 'string' })),
    sValidator(
      'json',
      type({
        resourceGroupId: type(
          type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        )
          .or('null')
          .describe(
            'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': type('boolean | null').describe(
          'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
        ),
        'visibility?': type("'private' | 'public'").describe(
          'Bucket visibility. Cannot be specified along with private.',
        ),
        'resourceGroupId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'cdn?': type(type({ provider: "'gcp' | 'aws'", region: "'us' | 'eu'" }))
          .array()
          .describe('CDN pre-warming regions'),
        'region?': type("'us' | 'eu'").describe('The region where the bucket is hosted.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Free-text description.'),
      }).describe('Bucket creation options'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/buckets/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': type('boolean | null').describe(
          'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
        ),
        'visibility?': type("'private' | 'public'").describe(
          'Bucket visibility. Cannot be specified along with private.',
        ),
        'resourceGroupId?': type('string')
          .and(/^[0-9a-fA-F]{24}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        'cdn?': type(type({ provider: "'gcp' | 'aws'", region: "'us' | 'eu'" }))
          .array()
          .describe('CDN pre-warming regions'),
        'region?': type("'us' | 'eu'").describe('The region where the bucket is hosted.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Free-text description.'),
      }).describe('Bucket creation options'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/buckets/:namespace/:repo/settings',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': 'boolean | string',
        'cdnRegions?': type(type({ provider: "'gcp' | 'aws'", region: "'us' | 'eu'" })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/containers/:namespace/:repo/settings',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({
        'private?': 'boolean | string',
        'cdnRegions?': type(type({ provider: "'gcp' | 'aws'", region: "'us' | 'eu'" })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo/tags/:tag',
    sValidator('param', type({ namespace: 'string', repo: 'string', tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/batch',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
        'cursor?': type('string').describe('Pagination cursor'),
        'startAfter?': type('string').describe(
          'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
        ),
        'recursive?': type('string').describe(
          "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
        ),
        'sort?': type("'path' | 'uploadedAt'").describe(
          'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
        ),
        'direction?': type("'asc' | 'desc'").describe(
          'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
        'cursor?': type('string').describe('Pagination cursor'),
        'startAfter?': type('string').describe(
          'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
        ),
        'recursive?': type('string').describe(
          "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
        ),
        'sort?': type("'path' | 'uploadedAt'").describe(
          'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
        ),
        'direction?': type("'asc' | 'desc'").describe(
          'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/events',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe(
          'Opaque cursor from a previous `ready`/`changes` event; resume after it',
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .describe(
            "Resume from this instant instead of a cursor (e.g. the bucket's `updatedAt` you last saw)",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/paths-info',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({ paths: type(type('string[]').and(type('unknown[] <= 2000'))).or('string') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/paths-info',
    sValidator('param', type({ namespace: 'string', repo: 'string' })),
    sValidator(
      'json',
      type({ paths: type(type('string[]').and(type('unknown[] <= 2000'))).or('string') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jobs/hardware', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'label?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .and(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
                .describe(
                  "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .and(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
                    .describe(
                      "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production'). Repeat the parameter to filter by several labels.",
          ),
        'stage?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'COMPLETED' | 'CANCELED' | 'ERROR' | 'DELETED' | 'RUNNING' | 'SCHEDULING'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  "'COMPLETED' | 'CANCELED' | 'ERROR' | 'DELETED' | 'RUNNING' | 'SCHEDULING'",
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Filter jobs by status stage. Repeat the parameter to filter by several stages.',
          ),
        'cursor?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Pagination cursor obtained from the `rel="next"` link of a previous response\'s `Link` header.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'json',
      type(
        type({
          spaceId: type('string').and(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ),
          'dockerImage?': 'string',
          'arguments?': 'string[]',
          'command?': type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'environment?': type({ '[string]': 'string' }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
          ),
          'secrets?': type({ '[string]': 'string' }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          ),
          flavor: type.enumerated(
            'cpu-basic',
            'cpu-upgrade',
            'cpu-performance',
            'cpu-xl',
            'sprx8',
            'zero-a10g',
            't4-small',
            't4-medium',
            'l4x1',
            'l4x4',
            'l40sx1',
            'l40sx4',
            'l40sx8',
            'a10g-small',
            'a10g-large',
            'a10g-largex2',
            'a10g-largex4',
            'a100-large',
            'a100x4',
            'a100x8',
            'h200',
            'h200x2',
            'h200x4',
            'h200x8',
            'rtx-pro-6000',
            'rtx-pro-6000x2',
            'rtx-pro-6000x4',
            'rtx-pro-6000x8',
            'inf2x6',
          ),
          'arch?': "'amd64' | 'arm64'",
          'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
          'schedulingTimeoutSeconds?': type(
            'number.integer >= 5 & number.integer <= 86400',
          ).describe(
            'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
          ),
          'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
            'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
          ),
          'labels?': type({
            '[string]': type('string')
              .and(/^[a-zA-Z0-9_-]*$/)
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          })
            .narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            )
            .describe(
              'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
            ),
          'volumes?': type(
            type(
              type({
                type: "'bucket' | 'model' | 'dataset' | 'space'",
                source: type('string').describe(
                  "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                ),
                mountPath: type('string')
                  .and(/^\/.*/)
                  .describe("Mount path inside the container, e.g. '/data'"),
                'revision?': type('string').describe(
                  "Git revision (only for repos, defaults to 'main')",
                ),
                'readOnly?': type('boolean').describe(
                  'Read-only mount (true for repos, false default for buckets)',
                ),
                'path?': type('string').describe(
                  "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
          'expose?': type({
            ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
              type('unknown[] <= 20'),
            ),
            'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
              .and(type('unknown[] <= 20'))
              .describe('Subset of `ports` reachable without any authentication.'),
          }).describe(
            "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
          ),
          'ssh?': type({ 'enabled?': 'boolean' }).describe(
            "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
          ),
          'network?': type({
            group: type('string')
              .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
              .narrow((data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'))
              .describe("Group name, scoped to the job's owner and resource group."),
            'aliases?': type(
              type(
                type('string')
                  .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                  ),
              ).array(),
            )
              .and(type('unknown[] <= 20'))
              .describe(
                'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
              ),
          }).describe(
            "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
          ),
          'resourceGroupId?': type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        }),
      ).or(
        type({
          'spaceId?': 'string',
          dockerImage: type('string').and(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ),
          'arguments?': 'string[]',
          'command?': type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ).and(type('unknown[] >= 1')),
          'environment?': type({ '[string]': 'string' }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
          ),
          'secrets?': type({ '[string]': 'string' }).narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          ),
          flavor: type.enumerated(
            'cpu-basic',
            'cpu-upgrade',
            'cpu-performance',
            'cpu-xl',
            'sprx8',
            'zero-a10g',
            't4-small',
            't4-medium',
            'l4x1',
            'l4x4',
            'l40sx1',
            'l40sx4',
            'l40sx8',
            'a10g-small',
            'a10g-large',
            'a10g-largex2',
            'a10g-largex4',
            'a100-large',
            'a100x4',
            'a100x8',
            'h200',
            'h200x2',
            'h200x4',
            'h200x8',
            'rtx-pro-6000',
            'rtx-pro-6000x2',
            'rtx-pro-6000x4',
            'rtx-pro-6000x8',
            'inf2x6',
          ),
          'arch?': "'amd64' | 'arm64'",
          'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
          'schedulingTimeoutSeconds?': type(
            'number.integer >= 5 & number.integer <= 86400',
          ).describe(
            'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
          ),
          'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
            'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
          ),
          'labels?': type({
            '[string]': type('string')
              .and(/^[a-zA-Z0-9_-]*$/)
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          })
            .narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            )
            .describe(
              'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
            ),
          'volumes?': type(
            type(
              type({
                type: "'bucket' | 'model' | 'dataset' | 'space'",
                source: type('string').describe(
                  "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                ),
                mountPath: type('string')
                  .and(/^\/.*/)
                  .describe("Mount path inside the container, e.g. '/data'"),
                'revision?': type('string').describe(
                  "Git revision (only for repos, defaults to 'main')",
                ),
                'readOnly?': type('boolean').describe(
                  'Read-only mount (true for repos, false default for buckets)',
                ),
                'path?': type('string').describe(
                  "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
          'expose?': type({
            ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
              type('unknown[] <= 20'),
            ),
            'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
              .and(type('unknown[] <= 20'))
              .describe('Subset of `ports` reachable without any authentication.'),
          }).describe(
            "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
          ),
          'ssh?': type({ 'enabled?': 'boolean' }).describe(
            "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
          ),
          'network?': type({
            group: type('string')
              .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
              .narrow((data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'))
              .describe("Group name, scoped to the job's owner and resource group."),
            'aliases?': type(
              type(
                type('string')
                  .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                  ),
              ).array(),
            )
              .and(type('unknown[] <= 20'))
              .describe(
                'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
              ),
          }).describe(
            "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
          ),
          'resourceGroupId?': type('string')
            .and(/^[0-9a-fA-F]{24}$/)
            .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/count',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'stage?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'COMPLETED' | 'CANCELED' | 'ERROR' | 'DELETED' | 'RUNNING' | 'SCHEDULING'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'COMPLETED' | 'CANCELED' | 'ERROR' | 'DELETED' | 'RUNNING' | 'SCHEDULING'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/logs',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator(
      'query',
      type({
        'tail?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991')
          .describe('Maximum number of lines to return from the logs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/metrics',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/events',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/cancel',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/duplicate',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/labels',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        labels: type({
          '[string]': type('string')
            .and(/^[a-zA-Z0-9_-]*$/)
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        })
          .narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
          )
          .describe('The new labels to set on the job. Replaces all existing labels.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/expose',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
          type('unknown[] <= 20'),
        ),
        'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
          .and(type('unknown[] <= 20'))
          .describe('Subset of `ports` reachable without any authentication.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'label?': type('string')
          .and(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
          .describe(
            "Filter scheduled jobs by label. Format: 'key=value' (e.g., 'environment=production').",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'json',
      type({
        jobSpec: type(
          type({
            spaceId: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'dockerImage?': 'string',
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ).or(
          type({
            'spaceId?': 'string',
            dockerImage: type('string').and(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ),
            'arguments?': 'string[]',
            'command?': type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'environment?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            ),
            'secrets?': type({ '[string]': 'string' }).narrow((data) =>
              Object.keys(data).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            ),
            flavor: type.enumerated(
              'cpu-basic',
              'cpu-upgrade',
              'cpu-performance',
              'cpu-xl',
              'sprx8',
              'zero-a10g',
              't4-small',
              't4-medium',
              'l4x1',
              'l4x4',
              'l40sx1',
              'l40sx4',
              'l40sx8',
              'a10g-small',
              'a10g-large',
              'a10g-largex2',
              'a10g-largex4',
              'a100-large',
              'a100x4',
              'a100x8',
              'h200',
              'h200x2',
              'h200x4',
              'h200x8',
              'rtx-pro-6000',
              'rtx-pro-6000x2',
              'rtx-pro-6000x4',
              'rtx-pro-6000x8',
              'inf2x6',
            ),
            'arch?': "'amd64' | 'arm64'",
            'timeoutSeconds?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
            'schedulingTimeoutSeconds?': type(
              'number.integer >= 5 & number.integer <= 86400',
            ).describe(
              'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            ),
            'attempts?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
            'labels?': type({
              '[string]': type('string')
                .and(/^[a-zA-Z0-9_-]*$/)
                .narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
            })
              .narrow((data) =>
                Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .describe(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            'volumes?': type(
              type(
                type({
                  type: "'bucket' | 'model' | 'dataset' | 'space'",
                  source: type('string').describe(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                  mountPath: type('string')
                    .and(/^\/.*/)
                    .describe("Mount path inside the container, e.g. '/data'"),
                  'revision?': type('string').describe(
                    "Git revision (only for repos, defaults to 'main')",
                  ),
                  'readOnly?': type('boolean').describe(
                    'Read-only mount (true for repos, false default for buckets)',
                  ),
                  'path?': type('string').describe(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .describe('HuggingFace Buckets or Repos to mount as volumes in the job container.'),
            'expose?': type({
              ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
                type('unknown[] <= 20'),
              ),
              'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
                .and(type('unknown[] <= 20'))
                .describe('Subset of `ports` reachable without any authentication.'),
            }).describe(
              "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            ),
            'ssh?': type({ 'enabled?': 'boolean' }).describe(
              "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            ),
            'network?': type({
              group: type('string')
                .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .narrow(
                  (data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'),
                )
                .describe("Group name, scoped to the job's owner and resource group."),
              'aliases?': type(
                type(
                  type('string')
                    .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .narrow(
                      (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
                    ),
                ).array(),
              )
                .and(type('unknown[] <= 20'))
                .describe(
                  'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                ),
            }).describe(
              "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            ),
            'resourceGroupId?': type('string')
              .and(/^[0-9a-fA-F]{24}$/)
              .narrow(
                (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
              ),
          }),
        ),
        schedule: type('string')
          .and(
            /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
          )
          .describe("CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday)."),
        'suspend?': type('boolean').describe('Whether the scheduled job is suspended (paused)'),
        'concurrency?': type('boolean').describe(
          'Whether multiple instances of this job can run concurrently',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/suspend',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/resume',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/run',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/schedule',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        schedule: type('string')
          .and(
            /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
          )
          .describe("CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday)."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scheduled-jobs/:namespace/:jobId/labels',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator(
      'json',
      type({
        labels: type({
          '[string]': type('string')
            .and(/^[a-zA-Z0-9_-]*$/)
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        })
          .narrow((data) =>
            Object.keys(data).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
          )
          .describe('The new labels to set on the job. Replaces all existing labels.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/partners/:provider/models',
    sValidator(
      'param',
      type({
        provider:
          "'openrouter' | 'deepinfra' | 'hf-inference' | 'fal-ai' | 'replicate' | 'wavespeed'",
      }),
    ),
    sValidator(
      'json',
      type(
        type({
          'type?': "'single-model'",
          hfModel: type('string').narrow(
            (data, ctx) => [...data].length <= 96 || ctx.mustBe('at most 96 characters'),
          ),
          providerModel: type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
          'status?': "'live' | 'staging' | 'error'",
          task: type.enumerated(
            'conversational',
            'text-classification',
            'token-classification',
            'table-question-answering',
            'question-answering',
            'zero-shot-classification',
            'translation',
            'summarization',
            'feature-extraction',
            'text-generation',
            'fill-mask',
            'sentence-similarity',
            'text-to-speech',
            'text-to-audio',
            'automatic-speech-recognition',
            'audio-to-audio',
            'audio-classification',
            'audio-text-to-text',
            'voice-activity-detection',
            'depth-estimation',
            'image-classification',
            'object-detection',
            'image-segmentation',
            'text-to-image',
            'image-to-text',
            'image-to-image',
            'image-to-video',
            'unconditional-image-generation',
            'video-classification',
            'reinforcement-learning',
            'robotics',
            'tabular-classification',
            'tabular-regression',
            'tabular-to-text',
            'table-to-text',
            'multiple-choice',
            'text-ranking',
            'text-retrieval',
            'time-series-forecasting',
            'text-to-video',
            'image-text-to-text',
            'image-text-to-image',
            'image-text-to-video',
            'visual-question-answering',
            'document-question-answering',
            'zero-shot-image-classification',
            'graph-ml',
            'mask-generation',
            'zero-shot-object-detection',
            'text-to-3d',
            'image-to-3d',
            'image-feature-extraction',
            'video-text-to-text',
            'keypoint-detection',
            'visual-document-retrieval',
            'any-to-any',
            'video-to-video',
          ),
        }),
      ).or(
        type({
          type: "'tag-filter'",
          providerModel: type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
          'status?': "'live' | 'staging' | 'error'",
          task: type.enumerated(
            'conversational',
            'text-classification',
            'token-classification',
            'table-question-answering',
            'question-answering',
            'zero-shot-classification',
            'translation',
            'summarization',
            'feature-extraction',
            'text-generation',
            'fill-mask',
            'sentence-similarity',
            'text-to-speech',
            'text-to-audio',
            'automatic-speech-recognition',
            'audio-to-audio',
            'audio-classification',
            'audio-text-to-text',
            'voice-activity-detection',
            'depth-estimation',
            'image-classification',
            'object-detection',
            'image-segmentation',
            'text-to-image',
            'image-to-text',
            'image-to-image',
            'image-to-video',
            'unconditional-image-generation',
            'video-classification',
            'reinforcement-learning',
            'robotics',
            'tabular-classification',
            'tabular-regression',
            'tabular-to-text',
            'table-to-text',
            'multiple-choice',
            'text-ranking',
            'text-retrieval',
            'time-series-forecasting',
            'text-to-video',
            'image-text-to-text',
            'image-text-to-image',
            'image-text-to-video',
            'visual-question-answering',
            'document-question-answering',
            'zero-shot-image-classification',
            'graph-ml',
            'mask-generation',
            'zero-shot-object-detection',
            'text-to-3d',
            'image-to-3d',
            'image-feature-extraction',
            'video-text-to-text',
            'keypoint-detection',
            'visual-document-retrieval',
            'any-to-any',
            'video-to-video',
          ),
          tags: type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
            ).array(),
          ).and(type('1 <= unknown[] <= 10')),
          adapterType: "'lora'",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/partners/:provider/models/:mappingId/status',
    sValidator(
      'param',
      type({
        provider:
          "'openrouter' | 'deepinfra' | 'hf-inference' | 'fal-ai' | 'replicate' | 'wavespeed'",
        mappingId: 'string',
      }),
    ),
    sValidator('json', type({ status: "'live' | 'staging' | 'error'" })),
    (c) => { throw new Error('Not implemented') },
  )
