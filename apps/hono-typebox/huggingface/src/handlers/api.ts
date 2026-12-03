import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RepoIdSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/notifications',
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        readStatus: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('unread')], { default: 'all' }),
        ),
        repoType: Type.Optional(
          Type.Union([
            Type.Literal('dataset'),
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('bucket'),
            Type.Literal('kernel'),
            Type.Literal('container'),
          ]),
        ),
        repoName: Type.Optional(Type.String()),
        postAuthor: Type.Optional(Type.String()),
        paperId: Type.Optional(Type.String()),
        articleId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        mention: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('participating'), Type.Literal('mentions')],
            { default: 'all' },
          ),
        ),
        lastUpdate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications',
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        readStatus: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('unread')], { default: 'all' }),
        ),
        repoType: Type.Optional(
          Type.Union([
            Type.Literal('dataset'),
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('bucket'),
            Type.Literal('kernel'),
            Type.Literal('container'),
          ]),
        ),
        repoName: Type.Optional(Type.String()),
        postAuthor: Type.Optional(Type.String()),
        paperId: Type.Optional(Type.String()),
        articleId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        mention: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('participating'), Type.Literal('mentions')],
            { default: 'all' },
          ),
        ),
        lastUpdate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        applyToAll: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        discussionIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }), {
            minItems: 1,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mark-as-read',
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        readStatus: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('unread')], { default: 'all' }),
        ),
        repoType: Type.Optional(
          Type.Union([
            Type.Literal('dataset'),
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('bucket'),
            Type.Literal('kernel'),
            Type.Literal('container'),
          ]),
        ),
        repoName: Type.Optional(Type.String()),
        postAuthor: Type.Optional(Type.String()),
        paperId: Type.Optional(Type.String()),
        articleId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        mention: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('participating'), Type.Literal('mentions')],
            { default: 'all' },
          ),
        ),
        lastUpdate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        applyToAll: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        discussionIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 })),
        ),
        read: Type.Optional(Type.Boolean({ default: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/credentials/revoke',
    tbValidator(
      'json',
      Type.Object({
        credentials: Type.Array(
          Type.Union([
            Type.String({ minLength: 1, maxLength: 4000 }),
            Type.Object({
              accessKeyId: Type.String({ minLength: 1, maxLength: 200 }),
              secretAccessKey: Type.String({ minLength: 1, maxLength: 200 }),
            }),
          ]),
          {
            minItems: 1,
            maxItems: 1000,
            description:
              'Raw access token values, OAuth access or refresh tokens, or S3 credentials (access key ID and secret) to invalidate, at most 1000.',
            examples: [
              [
                'hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
                'hf_oauth_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
                'hf_oauth__refresh_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
                {
                  accessKeyId: 'HFAKXXXXXXXXXXXXXXXXXXXXXXXXXXX',
                  secretAccessKey:
                    'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
                },
              ],
            ],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/mcp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/settings/notifications',
    tbValidator(
      'json',
      Type.Object({
        notifications: Type.Object({
          announcements: Type.Optional(Type.Boolean()),
          arxiv_paper_activity: Type.Optional(Type.Boolean()),
          content_access_policy_request: Type.Optional(Type.Boolean()),
          daily_papers_digest: Type.Optional(Type.Boolean()),
          discussions_participating: Type.Optional(Type.Boolean()),
          discussions_watched: Type.Optional(Type.Boolean()),
          gated_user_access_request: Type.Optional(Type.Boolean()),
          inference_endpoint_status: Type.Optional(Type.Boolean()),
          job_status: Type.Optional(Type.Boolean()),
          launch_autonlp: Type.Optional(Type.Boolean()),
          launch_spaces: Type.Optional(Type.Boolean()),
          launch_prepaid_credits: Type.Optional(Type.Boolean()),
          launch_training_cluster: Type.Optional(Type.Boolean()),
          org_request: Type.Optional(Type.Boolean()),
          org_suggestions: Type.Optional(Type.Boolean()),
          org_verified_suggestions: Type.Optional(Type.Boolean()),
          org_suggestions_to_create: Type.Optional(Type.Boolean()),
          posts_participating: Type.Optional(Type.Boolean()),
          user_follows: Type.Optional(Type.Boolean()),
          secret_detected: Type.Optional(Type.Boolean()),
          web_discussions_participating: Type.Optional(Type.Boolean()),
          web_discussions_watched: Type.Optional(Type.Boolean()),
          web_posts_participating: Type.Optional(Type.Boolean()),
          product_updates_after: Type.Optional(
            Type.String({
              format: 'date-time',
              pattern:
                '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            }),
          ),
          api_inference_sunset: Type.Optional(Type.Boolean()),
          locked_out: Type.Optional(Type.Boolean()),
          repo_release: Type.Optional(Type.Boolean()),
        }),
        prepaidAmount: Type.Optional(
          Type.String({
            maxLength: 24,
            description: 'To be provided when enabling launch_prepaid_credits',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/settings/watch',
    tbValidator(
      'json',
      Type.Object({
        delete: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              type: Type.Union([Type.Literal('org'), Type.Literal('user'), Type.Literal('repo')]),
            }),
            { default: [] },
          ),
        ),
        add: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              type: Type.Union([Type.Literal('org'), Type.Literal('user'), Type.Literal('repo')]),
            }),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/webhooks',
    tbValidator(
      'json',
      Type.Object({
        watched: Type.Array(
          Type.Object({
            type: Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
              Type.Literal('user'),
              Type.Literal('org'),
            ]),
            name: Type.String(),
          }),
          { minItems: 1 },
        ),
        url: Type.Optional(Type.String({ format: 'uri' })),
        job: Type.Optional(
          Type.Union([
            Type.Object({
              spaceId: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
              dockerImage: Type.Optional(Type.String()),
              arguments: Type.Optional(Type.Array(Type.String())),
              command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
              environment: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                  default: {},
                }),
              ),
              secrets: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                }),
              ),
              flavor: Type.Union([
                Type.Literal('cpu-basic'),
                Type.Literal('cpu-upgrade'),
                Type.Literal('cpu-performance'),
                Type.Literal('cpu-xl'),
                Type.Literal('sprx8'),
                Type.Literal('zero-a10g'),
                Type.Literal('t4-small'),
                Type.Literal('t4-medium'),
                Type.Literal('l4x1'),
                Type.Literal('l4x4'),
                Type.Literal('l40sx1'),
                Type.Literal('l40sx4'),
                Type.Literal('l40sx8'),
                Type.Literal('a10g-small'),
                Type.Literal('a10g-large'),
                Type.Literal('a10g-largex2'),
                Type.Literal('a10g-largex4'),
                Type.Literal('a100-large'),
                Type.Literal('a100x4'),
                Type.Literal('a100x8'),
                Type.Literal('h200'),
                Type.Literal('h200x2'),
                Type.Literal('h200x4'),
                Type.Literal('h200x8'),
                Type.Literal('rtx-pro-6000'),
                Type.Literal('rtx-pro-6000x2'),
                Type.Literal('rtx-pro-6000x4'),
                Type.Literal('rtx-pro-6000x8'),
                Type.Literal('inf2x6'),
              ]),
              arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
              timeoutSeconds: Type.Optional(
                Type.Union(
                  [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                  { default: null },
                ),
              ),
              schedulingTimeoutSeconds: Type.Optional(
                Type.Integer({
                  minimum: 5,
                  maximum: 86400,
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                }),
              ),
              attempts: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                  default: 1,
                }),
              ),
              labels: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                  {
                    propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                    description:
                      'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  },
                ),
              ),
              volumes: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Union([
                      Type.Literal('bucket'),
                      Type.Literal('model'),
                      Type.Literal('dataset'),
                      Type.Literal('space'),
                    ]),
                    source: Type.String({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                    mountPath: Type.String({
                      pattern: '^\\/.*',
                      description: "Mount path inside the container, e.g. '/data'",
                    }),
                    revision: Type.Optional(
                      Type.String({
                        description: "Git revision (only for repos, defaults to 'main')",
                      }),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      }),
                    ),
                    path: Type.Optional(
                      Type.String({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      }),
                    ),
                  }),
                  {
                    minItems: 1,
                    description:
                      'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  },
                ),
              ),
              expose: Type.Optional(
                Type.Object(
                  {
                    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                    }),
                    portsPublic: Type.Optional(
                      Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                        maxItems: 20,
                        description: 'Subset of `ports` reachable without any authentication.',
                      }),
                    ),
                  },
                  {
                    description:
                      "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  },
                ),
              ),
              ssh: Type.Optional(
                Type.Object(
                  { enabled: Type.Optional(Type.Boolean({ default: false })) },
                  {
                    description:
                      "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  },
                ),
              ),
              network: Type.Optional(
                Type.Object(
                  {
                    group: Type.String({
                      pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                      maxLength: 46,
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                    aliases: Type.Optional(
                      Type.Array(
                        Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                        {
                          maxItems: 20,
                          description:
                            'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                          default: [],
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  },
                ),
              ),
              resourceGroupId: Type.Optional(
                Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              ),
            }),
            Type.Object({
              spaceId: Type.Optional(Type.String()),
              dockerImage: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
              arguments: Type.Optional(Type.Array(Type.String())),
              command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
              environment: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                  default: {},
                }),
              ),
              secrets: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                }),
              ),
              flavor: Type.Union([
                Type.Literal('cpu-basic'),
                Type.Literal('cpu-upgrade'),
                Type.Literal('cpu-performance'),
                Type.Literal('cpu-xl'),
                Type.Literal('sprx8'),
                Type.Literal('zero-a10g'),
                Type.Literal('t4-small'),
                Type.Literal('t4-medium'),
                Type.Literal('l4x1'),
                Type.Literal('l4x4'),
                Type.Literal('l40sx1'),
                Type.Literal('l40sx4'),
                Type.Literal('l40sx8'),
                Type.Literal('a10g-small'),
                Type.Literal('a10g-large'),
                Type.Literal('a10g-largex2'),
                Type.Literal('a10g-largex4'),
                Type.Literal('a100-large'),
                Type.Literal('a100x4'),
                Type.Literal('a100x8'),
                Type.Literal('h200'),
                Type.Literal('h200x2'),
                Type.Literal('h200x4'),
                Type.Literal('h200x8'),
                Type.Literal('rtx-pro-6000'),
                Type.Literal('rtx-pro-6000x2'),
                Type.Literal('rtx-pro-6000x4'),
                Type.Literal('rtx-pro-6000x8'),
                Type.Literal('inf2x6'),
              ]),
              arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
              timeoutSeconds: Type.Optional(
                Type.Union(
                  [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                  { default: null },
                ),
              ),
              schedulingTimeoutSeconds: Type.Optional(
                Type.Integer({
                  minimum: 5,
                  maximum: 86400,
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                }),
              ),
              attempts: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                  default: 1,
                }),
              ),
              labels: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                  {
                    propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                    description:
                      'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  },
                ),
              ),
              volumes: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Union([
                      Type.Literal('bucket'),
                      Type.Literal('model'),
                      Type.Literal('dataset'),
                      Type.Literal('space'),
                    ]),
                    source: Type.String({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                    mountPath: Type.String({
                      pattern: '^\\/.*',
                      description: "Mount path inside the container, e.g. '/data'",
                    }),
                    revision: Type.Optional(
                      Type.String({
                        description: "Git revision (only for repos, defaults to 'main')",
                      }),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      }),
                    ),
                    path: Type.Optional(
                      Type.String({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      }),
                    ),
                  }),
                  {
                    minItems: 1,
                    description:
                      'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  },
                ),
              ),
              expose: Type.Optional(
                Type.Object(
                  {
                    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                    }),
                    portsPublic: Type.Optional(
                      Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                        maxItems: 20,
                        description: 'Subset of `ports` reachable without any authentication.',
                      }),
                    ),
                  },
                  {
                    description:
                      "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  },
                ),
              ),
              ssh: Type.Optional(
                Type.Object(
                  { enabled: Type.Optional(Type.Boolean({ default: false })) },
                  {
                    description:
                      "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  },
                ),
              ),
              network: Type.Optional(
                Type.Object(
                  {
                    group: Type.String({
                      pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                      maxLength: 46,
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                    aliases: Type.Optional(
                      Type.Array(
                        Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                        {
                          maxItems: 20,
                          description:
                            'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                          default: [],
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  },
                ),
              ),
              resourceGroupId: Type.Optional(
                Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              ),
            }),
          ]),
        ),
        jobSourceId: Type.Optional(Type.String()),
        secrets: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
            description:
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          }),
        ),
        domains: Type.Array(Type.Union([Type.Literal('repo'), Type.Literal('discussion')]), {
          minItems: 1,
        }),
        secret: Type.Optional(Type.String({ pattern: '^[\\x20-\\x7F]*$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        watched: Type.Array(
          Type.Object({
            type: Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
              Type.Literal('user'),
              Type.Literal('org'),
            ]),
            name: Type.String(),
          }),
          { minItems: 1 },
        ),
        url: Type.Optional(Type.String({ format: 'uri' })),
        job: Type.Optional(
          Type.Union([
            Type.Object({
              spaceId: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
              dockerImage: Type.Optional(Type.String()),
              arguments: Type.Optional(Type.Array(Type.String())),
              command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
              environment: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                  default: {},
                }),
              ),
              secrets: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                }),
              ),
              flavor: Type.Union([
                Type.Literal('cpu-basic'),
                Type.Literal('cpu-upgrade'),
                Type.Literal('cpu-performance'),
                Type.Literal('cpu-xl'),
                Type.Literal('sprx8'),
                Type.Literal('zero-a10g'),
                Type.Literal('t4-small'),
                Type.Literal('t4-medium'),
                Type.Literal('l4x1'),
                Type.Literal('l4x4'),
                Type.Literal('l40sx1'),
                Type.Literal('l40sx4'),
                Type.Literal('l40sx8'),
                Type.Literal('a10g-small'),
                Type.Literal('a10g-large'),
                Type.Literal('a10g-largex2'),
                Type.Literal('a10g-largex4'),
                Type.Literal('a100-large'),
                Type.Literal('a100x4'),
                Type.Literal('a100x8'),
                Type.Literal('h200'),
                Type.Literal('h200x2'),
                Type.Literal('h200x4'),
                Type.Literal('h200x8'),
                Type.Literal('rtx-pro-6000'),
                Type.Literal('rtx-pro-6000x2'),
                Type.Literal('rtx-pro-6000x4'),
                Type.Literal('rtx-pro-6000x8'),
                Type.Literal('inf2x6'),
              ]),
              arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
              timeoutSeconds: Type.Optional(
                Type.Union(
                  [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                  { default: null },
                ),
              ),
              schedulingTimeoutSeconds: Type.Optional(
                Type.Integer({
                  minimum: 5,
                  maximum: 86400,
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                }),
              ),
              attempts: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                  default: 1,
                }),
              ),
              labels: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                  {
                    propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                    description:
                      'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  },
                ),
              ),
              volumes: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Union([
                      Type.Literal('bucket'),
                      Type.Literal('model'),
                      Type.Literal('dataset'),
                      Type.Literal('space'),
                    ]),
                    source: Type.String({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                    mountPath: Type.String({
                      pattern: '^\\/.*',
                      description: "Mount path inside the container, e.g. '/data'",
                    }),
                    revision: Type.Optional(
                      Type.String({
                        description: "Git revision (only for repos, defaults to 'main')",
                      }),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      }),
                    ),
                    path: Type.Optional(
                      Type.String({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      }),
                    ),
                  }),
                  {
                    minItems: 1,
                    description:
                      'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  },
                ),
              ),
              expose: Type.Optional(
                Type.Object(
                  {
                    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                    }),
                    portsPublic: Type.Optional(
                      Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                        maxItems: 20,
                        description: 'Subset of `ports` reachable without any authentication.',
                      }),
                    ),
                  },
                  {
                    description:
                      "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  },
                ),
              ),
              ssh: Type.Optional(
                Type.Object(
                  { enabled: Type.Optional(Type.Boolean({ default: false })) },
                  {
                    description:
                      "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  },
                ),
              ),
              network: Type.Optional(
                Type.Object(
                  {
                    group: Type.String({
                      pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                      maxLength: 46,
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                    aliases: Type.Optional(
                      Type.Array(
                        Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                        {
                          maxItems: 20,
                          description:
                            'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                          default: [],
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  },
                ),
              ),
              resourceGroupId: Type.Optional(
                Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              ),
            }),
            Type.Object({
              spaceId: Type.Optional(Type.String()),
              dockerImage: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
              arguments: Type.Optional(Type.Array(Type.String())),
              command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
              environment: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                  default: {},
                }),
              ),
              secrets: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                }),
              ),
              flavor: Type.Union([
                Type.Literal('cpu-basic'),
                Type.Literal('cpu-upgrade'),
                Type.Literal('cpu-performance'),
                Type.Literal('cpu-xl'),
                Type.Literal('sprx8'),
                Type.Literal('zero-a10g'),
                Type.Literal('t4-small'),
                Type.Literal('t4-medium'),
                Type.Literal('l4x1'),
                Type.Literal('l4x4'),
                Type.Literal('l40sx1'),
                Type.Literal('l40sx4'),
                Type.Literal('l40sx8'),
                Type.Literal('a10g-small'),
                Type.Literal('a10g-large'),
                Type.Literal('a10g-largex2'),
                Type.Literal('a10g-largex4'),
                Type.Literal('a100-large'),
                Type.Literal('a100x4'),
                Type.Literal('a100x8'),
                Type.Literal('h200'),
                Type.Literal('h200x2'),
                Type.Literal('h200x4'),
                Type.Literal('h200x8'),
                Type.Literal('rtx-pro-6000'),
                Type.Literal('rtx-pro-6000x2'),
                Type.Literal('rtx-pro-6000x4'),
                Type.Literal('rtx-pro-6000x8'),
                Type.Literal('inf2x6'),
              ]),
              arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
              timeoutSeconds: Type.Optional(
                Type.Union(
                  [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                  { default: null },
                ),
              ),
              schedulingTimeoutSeconds: Type.Optional(
                Type.Integer({
                  minimum: 5,
                  maximum: 86400,
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                }),
              ),
              attempts: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                  default: 1,
                }),
              ),
              labels: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                  {
                    propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                    description:
                      'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  },
                ),
              ),
              volumes: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Union([
                      Type.Literal('bucket'),
                      Type.Literal('model'),
                      Type.Literal('dataset'),
                      Type.Literal('space'),
                    ]),
                    source: Type.String({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                    mountPath: Type.String({
                      pattern: '^\\/.*',
                      description: "Mount path inside the container, e.g. '/data'",
                    }),
                    revision: Type.Optional(
                      Type.String({
                        description: "Git revision (only for repos, defaults to 'main')",
                      }),
                    ),
                    readOnly: Type.Optional(
                      Type.Boolean({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      }),
                    ),
                    path: Type.Optional(
                      Type.String({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      }),
                    ),
                  }),
                  {
                    minItems: 1,
                    description:
                      'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  },
                ),
              ),
              expose: Type.Optional(
                Type.Object(
                  {
                    ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                    }),
                    portsPublic: Type.Optional(
                      Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                        maxItems: 20,
                        description: 'Subset of `ports` reachable without any authentication.',
                      }),
                    ),
                  },
                  {
                    description:
                      "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  },
                ),
              ),
              ssh: Type.Optional(
                Type.Object(
                  { enabled: Type.Optional(Type.Boolean({ default: false })) },
                  {
                    description:
                      "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  },
                ),
              ),
              network: Type.Optional(
                Type.Object(
                  {
                    group: Type.String({
                      pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                      maxLength: 46,
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                    aliases: Type.Optional(
                      Type.Array(
                        Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                        {
                          maxItems: 20,
                          description:
                            'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                          default: [],
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  },
                ),
              ),
              resourceGroupId: Type.Optional(
                Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              ),
            }),
          ]),
        ),
        jobSourceId: Type.Optional(Type.String()),
        secrets: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
            description:
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          }),
        ),
        domains: Type.Array(Type.Union([Type.Literal('repo'), Type.Literal('discussion')]), {
          minItems: 1,
        }),
        secret: Type.Optional(Type.String({ pattern: '^[\\x20-\\x7F]*$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/:action',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String(),
        action: Type.Union([Type.Literal('enable'), Type.Literal('disable')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/replay/:logId',
    tbValidator('param', Type.Object({ webhookId: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/papers/claim',
    tbValidator(
      'json',
      Type.Object({
        paperId: Type.String({
          pattern: '^\\d{4}\\.\\d{4,5}$',
          description: 'ArXiv paper identifier being claimed.',
        }),
        claimAuthorId: Type.String({
          pattern: '^[0-9a-fA-F]{24}$',
          minLength: 24,
          maxLength: 24,
          description: 'Author entry on the paper being claimed.',
        }),
        targetUserId: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description: 'HF user who should receive the claim.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers',
    tbValidator(
      'json',
      Type.Record(
        Type.String(),
        Type.Object({
          enabled: Type.Boolean(),
          position: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
        }),
        {
          propertyNames: Type.Union([
            Type.Literal('baseten'),
            Type.Literal('cohere'),
            Type.Literal('cerebras'),
            Type.Literal('deepinfra'),
            Type.Literal('fal-ai'),
            Type.Literal('featherless-ai'),
            Type.Literal('fireworks-ai'),
            Type.Literal('groq'),
            Type.Literal('hf-inference'),
            Type.Literal('novita'),
            Type.Literal('nscale'),
            Type.Literal('openrouter'),
            Type.Literal('ovhcloud'),
            Type.Literal('publicai'),
            Type.Literal('replicate'),
            Type.Literal('scaleway'),
            Type.Literal('together'),
            Type.Literal('wavespeed'),
            Type.Literal('zai-org'),
            Type.Literal('featherless'),
            Type.Literal('fireworks'),
            Type.Literal('z-ai'),
            Type.Literal('digitalocean'),
            Type.Literal('coreweave'),
            Type.Literal('nebius'),
            Type.Literal('parasail'),
            Type.Literal('primeintellect'),
            Type.Literal('deepseek'),
            Type.Literal('liquid'),
            Type.Literal('mistral'),
            Type.Literal('moonshotai'),
            Type.Literal('reka'),
            Type.Literal('tencent'),
            Type.Literal('other-openrouter-providers'),
          ]),
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers/api-key',
    tbValidator(
      'json',
      Type.Object({
        provider: Type.Union([
          Type.Literal('fal-ai'),
          Type.Literal('replicate'),
          Type.Literal('wavespeed'),
        ]),
        apiKey: Type.String({ maxLength: 1024 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/default-billing-entity',
    tbValidator(
      'json',
      Type.Object({
        orgId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/usage-limits',
    tbValidator(
      'json',
      Type.Object({ spendingLimitCents: Type.Integer({ minimum: 0, maximum: 200000 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/repositories',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(
          Type.String({
            description: 'Filter repositories by name (case-insensitive substring match)',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ],
            { description: 'Filter by repository type' },
          ),
        ),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('storage'), Type.Literal('updatedAt')], {
            description: 'Sort field (default: storage)',
            default: 'storage',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction (default: desc)',
            default: 'desc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/tokens',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description: 'Pagination cursor from the `Link` header',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        q: Type.Optional(
          Type.String({
            description:
              'Filter on `owner:`, `role:`, `status:` and `token:` (last 4 characters), negatable with `-`. Pass `status:all` to include revoked tokens.',
            default: '-status:revoked',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        enforceFineGrained: Type.Boolean(),
        requiresApproval: Type.Optional(Type.Boolean()),
        requiresRepoScope: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/approve',
    tbValidator('param', Type.Object({ name: Type.String(), tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/deny',
    tbValidator('param', Type.Object({ name: Type.String(), tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/revoke',
    tbValidator('param', Type.Object({ name: Type.String(), tokenId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/repositories',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(
          Type.String({
            description: 'Filter repositories by name (case-insensitive substring match)',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ],
            { description: 'Filter by repository type' },
          ),
        ),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('storage'), Type.Literal('updatedAt')], {
            description: 'Sort field (default: storage)',
            default: 'storage',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction (default: desc)',
            default: 'desc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/settings/sso/credentials',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          { clientSecret: Type.String({ minLength: 1, maxLength: 1024 }) },
          { description: 'OIDC client secret' },
        ),
        Type.Object(
          { x509Cert: Type.String({ minLength: 1, maxLength: 10000 }) },
          { description: 'SAML IdP x509 certificate' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/audit-log/export',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(
          Type.String({ examples: ['author:huggingface', 'ip:127.0.0.0', 'type:repo.create'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 200 })),
        description: Type.Optional(Type.String({ maxLength: 500 })),
        spendLimits: Type.Optional(
          Type.Object({
            total: Type.Optional(
              Type.Union([Type.Integer({ minimum: 0, maximum: 9007199254740991 }), Type.Null()]),
            ),
            inferenceProviders: Type.Optional(
              Type.Union([Type.Integer({ minimum: 0, maximum: 9007199254740991 }), Type.Null()]),
            ),
            spaces: Type.Optional(
              Type.Union([Type.Integer({ minimum: 0, maximum: 9007199254740991 }), Type.Null()]),
            ),
            jobs: Type.Optional(
              Type.Union([Type.Integer({ minimum: 0, maximum: 9007199254740991 }), Type.Null()]),
            ),
            endpoints: Type.Optional(
              Type.Union([Type.Integer({ minimum: 0, maximum: 9007199254740991 }), Type.Null()]),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        autoJoin: Type.Optional(
          Type.Union([
            Type.Object({
              enabled: Type.Union([Type.Literal(true), Type.Literal('true')]),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
              scope: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('read_plus')])),
            }),
            Type.Object({ enabled: Type.Union([Type.Literal(false), Type.Literal('false')]) }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        users: Type.Array(
          Type.Union([
            Type.Object({
              name: Type.String(),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
            }),
            Type.Object({
              user: Type.String(),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
            }),
          ]),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        username: Type.String({
          pattern: '^\\b(?!\\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\\b$',
          minLength: 2,
          maxLength: 42,
          description: 'Username of an existing Hugging Face user',
        }),
        role: Type.Union([Type.Literal('read'), Type.Literal('write')], {
          description: 'Role the invitee gets inside the resource group',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    tbValidator('param', Type.Object({ name: Type.String(), resourceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), resourceGroupId: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), resourceGroupId: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), resourceGroupId: Type.String(), username: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), resourceGroupId: Type.String(), username: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          role: Type.Union([
            Type.Literal('admin'),
            Type.Literal('write'),
            Type.Literal('contributor'),
            Type.Literal('read'),
            Type.Literal('no_access'),
            Type.Literal('inherit'),
          ]),
        }),
        Type.Object(
          { resetToScimRole: Type.Literal(true) },
          { description: 'Reset the role to the one mapped from SCIM groups' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 200 }),
        description: Type.Optional(Type.String({ maxLength: 500 })),
        users: Type.Optional(
          Type.Array(
            Type.Object({
              user: Type.String(),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
            }),
            { default: [] },
          ),
        ),
        repos: Type.Optional(Type.Array(RepoIdSchema, { default: [] })),
        autoJoin: Type.Optional(
          Type.Union([
            Type.Object({
              enabled: Type.Literal(true),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
              scope: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('read_plus')])),
            }),
            Type.Object({ enabled: Type.Literal(false) }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/settings',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/settings',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        minRoleToCreate: Type.Optional(
          Type.Union(
            [
              Type.Literal('admin'),
              Type.Literal('write'),
              Type.Literal('contributor'),
              Type.Literal('read'),
            ],
            { description: 'Minimum organization role required to create a resource group' },
          ),
        ),
        allowExternalInvites: Type.Optional(
          Type.String({
            description:
              'Whether resource group admins may invite users from outside the organization',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/network-security',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/settings/network-security',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        enforceAuth: Type.Optional(Type.Boolean()),
        enforceIpRestriction: Type.Optional(Type.Boolean()),
        highRateLimits: Type.Optional(Type.Boolean()),
        ipRanges: Type.Optional(
          Type.Array(
            Type.Union([
              Type.String({
                pattern:
                  '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
              }),
              Type.String({
                pattern:
                  '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
              }),
            ]),
          ),
        ),
        blockedContents: Type.Optional(
          Type.Array(
            Type.Object({
              resource: Type.Union([
                Type.Union([
                  Type.Literal('dataset'),
                  Type.Literal('model'),
                  Type.Literal('space'),
                  Type.Literal('bucket'),
                  Type.Literal('kernel'),
                  Type.Literal('container'),
                ]),
                Type.Literal('*'),
              ]),
              scope: Type.String({ minLength: 1 }),
            }),
          ),
        ),
        allowedContents: Type.Optional(
          Type.Array(
            Type.Object({
              resource: Type.Union([
                Type.Union([
                  Type.Literal('dataset'),
                  Type.Literal('model'),
                  Type.Literal('space'),
                  Type.Literal('bucket'),
                  Type.Literal('kernel'),
                  Type.Literal('container'),
                ]),
                Type.Literal('*'),
              ]),
              scope: Type.String({ minLength: 1 }),
            }),
          ),
        ),
        keepReposMetadataVisible: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Display name for the service account',
        }),
        description: Type.Optional(
          Type.String({
            maxLength: 500,
            description: 'Optional description of what this service account is used for',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    tbValidator('param', Type.Object({ name: Type.String(), serviceAccountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    tbValidator('param', Type.Object({ name: Type.String(), serviceAccountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    tbValidator('param', Type.Object({ name: Type.String(), serviceAccountId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Display name for the token',
            default: 'API Token',
          }),
        ),
        permissions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('repo.content.read'),
              Type.Literal('repo.contribute.write'),
              Type.Literal('repo.write'),
              Type.Literal('inference.serverless.write'),
              Type.Literal('inference.endpoints.infer.write'),
              Type.Literal('inference.endpoints.write'),
              Type.Literal('org.read'),
              Type.Literal('org.write'),
              Type.Literal('collection.read'),
              Type.Literal('collection.write'),
              Type.Literal('resourceGroup.write'),
              Type.Literal('job.write'),
              Type.Literal('org.serviceAccounts.read'),
              Type.Literal('org.serviceAccounts.write'),
              Type.Literal('org.auditLog.write'),
            ]),
            { description: 'Org-wide permissions for this token', default: [] },
          ),
        ),
        repoIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }), {
            description:
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          }),
        ),
        repoPermissions: Type.Optional(
          Type.Array(Type.Union([Type.Literal('repo.content.read'), Type.Literal('repo.write')]), {
            description: 'Permissions granted on the selected `repoIds`.',
            default: [],
          }),
        ),
        resourceGroupIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }), {
            description:
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          }),
        ),
        resourceGroupPermissions: Type.Optional(
          Type.Array(Type.Union([Type.Literal('repo.content.read'), Type.Literal('repo.write')]), {
            description:
              'Permissions granted on the repositories of the selected `resourceGroupIds`.',
            default: [],
          }),
        ),
        userPermissions: Type.Optional(
          Type.Array(Type.Literal('user.gated-repos-requests.write'), {
            description: 'Permissions on the service account itself.',
            default: [],
          }),
        ),
        endpointPatterns: Type.Optional(
          Type.Array(Type.String({ pattern: '^[^.?()\\]\\\\[{}]+$', maxLength: 256 }), {
            maxItems: 20,
            description:
              "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
            default: [],
          }),
        ),
        skipNetworkSecurity: Type.Optional(
          Type.Boolean({
            description:
              "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
            default: false,
          }),
        ),
        canReadGatedRepos: Type.Optional(
          Type.Boolean({
            description: 'Read contents of gated repos the service account has access to.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), serviceAccountId: Type.String(), tokenId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), serviceAccountId: Type.String(), tokenId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'New display name for the token',
          }),
        ),
        permissions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('repo.content.read'),
              Type.Literal('repo.contribute.write'),
              Type.Literal('repo.write'),
              Type.Literal('inference.serverless.write'),
              Type.Literal('inference.endpoints.infer.write'),
              Type.Literal('inference.endpoints.write'),
              Type.Literal('org.read'),
              Type.Literal('org.write'),
              Type.Literal('collection.read'),
              Type.Literal('collection.write'),
              Type.Literal('resourceGroup.write'),
              Type.Literal('job.write'),
              Type.Literal('org.serviceAccounts.read'),
              Type.Literal('org.serviceAccounts.write'),
              Type.Literal('org.auditLog.write'),
            ]),
            { description: 'Org-wide permissions for this token' },
          ),
        ),
        repoIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }), {
            description:
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          }),
        ),
        repoPermissions: Type.Optional(
          Type.Array(Type.Union([Type.Literal('repo.content.read'), Type.Literal('repo.write')]), {
            description: 'Permissions granted on the selected `repoIds`.',
          }),
        ),
        resourceGroupIds: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }), {
            description:
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          }),
        ),
        resourceGroupPermissions: Type.Optional(
          Type.Array(Type.Union([Type.Literal('repo.content.read'), Type.Literal('repo.write')]), {
            description:
              'Permissions granted on the repositories of the selected `resourceGroupIds`.',
          }),
        ),
        userPermissions: Type.Optional(
          Type.Array(Type.Literal('user.gated-repos-requests.write'), {
            description: 'Permissions on the service account itself.',
          }),
        ),
        endpointPatterns: Type.Optional(
          Type.Array(Type.String({ pattern: '^[^.?()\\]\\\\[{}]+$', maxLength: 256 }), {
            maxItems: 20,
            description:
              "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          }),
        ),
        skipNetworkSecurity: Type.Optional(
          Type.Boolean({
            description:
              "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
          }),
        ),
        canReadGatedRepos: Type.Optional(
          Type.Boolean({
            description: 'Read contents of gated repos the service account has access to.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    tbValidator(
      'param',
      Type.Object({ name: Type.String(), serviceAccountId: Type.String(), tokenId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    tbValidator('param', Type.Object({ name: Type.String(), serviceAccountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    tbValidator('param', Type.Object({ name: Type.String(), serviceAccountId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        issuerUrl: Type.String({
          format: 'uri',
          description:
            'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
        }),
        claims: Type.Record(
          Type.String(),
          Type.Union(
            [
              Type.Object({ kind: Type.Literal('eq'), value: Type.String() }),
              Type.Object({ kind: Type.Literal('prefix'), value: Type.String({ minLength: 1 }) }),
            ],
            { description: 'The claim must equal `value` (`eq`) or start with it (`prefix`).' },
          ),
          {
            propertyNames: Type.String(),
            description:
              'Claims the OIDC token must match, by claim name. At least one is required.',
          },
        ),
        capabilities: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('inference-api'), Type.Literal('request-gated-repos')]),
            {
              description:
                'Scopes granted to matching tokens on top of `gated-repos` (read the gated repos the account has access to).',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String(),
        serviceAccountId: Type.String(),
        publisherId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/avatar',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        redirect: Type.Optional(
          Type.String({ description: 'Redirect to the avatar url instead of returning it' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/members',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        email: Type.Optional(
          Type.String({
            format: 'email',
            pattern:
              "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          }),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        includeExternal: Type.Optional(
          Type.String({
            description: 'Include external collaborators. Only honored for org admins.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/role',
    tbValidator('param', Type.Object({ name: Type.String(), username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        role: Type.Union([
          Type.Literal('admin'),
          Type.Literal('write'),
          Type.Literal('contributor'),
          Type.Literal('read'),
          Type.Literal('no_access'),
        ]),
        resourceGroups: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              role: Type.Union([
                Type.Literal('admin'),
                Type.Literal('write'),
                Type.Literal('contributor'),
                Type.Literal('read'),
                Type.Literal('no_access'),
                Type.Literal('inherit'),
              ]),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/account-type',
    tbValidator('param', Type.Object({ name: Type.String(), username: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ accountType: Type.Union([Type.Literal('member'), Type.Literal('external')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ServiceProviderConfig',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ResourceTypes',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas/:schemaId',
    tbValidator('param', Type.Object({ name: Type.String(), schemaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1000',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        filter: Type.Optional(
          Type.String({
            description:
              'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
            default: '',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Users',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.String(), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
        }),
        userName: Type.String({
          pattern: '^\\b(?!\\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\\b$',
          minLength: 2,
          maxLength: 42,
          description:
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
        }),
        emails: Type.Array(
          Type.Object({
            value: Type.String({
              format: 'email',
              pattern:
                "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
            }),
          }),
          { minItems: 1, maxItems: 1 },
        ),
        name: Type.Object({
          givenName: Type.String({ minLength: 1 }),
          familyName: Type.String({ minLength: 1 }),
        }),
        active: Type.Optional(Type.Boolean({ default: true })),
        externalId: Type.String({
          description:
            'External ID for the user, it must be unique within the organization and is required for managed users',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.String(), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
        }),
        userName: Type.String({
          pattern: '^\\b(?!\\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\\b$',
          minLength: 2,
          maxLength: 42,
          description:
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
        }),
        emails: Type.Array(
          Type.Object({
            value: Type.String({
              format: 'email',
              pattern:
                "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
            }),
          }),
          { maxItems: 1 },
        ),
        name: Type.Object({
          givenName: Type.String({ minLength: 1 }),
          familyName: Type.String({ minLength: 1 }),
        }),
        active: Type.Optional(Type.Boolean({ default: true })),
        externalId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']],
        }),
        Operations: Type.Array(
          Type.Object({
            op: Type.String(),
            path: Type.Optional(
              Type.Union([
                Type.Literal('active'),
                Type.Literal('externalId'),
                Type.Literal('userName'),
                Type.Literal('emails[type eq "work"].value'),
                Type.Literal('name.givenName'),
                Type.Literal('name.familyName'),
              ]),
            ),
            value: Type.Any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1000',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        filter: Type.Optional(Type.String({ default: '' })),
        excludedAttributes: Type.Optional(Type.Literal('members')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String(),
        externalId: Type.Optional(Type.String()),
        members: Type.Array(
          Type.Object({
            value: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          }),
          { description: 'Array of SCIM user ids' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ excludedAttributes: Type.Optional(Type.Literal('members')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:schemas:core:2.0:Group'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
        }),
        displayName: Type.String(),
        externalId: Type.Optional(Type.String()),
        members: Type.Array(
          Type.Object({
            value: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']],
        }),
        Operations: Type.Array(
          Type.Union([
            Type.Object({
              op: Type.String(),
              path: Type.String(),
              value: Type.Optional(Type.Array(Type.Object({ value: Type.String() }))),
            }),
            Type.Object({
              op: Type.String(),
              path: Type.Optional(Type.String()),
              value: Type.Any(),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1000',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        filter: Type.Optional(
          Type.String({
            description:
              'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
            default: '',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.String(), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
        }),
        userName: Type.String({
          description: 'IdP username. Ignored: the user is matched by confirmed email',
        }),
        emails: Type.Array(
          Type.Object({
            value: Type.String({
              format: 'email',
              pattern:
                "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
            }),
          }),
          { minItems: 1, maxItems: 1 },
        ),
        active: Type.Optional(Type.Boolean({ default: true })),
        externalId: Type.String({
          description:
            'IdP SCIM identifier, used to look the user up. SSO login matches the SAML NameID or OIDC sub separately',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.String(), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:User']],
        }),
        active: Type.Optional(Type.Boolean({ default: true })),
        externalId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    tbValidator('param', Type.Object({ name: Type.String(), userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']],
        }),
        Operations: Type.Array(
          Type.Object({
            op: Type.String({
              description: '`remove` operation is not supported for non-managed organizations',
            }),
            path: Type.Optional(
              Type.Union([
                Type.Literal('active'),
                Type.Literal('externalId'),
                Type.Literal('userName'),
                Type.Literal('emails[type eq "work"].value'),
                Type.Literal('name.givenName'),
                Type.Literal('name.familyName'),
              ]),
            ),
            value: Type.Any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1000',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        filter: Type.Optional(Type.String({ default: '' })),
        excludedAttributes: Type.Optional(Type.Literal('members')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String(),
        externalId: Type.Optional(Type.String()),
        members: Type.Array(
          Type.Object({
            value: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          }),
          { description: 'Array of SCIM user ids' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ excludedAttributes: Type.Optional(Type.Literal('members')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:schemas:core:2.0:Group'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']],
        }),
        displayName: Type.String(),
        externalId: Type.Optional(Type.String()),
        members: Type.Array(
          Type.Object({
            value: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    tbValidator('param', Type.Object({ name: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schemas: Type.Array(Type.Literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'), {
          minItems: 1,
          examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']],
        }),
        Operations: Type.Array(
          Type.Union([
            Type.Object({
              op: Type.String(),
              path: Type.String(),
              value: Type.Optional(Type.Array(Type.Object({ value: Type.String() }))),
            }),
            Type.Object({
              op: Type.String(),
              path: Type.Optional(Type.String()),
              value: Type.Any(),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/registry/token',
    tbValidator(
      'query',
      Type.Object({
        service: Type.String({
          minLength: 1,
          description: 'Registry service identifier — placed in the JWT `aud` claim.',
        }),
        scope: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'Docker Distribution scope(s), e.g. `repository:org/img:push,pull`. May be repeated.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reply',
    tbValidator('param', Type.Object({ slug: Type.String(), commentId: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reaction',
    tbValidator('param', Type.Object({ slug: Type.String(), commentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        reaction: Type.Union([
          Type.Literal('🔥'),
          Type.Literal('🚀'),
          Type.Literal('👀'),
          Type.Literal('❤️'),
          Type.Literal('🤗'),
          Type.Literal('😎'),
          Type.Literal('➕'),
          Type.Literal('🧠'),
          Type.Literal('👍'),
          Type.Literal('🤝'),
          Type.Literal('😔'),
          Type.Literal('🤯'),
        ]),
        action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/hide',
    tbValidator('param', Type.Object({ slug: Type.String(), commentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.Union([
            Type.Literal('Spam'),
            Type.Literal('Abuse'),
            Type.Literal('Graphic Content'),
            Type.Literal('Resolved'),
            Type.Literal('Off-Topic'),
            Type.Literal('Low Quality'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/edit',
    tbValidator('param', Type.Object({ slug: Type.String(), commentId: Type.String() })),
    tbValidator('json', Type.Object({ content: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reply',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reaction',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reaction: Type.Union([
          Type.Literal('🔥'),
          Type.Literal('🚀'),
          Type.Literal('👀'),
          Type.Literal('❤️'),
          Type.Literal('🤗'),
          Type.Literal('😎'),
          Type.Literal('➕'),
          Type.Literal('🧠'),
          Type.Literal('👍'),
          Type.Literal('🤝'),
          Type.Literal('😔'),
          Type.Literal('🤯'),
        ]),
        action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/hide',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.Union([
            Type.Literal('Spam'),
            Type.Literal('Abuse'),
            Type.Literal('Graphic Content'),
            Type.Literal('Resolved'),
            Type.Literal('Off-Topic'),
            Type.Literal('Low Quality'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/edit',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator('json', Type.Object({ content: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/:namespace/:slug/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the blog to. If null, the blog is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/zh',
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        community_sort: Type.Optional(
          Type.Union([Type.Literal('trending'), Type.Literal('recent')], { default: 'trending' }),
        ),
        tag: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/docs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/docs/search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String({ maxLength: 250 }),
        product: Type.Optional(
          Type.Union([
            Type.Literal('hub'),
            Type.Literal('transformers'),
            Type.Literal('diffusers'),
            Type.Literal('datasets'),
            Type.Literal('gradio'),
            Type.Literal('trackio'),
            Type.Literal('smolagents'),
            Type.Literal('huggingface_hub'),
            Type.Literal('cli'),
            Type.Literal('huggingface.js'),
            Type.Literal('transformers.js'),
            Type.Literal('inference-providers'),
            Type.Literal('inference-endpoints'),
            Type.Literal('peft'),
            Type.Literal('accelerate'),
            Type.Literal('optimum'),
            Type.Literal('optimum-habana'),
            Type.Literal('optimum-neuron'),
            Type.Literal('optimum-intel'),
            Type.Literal('optimum-executorch'),
            Type.Literal('optimum-tpu'),
            Type.Literal('tokenizers'),
            Type.Literal('llm-course'),
            Type.Literal('context-course'),
            Type.Literal('robotics-course'),
            Type.Literal('mcp-course'),
            Type.Literal('smol-course'),
            Type.Literal('agents-course'),
            Type.Literal('deep-rl-course'),
            Type.Literal('computer-vision-course'),
            Type.Literal('evaluate'),
            Type.Literal('tasks'),
            Type.Literal('dataset-viewer'),
            Type.Literal('trl'),
            Type.Literal('openenv'),
            Type.Literal('simulate'),
            Type.Literal('sagemaker'),
            Type.Literal('timm'),
            Type.Literal('safetensors'),
            Type.Literal('tgi'),
            Type.Literal('setfit'),
            Type.Literal('audio-course'),
            Type.Literal('lerobot'),
            Type.Literal('reachy_mini'),
            Type.Literal('autotrain'),
            Type.Literal('tei'),
            Type.Literal('bitsandbytes'),
            Type.Literal('cookbook'),
            Type.Literal('sentence_transformers'),
            Type.Literal('ml-games-course'),
            Type.Literal('diffusion-course'),
            Type.Literal('ml-for-3d-course'),
            Type.Literal('chat-ui'),
            Type.Literal('leaderboards'),
            Type.Literal('lighteval'),
            Type.Literal('argilla'),
            Type.Literal('distilabel'),
            Type.Literal('microsoft-azure'),
            Type.Literal('kernels'),
            Type.Literal('google-cloud'),
            Type.Literal('xet'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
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
    '/api/docs/search/full-text',
    tbValidator(
      'query',
      Type.Object({
        q: Type.String({ maxLength: 250 }),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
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
        domain: Type.Optional(Type.String({ maxLength: 100 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/whoami-v2', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:name/billing/usage-v2',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
            (value) => Number(value) <= 9007199254740991,
            () => 'must be <= 9007199254740991',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        endDate: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
            (value) => Number(value) <= 9007199254740991,
            () => 'must be <= 9007199254740991',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-resource-group',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T00:00:00.000Z',
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T19:46:04.304Z',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-inference-session',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T00:00:00.000Z',
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T19:46:04.305Z',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/inference',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T00:00:00.000Z',
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T19:46:04.306Z',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '7' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 31,
              () => 'must be <= 31',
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
    '/api/organizations/:name/billing/usage/live',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/credits',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Object({ amountUsd: Type.Integer({ minimum: 5, maximum: 5000 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/credits', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/billing/prepaid-credits/purchase-link',
    tbValidator('json', Type.Object({ amountUsd: Type.Integer({ minimum: 5, maximum: 5000 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-v2',
    tbValidator(
      'query',
      Type.Object({
        startDate: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
            (value) => Number(value) <= 9007199254740991,
            () => 'must be <= 9007199254740991',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        endDate: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) > 0,
              () => 'must be > 0',
            ),
            (value) => Number(value) <= 9007199254740991,
            () => 'must be <= 9007199254740991',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-by-inference-session',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T00:00:00.000Z',
          }),
        ),
        endDate: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            default: '2026-12-01T19:46:04.305Z',
          }),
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
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/overview',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/socials',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/avatar',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        redirect: Type.Optional(
          Type.String({ description: 'Redirect to the avatar url instead of returning it' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/likes',
    tbValidator('param', Type.Object({ username: Type.String() })),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description:
              'Cursor for pagination. Always check to see if more results, a page can be empty or not filled.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/followers',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description: 'Cursor for pagination',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.Literal('followedAt'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description: 'Cursor for pagination',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following/orgs',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description: 'Cursor for pagination',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/socials',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/avatars/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/auth-check/:perms',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        perms: Type.Union([Type.Literal('read'), Type.Literal('write'), Type.Literal('infer')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        own: Type.Optional(Type.String()),
        is_creator: Type.Optional(Type.String()),
        creator_id: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        incur_cost: Type.Optional(Type.String()),
        resource_group_id: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        repo_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        endpoint: Type.String(),
        perms: Type.Union([Type.Literal('read'), Type.Literal('write'), Type.Literal('infer')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        own: Type.Optional(Type.String()),
        is_creator: Type.Optional(Type.String()),
        creator_id: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        incur_cost: Type.Optional(Type.String()),
        resource_group_id: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        repo_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/auth-check/:perms',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        perms: Type.Union([Type.Literal('read'), Type.Literal('write')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/auth-check/:perms',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        jobId: Type.String(),
        perms: Type.Union([Type.Literal('read'), Type.Literal('write')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/likers',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('likedAt'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/likers',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('likedAt'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/likers',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('likedAt'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/likers',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(Type.Literal('likedAt'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/treesize/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/treesize/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/treesize/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/safetensors-metadata/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/lfs-files',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
        sort: Type.Optional(
          Type.Union([Type.Literal('size'), Type.Literal('pushedAt')], { default: 'size' }),
        ),
        xet: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/lfs-files',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
        sort: Type.Optional(
          Type.Union([Type.Literal('size'), Type.Literal('pushedAt')], { default: 'size' }),
        ),
        xet: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/lfs-files',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
        sort: Type.Optional(
          Type.Union([Type.Literal('size'), Type.Literal('pushedAt')], { default: 'size' }),
        ),
        xet: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        deletions: Type.Object({
          sha: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }),
          rewriteHistory: Type.Optional(Type.Boolean({ default: true })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        deletions: Type.Object({
          sha: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }),
          rewriteHistory: Type.Optional(Type.Boolean({ default: true })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        deletions: Type.Object({
          sha: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }),
          rewriteHistory: Type.Optional(Type.Boolean({ default: true })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/lfs-files/:sha',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator('query', Type.Object({ rewriteHistory: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/lfs-files/:sha',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator('query', Type.Object({ rewriteHistory: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/lfs-files/:sha',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), sha: Type.String() }),
    ),
    tbValidator('query', Type.Object({ rewriteHistory: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object({
          type: Type.Union([
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('dataset'),
            Type.Literal('kernel'),
          ]),
          name: Type.String({ minLength: 1 }),
        }),
        files: Type.Array(
          Type.Object({
            xetHash: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            filename: Type.Optional(Type.String({ maxLength: 1000 })),
          }),
          { minItems: 1, maxItems: 1000 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/:namespace/:repo/lfs-files/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object({
          type: Type.Union([
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('dataset'),
            Type.Literal('kernel'),
          ]),
          name: Type.String({ minLength: 1 }),
        }),
        files: Type.Array(
          Type.Object({
            xetHash: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            filename: Type.Optional(Type.String({ maxLength: 1000 })),
          }),
          { minItems: 1, maxItems: 1000 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object({
          type: Type.Union([
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('dataset'),
            Type.Literal('kernel'),
          ]),
          name: Type.String({ minLength: 1 }),
        }),
        files: Type.Array(
          Type.Object({
            xetHash: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            filename: Type.Optional(Type.String({ maxLength: 1000 })),
          }),
          { minItems: 1, maxItems: 1000 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object({
          type: Type.Union([
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('dataset'),
            Type.Literal('kernel'),
          ]),
          name: Type.String({ minLength: 1 }),
        }),
        files: Type.Array(
          Type.Object({
            xetHash: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            filename: Type.Optional(Type.String({ maxLength: 1000 })),
          }),
          { minItems: 1, maxItems: 1000 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/lfs-files/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        target: Type.Object({
          type: Type.Union([
            Type.Literal('model'),
            Type.Literal('space'),
            Type.Literal('dataset'),
            Type.Literal('kernel'),
          ]),
          name: Type.String({ minLength: 1 }),
        }),
        files: Type.Array(
          Type.Object({
            xetHash: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            sha256: Type.String({ pattern: '^[0-9a-fA-F]{64}$', minLength: 64, maxLength: 64 }),
            filename: Type.Optional(Type.String({ maxLength: 1000 })),
          }),
          { minItems: 1, maxItems: 1000 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/commits/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -9007199254740991,
                () => 'must be >= -9007199254740991',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.Literal('formatted'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/commits/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -9007199254740991,
                () => 'must be >= -9007199254740991',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.Literal('formatted'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/commits/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -9007199254740991,
                () => 'must be >= -9007199254740991',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.Array(Type.Literal('formatted'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/refs',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ include_prs: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/refs',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ include_prs: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/refs',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ include_prs: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/compare/:compare',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), compare: Type.String() }),
    ),
    tbValidator('query', Type.Object({ raw: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/compare/:compare',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), compare: Type.String() }),
    ),
    tbValidator('query', Type.Object({ raw: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/compare/:compare',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), compare: Type.String() }),
    ),
    tbValidator('query', Type.Object({ raw: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/paths-info/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        paths: Type.Union([Type.Array(Type.String(), { maxItems: 2000 }), Type.String()]),
        expand: Type.Optional(
          Type.Union([Type.String(), Type.Optional(Type.Boolean({ default: false }))], {
            description: 'Expand the response with the last commit and security file status',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/paths-info/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        paths: Type.Union([Type.Array(Type.String(), { maxItems: 2000 }), Type.String()]),
        expand: Type.Optional(
          Type.Union([Type.String(), Type.Optional(Type.Boolean({ default: false }))], {
            description: 'Expand the response with the last commit and security file status',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/paths-info/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        paths: Type.Union([Type.Array(Type.String(), { maxItems: 2000 }), Type.String()]),
        expand: Type.Optional(
          Type.Union([Type.String(), Type.Optional(Type.Boolean({ default: false }))], {
            description: 'Expand the response with the last commit and security file status',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/preupload/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        files: Type.Array(
          Type.Object({ path: Type.String(), size: Type.Number(), sample: Type.String() }),
          { maxItems: 1000 },
        ),
        gitAttributes: Type.Optional(
          Type.String({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          }),
        ),
        gitIgnore: Type.Optional(
          Type.String({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/preupload/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        files: Type.Array(
          Type.Object({ path: Type.String(), size: Type.Number(), sample: Type.String() }),
          { maxItems: 1000 },
        ),
        gitAttributes: Type.Optional(
          Type.String({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          }),
        ),
        gitIgnore: Type.Optional(
          Type.String({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/preupload/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        files: Type.Array(
          Type.Object({ path: Type.String(), size: Type.Number(), sample: Type.String() }),
          { maxItems: 1000 },
        ),
        gitAttributes: Type.Optional(
          Type.String({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          }),
        ),
        gitIgnore: Type.Optional(
          Type.String({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-write-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-write-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-write-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-write-token',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-write-token',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-read-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-read-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-read-token/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-read-token',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-read-token',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/commit/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        create_pr: Type.Optional(
          Type.String({ description: 'Whether to create a pull request from the commit' }),
        ),
        hot_reload: Type.Optional(
          Type.String({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/x-ndjson')], {
            description: '`application/x-ndjson` if you to commit by json lines',
            default: 'application/x-ndjson',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/commit/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        create_pr: Type.Optional(
          Type.String({ description: 'Whether to create a pull request from the commit' }),
        ),
        hot_reload: Type.Optional(
          Type.String({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/x-ndjson')], {
            description: '`application/x-ndjson` if you to commit by json lines',
            default: 'application/x-ndjson',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/commit/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        create_pr: Type.Optional(
          Type.String({ description: 'Whether to create a pull request from the commit' }),
        ),
        hot_reload: Type.Optional(
          Type.String({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/x-ndjson')], {
            description: '`application/x-ndjson` if you to commit by json lines',
            default: 'application/x-ndjson',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ tag: Type.String(), message: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ tag: Type.String(), message: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ tag: Type.String(), message: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/tag/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        startingPoint: Type.Optional(Type.String({ description: 'The commit to start from' })),
        emptyBranch: Type.Optional(
          Type.Boolean({ description: 'Create an empty branch', default: false }),
        ),
        overwrite: Type.Optional(
          Type.Boolean({
            description: 'Overwrite the branch if it already exists',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        startingPoint: Type.Optional(Type.String({ description: 'The commit to start from' })),
        emptyBranch: Type.Optional(
          Type.Boolean({ description: 'Create an empty branch', default: false }),
        ),
        overwrite: Type.Optional(
          Type.Boolean({
            description: 'Overwrite the branch if it already exists',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        startingPoint: Type.Optional(Type.String({ description: 'The commit to start from' })),
        emptyBranch: Type.Optional(
          Type.Boolean({ description: 'Create an empty branch', default: false }),
        ),
        overwrite: Type.Optional(
          Type.Boolean({
            description: 'Overwrite the branch if it already exists',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/branch/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/super-squash/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ message: Type.Optional(Type.String({ maxLength: 500 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/super-squash/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ message: Type.Optional(Type.String({ maxLength: 500 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/super-squash/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    tbValidator('json', Type.Object({ message: Type.Optional(Type.String({ maxLength: 500 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/models/:namespace/:repo/settings',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        private: Type.Optional(Type.Boolean()),
        visibility: Type.Optional(
          Type.Union([Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')], {
            description: 'Repository visibility. `protected` is only supported for Spaces.',
          }),
        ),
        discussionsDisabled: Type.Optional(Type.Boolean()),
        discussionsSorting: Type.Optional(
          Type.Union([
            Type.Literal('recently-created'),
            Type.Literal('trending'),
            Type.Literal('reactions'),
          ]),
        ),
        gated: Type.Optional(
          Type.Union([
            Type.Literal(false),
            Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
          ]),
        ),
        orgMembersGated: Type.Optional(
          Type.Boolean({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          }),
        ),
        gatedProfileSharing: Type.Optional(
          Type.Union(
            [
              Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
              Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
            ],
            {
              description:
                'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            },
          ),
        ),
        gatedNotificationsEmail: Type.Optional(
          Type.String({
            format: 'email',
            pattern:
              "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          }),
        ),
        gatedNotificationsMode: Type.Optional(
          Type.Union([Type.Literal('bulk'), Type.Literal('real-time')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/settings',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        private: Type.Optional(Type.Boolean()),
        visibility: Type.Optional(
          Type.Union([Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')], {
            description: 'Repository visibility. `protected` is only supported for Spaces.',
          }),
        ),
        discussionsDisabled: Type.Optional(Type.Boolean()),
        discussionsSorting: Type.Optional(
          Type.Union([
            Type.Literal('recently-created'),
            Type.Literal('trending'),
            Type.Literal('reactions'),
          ]),
        ),
        gated: Type.Optional(
          Type.Union([
            Type.Literal(false),
            Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
          ]),
        ),
        orgMembersGated: Type.Optional(
          Type.Boolean({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          }),
        ),
        gatedProfileSharing: Type.Optional(
          Type.Union(
            [
              Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
              Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
            ],
            {
              description:
                'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            },
          ),
        ),
        gatedNotificationsEmail: Type.Optional(
          Type.String({
            format: 'email',
            pattern:
              "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          }),
        ),
        gatedNotificationsMode: Type.Optional(
          Type.Union([Type.Literal('bulk'), Type.Literal('real-time')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/datasets/:namespace/:repo/settings',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        private: Type.Optional(Type.Boolean()),
        visibility: Type.Optional(
          Type.Union([Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')], {
            description: 'Repository visibility. `protected` is only supported for Spaces.',
          }),
        ),
        discussionsDisabled: Type.Optional(Type.Boolean()),
        discussionsSorting: Type.Optional(
          Type.Union([
            Type.Literal('recently-created'),
            Type.Literal('trending'),
            Type.Literal('reactions'),
          ]),
        ),
        gated: Type.Optional(
          Type.Union([
            Type.Literal(false),
            Type.Union([Type.Literal('auto'), Type.Literal('manual')]),
          ]),
        ),
        orgMembersGated: Type.Optional(
          Type.Boolean({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          }),
        ),
        gatedProfileSharing: Type.Optional(
          Type.Union(
            [
              Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
              Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
            ],
            {
              description:
                'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            },
          ),
        ),
        gatedNotificationsEmail: Type.Optional(
          Type.String({
            format: 'email',
            pattern:
              "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
          }),
        ),
        gatedNotificationsMode: Type.Optional(
          Type.Union([Type.Literal('bulk'), Type.Literal('real-time')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
          Type.Literal('buckets'),
          Type.Literal('containers'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
          Type.Literal('buckets'),
          Type.Literal('containers'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        issuerUrl: Type.String({
          format: 'uri',
          description:
            'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
        }),
        claims: Type.Record(
          Type.String(),
          Type.Union(
            [
              Type.Object({ kind: Type.Literal('eq'), value: Type.String() }),
              Type.Object({ kind: Type.Literal('prefix'), value: Type.String({ minLength: 1 }) }),
            ],
            { description: 'The claim must equal `value` (`eq`) or start with it (`prefix`).' },
          ),
          {
            propertyNames: Type.String(),
            description:
              'Claims the OIDC token must match, by claim name. At least one is required.',
          },
        ),
        permissions: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('repo.content.read'), Type.Literal('repo.content.write')]),
            {
              minItems: 1,
              description:
                'Permissions granted on the repo to matching tokens. Defaults to `["repo.content.write"]`.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
          Type.Literal('buckets'),
          Type.Literal('containers'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        publisherId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/tree/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          }),
        ),
        recursive: Type.Optional(
          Type.String({ description: 'If true, returns the tree recursively.' }),
        ),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/tree/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          }),
        ),
        recursive: Type.Optional(
          Type.String({ description: 'If true, returns the tree recursively.' }),
        ),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/tree/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Type.String({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          }),
        ),
        recursive: Type.Optional(
          Type.String({ description: 'If true, returns the tree recursively.' }),
        ),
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
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/notebook/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/notebook/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/notebook/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/scan',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/scan',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/scan',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/scan',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union(
            [Type.Literal('all'), Type.Literal('discussion'), Type.Literal('pull_request')],
            { default: 'all' },
          ),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('open'), Type.Literal('closed')], {
            default: 'all',
          }),
        ),
        author: Type.Optional(
          Type.String({
            pattern: '^\\b(?!\\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\\b$',
            minLength: 2,
            maxLength: 42,
          }),
        ),
        search: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('recently-created'), Type.Literal('trending'), Type.Literal('reactions')],
            { default: 'recently-created' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        title: Type.String({ minLength: 3, maxLength: 200 }),
        description: Type.String({ maxLength: 65536 }),
        pullRequest: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/status',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([Type.Literal('open'), Type.Literal('closed')]),
        comment: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/title',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ title: Type.String({ minLength: 3, maxLength: 200 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/pin',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ pinned: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/merge',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ comment: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num/ref',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num/storage',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/ignore',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ action: Type.Union([Type.Literal('add'), Type.Literal('remove')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
        commentId: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({ content: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
        commentId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.Union([
            Type.Literal('Spam'),
            Type.Literal('Abuse'),
            Type.Literal('Graphic Content'),
            Type.Literal('Resolved'),
            Type.Literal('Off-Topic'),
            Type.Literal('Low Quality'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('spaces'),
          Type.Literal('datasets'),
          Type.Literal('kernels'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
        num: Type.String(),
        commentId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reaction: Type.Union([
          Type.Literal('🔥'),
          Type.Literal('🚀'),
          Type.Literal('👀'),
          Type.Literal('❤️'),
          Type.Literal('🤗'),
          Type.Literal('😎'),
          Type.Literal('➕'),
          Type.Literal('🧠'),
          Type.Literal('👍'),
          Type.Literal('🤝'),
          Type.Literal('😔'),
          Type.Literal('🤯'),
        ]),
        action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String({ description: 'Filter by search term' })),
        author: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description: 'Filter by author',
          }),
        ),
        id: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], { description: 'Filter by ID' }),
        ),
        arxivIds: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description: 'Filter by Arxiv ID',
          }),
        ),
        filter: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], { description: 'Filter by tags' }),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('downloads'),
              Type.Literal('likes'),
              Type.Literal('lastModified'),
              Type.Literal('trendingScore'),
              Type.Literal('likes30d'),
              Type.Literal('_id'),
              Type.Literal('id'),
            ],
            {
              description: 'Sort field (e.g. downloads, likes, lastModified, trendingScore)',
              default: 'trendingScore',
            },
          ),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('-1')], {
            description: 'Sort direction: 1 for ascending, -1 for descending',
            default: '-1',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor from Link header' })),
        full: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        gated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('author'),
                Type.Literal('cardData'),
                Type.Literal('disabled'),
                Type.Literal('downloads'),
                Type.Literal('downloadsAllTime'),
                Type.Literal('gated'),
                Type.Literal('lastModified'),
                Type.Literal('createdAt'),
                Type.Literal('likes'),
                Type.Literal('private'),
                Type.Literal('sha'),
                Type.Literal('files'),
                Type.Literal('tags'),
                Type.Literal('trendingScore'),
                Type.Literal('buildMetadata'),
                Type.Literal('supportedDriverFamilies'),
                Type.Literal('resourceGroup'),
                Type.Literal('arxivIds'),
              ]),
              Type.Array(
                Type.Union([
                  Type.Literal('author'),
                  Type.Literal('cardData'),
                  Type.Literal('disabled'),
                  Type.Literal('downloads'),
                  Type.Literal('downloadsAllTime'),
                  Type.Literal('gated'),
                  Type.Literal('lastModified'),
                  Type.Literal('createdAt'),
                  Type.Literal('likes'),
                  Type.Literal('private'),
                  Type.Literal('sha'),
                  Type.Literal('files'),
                  Type.Literal('tags'),
                  Type.Literal('trendingScore'),
                  Type.Literal('buildMetadata'),
                  Type.Literal('supportedDriverFamilies'),
                  Type.Literal('resourceGroup'),
                  Type.Literal('arxivIds'),
                ]),
              ),
            ],
            { description: 'Display specific fields in the response' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/revision/:rev',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), rev: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/access-request/approve',
    tbValidator(
      'json',
      Type.Object({
        namespace: Type.String({ minLength: 1 }),
        sendEmail: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/leaderboard',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        task_id: Type.Optional(Type.String()),
        max_params: Type.Optional(Type.String()),
        base_model: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/jwt',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        write: Type.Optional(Type.String()),
        expiration: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          }),
        ),
        expires_in: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        encrypted: Type.Optional(Type.String()),
        inference_api: Type.Optional(Type.String()),
        include_pro_status: Type.Optional(
          Type.String({ description: 'Use billing_details instead.', deprecated: true }),
        ),
        billing_details: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/jwt',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        write: Type.Optional(Type.String()),
        expiration: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          }),
        ),
        expires_in: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        encrypted: Type.Optional(Type.String()),
        inference_api: Type.Optional(Type.String()),
        include_pro_status: Type.Optional(
          Type.String({ description: 'Use billing_details instead.', deprecated: true }),
        ),
        billing_details: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/jwt',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        write: Type.Optional(Type.String()),
        expiration: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          }),
        ),
        expires_in: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 60,
                () => 'must be >= 60',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        encrypted: Type.Optional(Type.String()),
        inference_api: Type.Optional(Type.String()),
        include_pro_status: Type.Optional(
          Type.String({ description: 'Use billing_details instead.', deprecated: true }),
        ),
        billing_details: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/agent-harnesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/models-tags-by-type',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('pipeline_tag'),
            Type.Literal('library'),
            Type.Literal('dataset'),
            Type.Literal('bucket'),
            Type.Literal('language'),
            Type.Literal('license'),
            Type.Literal('arxiv'),
            Type.Literal('doi'),
            Type.Literal('region'),
            Type.Literal('deploy'),
            Type.Literal('other'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets-tags-by-type',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('benchmark'),
            Type.Literal('task_categories'),
            Type.Literal('size_categories'),
            Type.Literal('modality'),
            Type.Literal('format'),
            Type.Literal('library'),
            Type.Literal('language'),
            Type.Literal('license'),
            Type.Literal('arxiv'),
            Type.Literal('doi'),
            Type.Literal('region'),
            Type.Literal('other'),
            Type.Literal('task_ids'),
            Type.Literal('annotations_creators'),
            Type.Literal('language_creators'),
            Type.Literal('multilinguality'),
            Type.Literal('source_datasets'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trending',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('dataset'),
            ],
            { default: 'all' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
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
    '/api/quicksearch',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: '' })),
        limit: Type.Optional(
          Type.Union([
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
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        lang: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aa'),
              Type.Literal('ab'),
              Type.Literal('ae'),
              Type.Literal('af'),
              Type.Literal('ak'),
              Type.Literal('am'),
              Type.Literal('an'),
              Type.Literal('ar'),
              Type.Literal('as'),
              Type.Literal('av'),
              Type.Literal('ay'),
              Type.Literal('az'),
              Type.Literal('ba'),
              Type.Literal('be'),
              Type.Literal('bg'),
              Type.Literal('bh'),
              Type.Literal('bi'),
              Type.Literal('bm'),
              Type.Literal('bn'),
              Type.Literal('bo'),
              Type.Literal('br'),
              Type.Literal('bs'),
              Type.Literal('ca'),
              Type.Literal('ce'),
              Type.Literal('ch'),
              Type.Literal('co'),
              Type.Literal('cr'),
              Type.Literal('cs'),
              Type.Literal('cu'),
              Type.Literal('cv'),
              Type.Literal('cy'),
              Type.Literal('da'),
              Type.Literal('de'),
              Type.Literal('dv'),
              Type.Literal('dz'),
              Type.Literal('ee'),
              Type.Literal('el'),
              Type.Literal('en'),
              Type.Literal('eo'),
              Type.Literal('es'),
              Type.Literal('et'),
              Type.Literal('eu'),
              Type.Literal('fa'),
              Type.Literal('ff'),
              Type.Literal('fi'),
              Type.Literal('fj'),
              Type.Literal('fo'),
              Type.Literal('fr'),
              Type.Literal('fy'),
              Type.Literal('ga'),
              Type.Literal('gd'),
              Type.Literal('gl'),
              Type.Literal('gn'),
              Type.Literal('gu'),
              Type.Literal('gv'),
              Type.Literal('ha'),
              Type.Literal('he'),
              Type.Literal('hi'),
              Type.Literal('ho'),
              Type.Literal('hr'),
              Type.Literal('ht'),
              Type.Literal('hu'),
              Type.Literal('hy'),
              Type.Literal('hz'),
              Type.Literal('ia'),
              Type.Literal('id'),
              Type.Literal('ie'),
              Type.Literal('ig'),
              Type.Literal('ii'),
              Type.Literal('ik'),
              Type.Literal('io'),
              Type.Literal('is'),
              Type.Literal('it'),
              Type.Literal('iu'),
              Type.Literal('ja'),
              Type.Literal('jv'),
              Type.Literal('ka'),
              Type.Literal('kg'),
              Type.Literal('ki'),
              Type.Literal('kj'),
              Type.Literal('kk'),
              Type.Literal('kl'),
              Type.Literal('km'),
              Type.Literal('kn'),
              Type.Literal('ko'),
              Type.Literal('kr'),
              Type.Literal('ks'),
              Type.Literal('ku'),
              Type.Literal('kv'),
              Type.Literal('kw'),
              Type.Literal('ky'),
              Type.Literal('la'),
              Type.Literal('lb'),
              Type.Literal('lg'),
              Type.Literal('li'),
              Type.Literal('ln'),
              Type.Literal('lo'),
              Type.Literal('lt'),
              Type.Literal('lu'),
              Type.Literal('lv'),
              Type.Literal('mg'),
              Type.Literal('mh'),
              Type.Literal('mi'),
              Type.Literal('mk'),
              Type.Literal('ml'),
              Type.Literal('mn'),
              Type.Literal('mr'),
              Type.Literal('ms'),
              Type.Literal('mt'),
              Type.Literal('my'),
              Type.Literal('na'),
              Type.Literal('nb'),
              Type.Literal('nd'),
              Type.Literal('ne'),
              Type.Literal('ng'),
              Type.Literal('nl'),
              Type.Literal('nn'),
              Type.Literal('no'),
              Type.Literal('nr'),
              Type.Literal('nv'),
              Type.Literal('ny'),
              Type.Literal('oc'),
              Type.Literal('oj'),
              Type.Literal('om'),
              Type.Literal('or'),
              Type.Literal('os'),
              Type.Literal('pa'),
              Type.Literal('pi'),
              Type.Literal('pl'),
              Type.Literal('ps'),
              Type.Literal('pt'),
              Type.Literal('qu'),
              Type.Literal('rm'),
              Type.Literal('rn'),
              Type.Literal('ro'),
              Type.Literal('ru'),
              Type.Literal('rw'),
              Type.Literal('sa'),
              Type.Literal('sc'),
              Type.Literal('sd'),
              Type.Literal('se'),
              Type.Literal('sg'),
              Type.Literal('si'),
              Type.Literal('sk'),
              Type.Literal('sl'),
              Type.Literal('sm'),
              Type.Literal('sn'),
              Type.Literal('so'),
              Type.Literal('sq'),
              Type.Literal('sr'),
              Type.Literal('ss'),
              Type.Literal('st'),
              Type.Literal('su'),
              Type.Literal('sv'),
              Type.Literal('sw'),
              Type.Literal('ta'),
              Type.Literal('te'),
              Type.Literal('tg'),
              Type.Literal('th'),
              Type.Literal('ti'),
              Type.Literal('tk'),
              Type.Literal('tl'),
              Type.Literal('tn'),
              Type.Literal('to'),
              Type.Literal('tr'),
              Type.Literal('ts'),
              Type.Literal('tt'),
              Type.Literal('tw'),
              Type.Literal('ty'),
              Type.Literal('ug'),
              Type.Literal('uk'),
              Type.Literal('ur'),
              Type.Literal('uz'),
              Type.Literal('ve'),
              Type.Literal('vi'),
              Type.Literal('vo'),
              Type.Literal('wa'),
              Type.Literal('wo'),
              Type.Literal('xh'),
              Type.Literal('yi'),
              Type.Literal('yo'),
              Type.Literal('za'),
              Type.Literal('zh'),
              Type.Literal('zu'),
            ]),
            Type.String(),
          ]),
        ),
        library: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aadya-neural'),
              Type.Literal('acestep'),
              Type.Literal('adapter-transformers'),
              Type.Literal('akeratos'),
              Type.Literal('alkove'),
              Type.Literal('allennlp'),
              Type.Literal('aneforge'),
              Type.Literal('anemoi'),
              Type.Literal('antinet'),
              Type.Literal('araclip'),
              Type.Literal('asimov'),
              Type.Literal('aviation-ner'),
              Type.Literal('asteroid'),
              Type.Literal('audiocraft'),
              Type.Literal('audioseal'),
              Type.Literal('bagel-mot'),
              Type.Literal('basalt'),
              Type.Literal('basedecision'),
              Type.Literal('bboxmaskpose'),
              Type.Literal('ben2'),
              Type.Literal('bertopic'),
              Type.Literal('big_vision'),
              Type.Literal('bionemo'),
              Type.Literal('birder'),
              Type.Literal('birefnet'),
              Type.Literal('bm25s'),
              Type.Literal('boltzgen'),
              Type.Literal('cancertathomev2'),
              Type.Literal('cartesia_pytorch'),
              Type.Literal('cartesia_mlx'),
              Type.Literal('causilo'),
              Type.Literal('ccpfn'),
              Type.Literal('champ'),
              Type.Literal('chatterbox'),
              Type.Literal('chaossim'),
              Type.Literal('chat_tts'),
              Type.Literal('chessqueries'),
              Type.Literal('chexmix'),
              Type.Literal('chronos-forecasting'),
              Type.Literal('circuit-tracer'),
              Type.Literal('clara'),
              Type.Literal('clipscope'),
              Type.Literal('cloud-agents'),
              Type.Literal('collectorvision'),
              Type.Literal('colipri'),
              Type.Literal('cooperscene'),
              Type.Literal('cosyvoice'),
              Type.Literal('cotracker'),
              Type.Literal('colpali'),
              Type.Literal('comet'),
              Type.Literal('cortiq'),
              Type.Literal('cosmos'),
              Type.Literal('cxr-foundation'),
              Type.Literal('deepforest'),
              Type.Literal('depth-anything-v2'),
              Type.Literal('depth-pro'),
              Type.Literal('derm-foundation'),
              Type.Literal('describe-anything'),
              Type.Literal('dewml'),
              Type.Literal('dia-tts'),
              Type.Literal('dia2'),
              Type.Literal('diff-interpretation-tuning'),
              Type.Literal('diffree'),
              Type.Literal('diffusers'),
              Type.Literal('diffusionkit'),
              Type.Literal('docking-at-home'),
              Type.Literal('doctr'),
              Type.Literal('drinkme'),
              Type.Literal('duo-world-model'),
              Type.Literal('edsnlp'),
              Type.Literal('egohand'),
              Type.Literal('elm'),
              Type.Literal('encoderfile'),
              Type.Literal('ensomi'),
              Type.Literal('espnet'),
              Type.Literal('eupe'),
              Type.Literal('fahr-face'),
              Type.Literal('fairseq'),
              Type.Literal('fastai'),
              Type.Literal('fastprint'),
              Type.Literal('fasttext'),
              Type.Literal('fixer'),
              Type.Literal('flair'),
              Type.Literal('flexray'),
              Type.Literal('flextab'),
              Type.Literal('fme'),
              Type.Literal('fse'),
              Type.Literal('gaussianformer'),
              Type.Literal('gemma.cpp'),
              Type.Literal('geometry-crafter'),
              Type.Literal('gliformer'),
              Type.Literal('gliner'),
              Type.Literal('gliner2'),
              Type.Literal('glm-tts'),
              Type.Literal('glyd'),
              Type.Literal('glyph-byt5'),
              Type.Literal('granite-library'),
              Type.Literal('grok'),
              Type.Literal('habibi-tts'),
              Type.Literal('hallo'),
              Type.Literal('minimax-h3'),
              Type.Literal('mect'),
              Type.Literal('hermes'),
              Type.Literal('holomotion'),
              Type.Literal('hezar'),
              Type.Literal('hrx-loom'),
              Type.Literal('htrflow'),
              Type.Literal('hunyuan-dit'),
              Type.Literal('hunyuan3d-2'),
              Type.Literal('hunyuanworld-voyager'),
              Type.Literal('hy-worldplay'),
              Type.Literal('hy-world-2'),
              Type.Literal('image-matching-models'),
              Type.Literal('imstoucan'),
              Type.Literal('index-tts'),
              Type.Literal('infinitetalk'),
              Type.Literal('infinite-you'),
              Type.Literal('intellifold'),
              Type.Literal('inworld-sava'),
              Type.Literal('inworld-voice-isolation'),
              Type.Literal('ising-decoding'),
              Type.Literal('jev-style'),
              Type.Literal('keras'),
              Type.Literal('tf-keras'),
              Type.Literal('keras-hub'),
              Type.Literal('zeromodels'),
              Type.Literal('kernels'),
              Type.Literal('kimi-audio'),
              Type.Literal('kittentts'),
              Type.Literal('konfai'),
              Type.Literal('kronos'),
              Type.Literal('k2'),
              Type.Literal('lyra-2.0'),
              Type.Literal('lagernvs'),
              Type.Literal('laya'),
              Type.Literal('ltx'),
              Type.Literal('lightning-ir'),
              Type.Literal('liteparse'),
              Type.Literal('litert'),
              Type.Literal('litert-lm'),
              Type.Literal('lerobot'),
              Type.Literal('libreyolo'),
              Type.Literal('lightglue'),
              Type.Literal('limx-dynamics'),
              Type.Literal('lingbot-map'),
              Type.Literal('liveportrait'),
              Type.Literal('longcat-video-avatar-1.5'),
              Type.Literal('linnet-tts'),
              Type.Literal('llama-cpp-python'),
              Type.Literal('mini-omni2'),
              Type.Literal('mindspore'),
              Type.Literal('magi-1'),
              Type.Literal('magenta-realtime'),
              Type.Literal('magenta-realtime-2'),
              Type.Literal('mamba-ssm'),
              Type.Literal('manas-1'),
              Type.Literal('mars5-tts'),
              Type.Literal('matanyone'),
              Type.Literal('mediapipe'),
              Type.Literal('memra'),
              Type.Literal('mesh-anything'),
              Type.Literal('merlin'),
              Type.Literal('medvae'),
              Type.Literal('mflux'),
              Type.Literal('microduck'),
              Type.Literal('minicpm-ocr'),
              Type.Literal('mitie'),
              Type.Literal('mjlab'),
              Type.Literal('ml-agents'),
              Type.Literal('ml-sharp'),
              Type.Literal('mlx'),
              Type.Literal('mlx-image'),
              Type.Literal('mlc-llm'),
              Type.Literal('mlpf'),
              Type.Literal('model2vec'),
              Type.Literal('mobilint'),
              Type.Literal('montreal-forced-aligner'),
              Type.Literal('moshi'),
              Type.Literal('mtvcraft'),
              Type.Literal('multimolecule'),
              Type.Literal('nemo'),
              Type.Literal('neurobrix'),
              Type.Literal('ninfer'),
              Type.Literal('nobg'),
              Type.Literal('nv-medtech'),
              Type.Literal('onnxruntime-genai'),
              Type.Literal('open-oasis'),
              Type.Literal('open_clip'),
              Type.Literal('openasr'),
              Type.Literal('opendde'),
              Type.Literal('opendecision'),
              Type.Literal('openpeerllm'),
              Type.Literal('open-sora'),
              Type.Literal('outetts'),
              Type.Literal('paddlenlp'),
              Type.Literal('PaddleOCR'),
              Type.Literal('peft'),
              Type.Literal('perception-encoder'),
              Type.Literal('phantom-wan'),
              Type.Literal('pika-h3-flex'),
              Type.Literal('piper'),
              Type.Literal('pixeldense'),
              Type.Literal('pocket-tts'),
              Type.Literal('pqgan'),
              Type.Literal('protomotions'),
              Type.Literal('pruna-ai'),
              Type.Literal('pxia'),
              Type.Literal('pyannote-audio'),
              Type.Literal('py-feat'),
              Type.Literal('pythae'),
              Type.Literal('quantumpeer'),
              Type.Literal('qwen3_tts'),
              Type.Literal('recurrentgemma'),
              Type.Literal('redefiner'),
              Type.Literal('relik'),
              Type.Literal('refiners'),
              Type.Literal('renderformer'),
              Type.Literal('reverb'),
              Type.Literal('reverb-tts'),
              Type.Literal('rkllm'),
              Type.Literal('robo-orchard-lab'),
              Type.Literal('routee-powertrain'),
              Type.Literal('rt-detr-hand-detector-v1'),
              Type.Literal('rwkv'),
              Type.Literal('s1s2'),
              Type.Literal('saelens'),
              Type.Literal('sage-music'),
              Type.Literal('scail-2'),
              Type.Literal('sam2'),
              Type.Literal('sam-3d-body'),
              Type.Literal('sam-3d-objects'),
              Type.Literal('same'),
              Type.Literal('sample-factory'),
              Type.Literal('sap-case'),
              Type.Literal('sap-rpt-1-oss'),
              Type.Literal('sapiens'),
              Type.Literal('sapiens2'),
              Type.Literal('seedvr'),
              Type.Literal('self-forcing'),
              Type.Literal('sentence-transformers'),
              Type.Literal('setfit'),
              Type.Literal('shadow'),
              Type.Literal('sklearn'),
              Type.Literal('spacy'),
              Type.Literal('span-marker'),
              Type.Literal('speechbrain'),
              Type.Literal('ssr-speech'),
              Type.Literal('stable-audio-3'),
              Type.Literal('stable-audio-tools'),
              Type.Literal('monkeyocr'),
              Type.Literal('diffusion-single-file'),
              Type.Literal('seed-story'),
              Type.Literal('skala'),
              Type.Literal('soloaudio'),
              Type.Literal('songbloom'),
              Type.Literal('stable-baselines3'),
              Type.Literal('stanza'),
              Type.Literal('strands-decider'),
              Type.Literal('supertonic'),
              Type.Literal('svdtrunc'),
              Type.Literal('swarmformer'),
              Type.Literal('synthefy-migas'),
              Type.Literal('f5-tts'),
              Type.Literal('genmo'),
              Type.Literal('tencent-song-generation'),
              Type.Literal('tensorflowtts'),
              Type.Literal('tensorrt'),
              Type.Literal('tabpfn'),
              Type.Literal('terratorch'),
              Type.Literal('tic-clip'),
              Type.Literal('timesfm'),
              Type.Literal('timee-ts'),
              Type.Literal('timm'),
              Type.Literal('tirex'),
              Type.Literal('tirex-2'),
              Type.Literal('torchgeo'),
              Type.Literal('torch-pointcloud'),
              Type.Literal('transformers'),
              Type.Literal('transformers.js'),
              Type.Literal('trellis'),
              Type.Literal('trellis2'),
              Type.Literal('tunejury'),
              Type.Literal('ultralytics'),
              Type.Literal('unitree-rl'),
              Type.Literal('univa'),
              Type.Literal('uni-3dar'),
              Type.Literal('unity-sentis'),
              Type.Literal('sana'),
              Type.Literal('videoprism'),
              Type.Literal('verto-asr'),
              Type.Literal('vfi-mamba'),
              Type.Literal('vismatch'),
              Type.Literal('lvface'),
              Type.Literal('voicecraft'),
              Type.Literal('voxcpm'),
              Type.Literal('vui'),
              Type.Literal('vqweb'),
              Type.Literal('vibevoice'),
              Type.Literal('videox_fun'),
              Type.Literal('wan2.2'),
              Type.Literal('wavegen'),
              Type.Literal('wham'),
              Type.Literal('whisperkit'),
              Type.Literal('wilddet3d'),
              Type.Literal('yhatmodels'),
              Type.Literal('yolov10'),
              Type.Literal('yolov26'),
              Type.Literal('zao-lib'),
              Type.Literal('zipsplat'),
              Type.Literal('zonos'),
              Type.Literal('3dtopia-xl'),
            ]),
            Type.String(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('model'),
                Type.Literal('dataset'),
                Type.Literal('space'),
                Type.Literal('org'),
                Type.Literal('user'),
                Type.Literal('paper'),
                Type.Literal('collection'),
                Type.Literal('bucket'),
                Type.Literal('container'),
                Type.Literal('kernel'),
                Type.Literal('blog'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        orgsFilter: Type.Optional(
          Type.Union([
            Type.Array(Type.Union([Type.Literal('own'), Type.Literal('unwatched')])),
            Type.Array(Type.String()),
          ]),
        ),
        reposFilter: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('skip_disabled'),
                Type.Literal('skip_gated'),
                Type.Literal('own'),
                Type.Literal('own_orgs'),
                Type.Literal('granted_access'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        pipelines: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('text-classification'),
                  Type.Literal('token-classification'),
                  Type.Literal('table-question-answering'),
                  Type.Literal('question-answering'),
                  Type.Literal('zero-shot-classification'),
                  Type.Literal('translation'),
                  Type.Literal('summarization'),
                  Type.Literal('feature-extraction'),
                  Type.Literal('text-generation'),
                  Type.Literal('fill-mask'),
                  Type.Literal('sentence-similarity'),
                  Type.Literal('text-to-speech'),
                  Type.Literal('text-to-audio'),
                  Type.Literal('automatic-speech-recognition'),
                  Type.Literal('audio-to-audio'),
                  Type.Literal('audio-classification'),
                  Type.Literal('audio-text-to-text'),
                  Type.Literal('voice-activity-detection'),
                  Type.Literal('depth-estimation'),
                  Type.Literal('image-classification'),
                  Type.Literal('object-detection'),
                  Type.Literal('image-segmentation'),
                  Type.Literal('text-to-image'),
                  Type.Literal('image-to-text'),
                  Type.Literal('image-to-image'),
                  Type.Literal('image-to-video'),
                  Type.Literal('unconditional-image-generation'),
                  Type.Literal('video-classification'),
                  Type.Literal('reinforcement-learning'),
                  Type.Literal('robotics'),
                  Type.Literal('tabular-classification'),
                  Type.Literal('tabular-regression'),
                  Type.Literal('tabular-to-text'),
                  Type.Literal('table-to-text'),
                  Type.Literal('multiple-choice'),
                  Type.Literal('text-ranking'),
                  Type.Literal('text-retrieval'),
                  Type.Literal('time-series-forecasting'),
                  Type.Literal('text-to-video'),
                  Type.Literal('image-text-to-text'),
                  Type.Literal('image-text-to-image'),
                  Type.Literal('image-text-to-video'),
                  Type.Literal('visual-question-answering'),
                  Type.Literal('document-question-answering'),
                  Type.Literal('zero-shot-image-classification'),
                  Type.Literal('graph-ml'),
                  Type.Literal('mask-generation'),
                  Type.Literal('zero-shot-object-detection'),
                  Type.Literal('text-to-3d'),
                  Type.Literal('image-to-3d'),
                  Type.Literal('image-feature-extraction'),
                  Type.Literal('video-text-to-text'),
                  Type.Literal('keypoint-detection'),
                  Type.Literal('visual-document-retrieval'),
                  Type.Literal('any-to-any'),
                  Type.Literal('video-to-video'),
                  Type.Literal('other'),
                ]),
              ),
              Type.Union([Type.String(), Type.Array(Type.String())]),
            ],
            { description: 'Comma-separated or array of pipeline types' },
          ),
        ),
        exclude: Type.Optional(
          Type.Array(
            Type.String({
              pattern:
                '^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\\/.*',
            }),
            {
              description:
                'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
              default: [],
            },
          ),
        ),
        namespace: Type.Optional(Type.String({ description: 'Namespace to filter by' })),
        includeInvitees: Type.Optional(Type.String()),
        repoName: Type.Optional(Type.String()),
        repoType: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ]),
            Type.String(),
          ]),
        ),
        discussionId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        discussionCollectionName: Type.Optional(Type.String()),
        spacesTags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quicksearch',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: '' })),
        limit: Type.Optional(
          Type.Union([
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
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        lang: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aa'),
              Type.Literal('ab'),
              Type.Literal('ae'),
              Type.Literal('af'),
              Type.Literal('ak'),
              Type.Literal('am'),
              Type.Literal('an'),
              Type.Literal('ar'),
              Type.Literal('as'),
              Type.Literal('av'),
              Type.Literal('ay'),
              Type.Literal('az'),
              Type.Literal('ba'),
              Type.Literal('be'),
              Type.Literal('bg'),
              Type.Literal('bh'),
              Type.Literal('bi'),
              Type.Literal('bm'),
              Type.Literal('bn'),
              Type.Literal('bo'),
              Type.Literal('br'),
              Type.Literal('bs'),
              Type.Literal('ca'),
              Type.Literal('ce'),
              Type.Literal('ch'),
              Type.Literal('co'),
              Type.Literal('cr'),
              Type.Literal('cs'),
              Type.Literal('cu'),
              Type.Literal('cv'),
              Type.Literal('cy'),
              Type.Literal('da'),
              Type.Literal('de'),
              Type.Literal('dv'),
              Type.Literal('dz'),
              Type.Literal('ee'),
              Type.Literal('el'),
              Type.Literal('en'),
              Type.Literal('eo'),
              Type.Literal('es'),
              Type.Literal('et'),
              Type.Literal('eu'),
              Type.Literal('fa'),
              Type.Literal('ff'),
              Type.Literal('fi'),
              Type.Literal('fj'),
              Type.Literal('fo'),
              Type.Literal('fr'),
              Type.Literal('fy'),
              Type.Literal('ga'),
              Type.Literal('gd'),
              Type.Literal('gl'),
              Type.Literal('gn'),
              Type.Literal('gu'),
              Type.Literal('gv'),
              Type.Literal('ha'),
              Type.Literal('he'),
              Type.Literal('hi'),
              Type.Literal('ho'),
              Type.Literal('hr'),
              Type.Literal('ht'),
              Type.Literal('hu'),
              Type.Literal('hy'),
              Type.Literal('hz'),
              Type.Literal('ia'),
              Type.Literal('id'),
              Type.Literal('ie'),
              Type.Literal('ig'),
              Type.Literal('ii'),
              Type.Literal('ik'),
              Type.Literal('io'),
              Type.Literal('is'),
              Type.Literal('it'),
              Type.Literal('iu'),
              Type.Literal('ja'),
              Type.Literal('jv'),
              Type.Literal('ka'),
              Type.Literal('kg'),
              Type.Literal('ki'),
              Type.Literal('kj'),
              Type.Literal('kk'),
              Type.Literal('kl'),
              Type.Literal('km'),
              Type.Literal('kn'),
              Type.Literal('ko'),
              Type.Literal('kr'),
              Type.Literal('ks'),
              Type.Literal('ku'),
              Type.Literal('kv'),
              Type.Literal('kw'),
              Type.Literal('ky'),
              Type.Literal('la'),
              Type.Literal('lb'),
              Type.Literal('lg'),
              Type.Literal('li'),
              Type.Literal('ln'),
              Type.Literal('lo'),
              Type.Literal('lt'),
              Type.Literal('lu'),
              Type.Literal('lv'),
              Type.Literal('mg'),
              Type.Literal('mh'),
              Type.Literal('mi'),
              Type.Literal('mk'),
              Type.Literal('ml'),
              Type.Literal('mn'),
              Type.Literal('mr'),
              Type.Literal('ms'),
              Type.Literal('mt'),
              Type.Literal('my'),
              Type.Literal('na'),
              Type.Literal('nb'),
              Type.Literal('nd'),
              Type.Literal('ne'),
              Type.Literal('ng'),
              Type.Literal('nl'),
              Type.Literal('nn'),
              Type.Literal('no'),
              Type.Literal('nr'),
              Type.Literal('nv'),
              Type.Literal('ny'),
              Type.Literal('oc'),
              Type.Literal('oj'),
              Type.Literal('om'),
              Type.Literal('or'),
              Type.Literal('os'),
              Type.Literal('pa'),
              Type.Literal('pi'),
              Type.Literal('pl'),
              Type.Literal('ps'),
              Type.Literal('pt'),
              Type.Literal('qu'),
              Type.Literal('rm'),
              Type.Literal('rn'),
              Type.Literal('ro'),
              Type.Literal('ru'),
              Type.Literal('rw'),
              Type.Literal('sa'),
              Type.Literal('sc'),
              Type.Literal('sd'),
              Type.Literal('se'),
              Type.Literal('sg'),
              Type.Literal('si'),
              Type.Literal('sk'),
              Type.Literal('sl'),
              Type.Literal('sm'),
              Type.Literal('sn'),
              Type.Literal('so'),
              Type.Literal('sq'),
              Type.Literal('sr'),
              Type.Literal('ss'),
              Type.Literal('st'),
              Type.Literal('su'),
              Type.Literal('sv'),
              Type.Literal('sw'),
              Type.Literal('ta'),
              Type.Literal('te'),
              Type.Literal('tg'),
              Type.Literal('th'),
              Type.Literal('ti'),
              Type.Literal('tk'),
              Type.Literal('tl'),
              Type.Literal('tn'),
              Type.Literal('to'),
              Type.Literal('tr'),
              Type.Literal('ts'),
              Type.Literal('tt'),
              Type.Literal('tw'),
              Type.Literal('ty'),
              Type.Literal('ug'),
              Type.Literal('uk'),
              Type.Literal('ur'),
              Type.Literal('uz'),
              Type.Literal('ve'),
              Type.Literal('vi'),
              Type.Literal('vo'),
              Type.Literal('wa'),
              Type.Literal('wo'),
              Type.Literal('xh'),
              Type.Literal('yi'),
              Type.Literal('yo'),
              Type.Literal('za'),
              Type.Literal('zh'),
              Type.Literal('zu'),
            ]),
            Type.String(),
          ]),
        ),
        library: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aadya-neural'),
              Type.Literal('acestep'),
              Type.Literal('adapter-transformers'),
              Type.Literal('akeratos'),
              Type.Literal('alkove'),
              Type.Literal('allennlp'),
              Type.Literal('aneforge'),
              Type.Literal('anemoi'),
              Type.Literal('antinet'),
              Type.Literal('araclip'),
              Type.Literal('asimov'),
              Type.Literal('aviation-ner'),
              Type.Literal('asteroid'),
              Type.Literal('audiocraft'),
              Type.Literal('audioseal'),
              Type.Literal('bagel-mot'),
              Type.Literal('basalt'),
              Type.Literal('basedecision'),
              Type.Literal('bboxmaskpose'),
              Type.Literal('ben2'),
              Type.Literal('bertopic'),
              Type.Literal('big_vision'),
              Type.Literal('bionemo'),
              Type.Literal('birder'),
              Type.Literal('birefnet'),
              Type.Literal('bm25s'),
              Type.Literal('boltzgen'),
              Type.Literal('cancertathomev2'),
              Type.Literal('cartesia_pytorch'),
              Type.Literal('cartesia_mlx'),
              Type.Literal('causilo'),
              Type.Literal('ccpfn'),
              Type.Literal('champ'),
              Type.Literal('chatterbox'),
              Type.Literal('chaossim'),
              Type.Literal('chat_tts'),
              Type.Literal('chessqueries'),
              Type.Literal('chexmix'),
              Type.Literal('chronos-forecasting'),
              Type.Literal('circuit-tracer'),
              Type.Literal('clara'),
              Type.Literal('clipscope'),
              Type.Literal('cloud-agents'),
              Type.Literal('collectorvision'),
              Type.Literal('colipri'),
              Type.Literal('cooperscene'),
              Type.Literal('cosyvoice'),
              Type.Literal('cotracker'),
              Type.Literal('colpali'),
              Type.Literal('comet'),
              Type.Literal('cortiq'),
              Type.Literal('cosmos'),
              Type.Literal('cxr-foundation'),
              Type.Literal('deepforest'),
              Type.Literal('depth-anything-v2'),
              Type.Literal('depth-pro'),
              Type.Literal('derm-foundation'),
              Type.Literal('describe-anything'),
              Type.Literal('dewml'),
              Type.Literal('dia-tts'),
              Type.Literal('dia2'),
              Type.Literal('diff-interpretation-tuning'),
              Type.Literal('diffree'),
              Type.Literal('diffusers'),
              Type.Literal('diffusionkit'),
              Type.Literal('docking-at-home'),
              Type.Literal('doctr'),
              Type.Literal('drinkme'),
              Type.Literal('duo-world-model'),
              Type.Literal('edsnlp'),
              Type.Literal('egohand'),
              Type.Literal('elm'),
              Type.Literal('encoderfile'),
              Type.Literal('ensomi'),
              Type.Literal('espnet'),
              Type.Literal('eupe'),
              Type.Literal('fahr-face'),
              Type.Literal('fairseq'),
              Type.Literal('fastai'),
              Type.Literal('fastprint'),
              Type.Literal('fasttext'),
              Type.Literal('fixer'),
              Type.Literal('flair'),
              Type.Literal('flexray'),
              Type.Literal('flextab'),
              Type.Literal('fme'),
              Type.Literal('fse'),
              Type.Literal('gaussianformer'),
              Type.Literal('gemma.cpp'),
              Type.Literal('geometry-crafter'),
              Type.Literal('gliformer'),
              Type.Literal('gliner'),
              Type.Literal('gliner2'),
              Type.Literal('glm-tts'),
              Type.Literal('glyd'),
              Type.Literal('glyph-byt5'),
              Type.Literal('granite-library'),
              Type.Literal('grok'),
              Type.Literal('habibi-tts'),
              Type.Literal('hallo'),
              Type.Literal('minimax-h3'),
              Type.Literal('mect'),
              Type.Literal('hermes'),
              Type.Literal('holomotion'),
              Type.Literal('hezar'),
              Type.Literal('hrx-loom'),
              Type.Literal('htrflow'),
              Type.Literal('hunyuan-dit'),
              Type.Literal('hunyuan3d-2'),
              Type.Literal('hunyuanworld-voyager'),
              Type.Literal('hy-worldplay'),
              Type.Literal('hy-world-2'),
              Type.Literal('image-matching-models'),
              Type.Literal('imstoucan'),
              Type.Literal('index-tts'),
              Type.Literal('infinitetalk'),
              Type.Literal('infinite-you'),
              Type.Literal('intellifold'),
              Type.Literal('inworld-sava'),
              Type.Literal('inworld-voice-isolation'),
              Type.Literal('ising-decoding'),
              Type.Literal('jev-style'),
              Type.Literal('keras'),
              Type.Literal('tf-keras'),
              Type.Literal('keras-hub'),
              Type.Literal('zeromodels'),
              Type.Literal('kernels'),
              Type.Literal('kimi-audio'),
              Type.Literal('kittentts'),
              Type.Literal('konfai'),
              Type.Literal('kronos'),
              Type.Literal('k2'),
              Type.Literal('lyra-2.0'),
              Type.Literal('lagernvs'),
              Type.Literal('laya'),
              Type.Literal('ltx'),
              Type.Literal('lightning-ir'),
              Type.Literal('liteparse'),
              Type.Literal('litert'),
              Type.Literal('litert-lm'),
              Type.Literal('lerobot'),
              Type.Literal('libreyolo'),
              Type.Literal('lightglue'),
              Type.Literal('limx-dynamics'),
              Type.Literal('lingbot-map'),
              Type.Literal('liveportrait'),
              Type.Literal('longcat-video-avatar-1.5'),
              Type.Literal('linnet-tts'),
              Type.Literal('llama-cpp-python'),
              Type.Literal('mini-omni2'),
              Type.Literal('mindspore'),
              Type.Literal('magi-1'),
              Type.Literal('magenta-realtime'),
              Type.Literal('magenta-realtime-2'),
              Type.Literal('mamba-ssm'),
              Type.Literal('manas-1'),
              Type.Literal('mars5-tts'),
              Type.Literal('matanyone'),
              Type.Literal('mediapipe'),
              Type.Literal('memra'),
              Type.Literal('mesh-anything'),
              Type.Literal('merlin'),
              Type.Literal('medvae'),
              Type.Literal('mflux'),
              Type.Literal('microduck'),
              Type.Literal('minicpm-ocr'),
              Type.Literal('mitie'),
              Type.Literal('mjlab'),
              Type.Literal('ml-agents'),
              Type.Literal('ml-sharp'),
              Type.Literal('mlx'),
              Type.Literal('mlx-image'),
              Type.Literal('mlc-llm'),
              Type.Literal('mlpf'),
              Type.Literal('model2vec'),
              Type.Literal('mobilint'),
              Type.Literal('montreal-forced-aligner'),
              Type.Literal('moshi'),
              Type.Literal('mtvcraft'),
              Type.Literal('multimolecule'),
              Type.Literal('nemo'),
              Type.Literal('neurobrix'),
              Type.Literal('ninfer'),
              Type.Literal('nobg'),
              Type.Literal('nv-medtech'),
              Type.Literal('onnxruntime-genai'),
              Type.Literal('open-oasis'),
              Type.Literal('open_clip'),
              Type.Literal('openasr'),
              Type.Literal('opendde'),
              Type.Literal('opendecision'),
              Type.Literal('openpeerllm'),
              Type.Literal('open-sora'),
              Type.Literal('outetts'),
              Type.Literal('paddlenlp'),
              Type.Literal('PaddleOCR'),
              Type.Literal('peft'),
              Type.Literal('perception-encoder'),
              Type.Literal('phantom-wan'),
              Type.Literal('pika-h3-flex'),
              Type.Literal('piper'),
              Type.Literal('pixeldense'),
              Type.Literal('pocket-tts'),
              Type.Literal('pqgan'),
              Type.Literal('protomotions'),
              Type.Literal('pruna-ai'),
              Type.Literal('pxia'),
              Type.Literal('pyannote-audio'),
              Type.Literal('py-feat'),
              Type.Literal('pythae'),
              Type.Literal('quantumpeer'),
              Type.Literal('qwen3_tts'),
              Type.Literal('recurrentgemma'),
              Type.Literal('redefiner'),
              Type.Literal('relik'),
              Type.Literal('refiners'),
              Type.Literal('renderformer'),
              Type.Literal('reverb'),
              Type.Literal('reverb-tts'),
              Type.Literal('rkllm'),
              Type.Literal('robo-orchard-lab'),
              Type.Literal('routee-powertrain'),
              Type.Literal('rt-detr-hand-detector-v1'),
              Type.Literal('rwkv'),
              Type.Literal('s1s2'),
              Type.Literal('saelens'),
              Type.Literal('sage-music'),
              Type.Literal('scail-2'),
              Type.Literal('sam2'),
              Type.Literal('sam-3d-body'),
              Type.Literal('sam-3d-objects'),
              Type.Literal('same'),
              Type.Literal('sample-factory'),
              Type.Literal('sap-case'),
              Type.Literal('sap-rpt-1-oss'),
              Type.Literal('sapiens'),
              Type.Literal('sapiens2'),
              Type.Literal('seedvr'),
              Type.Literal('self-forcing'),
              Type.Literal('sentence-transformers'),
              Type.Literal('setfit'),
              Type.Literal('shadow'),
              Type.Literal('sklearn'),
              Type.Literal('spacy'),
              Type.Literal('span-marker'),
              Type.Literal('speechbrain'),
              Type.Literal('ssr-speech'),
              Type.Literal('stable-audio-3'),
              Type.Literal('stable-audio-tools'),
              Type.Literal('monkeyocr'),
              Type.Literal('diffusion-single-file'),
              Type.Literal('seed-story'),
              Type.Literal('skala'),
              Type.Literal('soloaudio'),
              Type.Literal('songbloom'),
              Type.Literal('stable-baselines3'),
              Type.Literal('stanza'),
              Type.Literal('strands-decider'),
              Type.Literal('supertonic'),
              Type.Literal('svdtrunc'),
              Type.Literal('swarmformer'),
              Type.Literal('synthefy-migas'),
              Type.Literal('f5-tts'),
              Type.Literal('genmo'),
              Type.Literal('tencent-song-generation'),
              Type.Literal('tensorflowtts'),
              Type.Literal('tensorrt'),
              Type.Literal('tabpfn'),
              Type.Literal('terratorch'),
              Type.Literal('tic-clip'),
              Type.Literal('timesfm'),
              Type.Literal('timee-ts'),
              Type.Literal('timm'),
              Type.Literal('tirex'),
              Type.Literal('tirex-2'),
              Type.Literal('torchgeo'),
              Type.Literal('torch-pointcloud'),
              Type.Literal('transformers'),
              Type.Literal('transformers.js'),
              Type.Literal('trellis'),
              Type.Literal('trellis2'),
              Type.Literal('tunejury'),
              Type.Literal('ultralytics'),
              Type.Literal('unitree-rl'),
              Type.Literal('univa'),
              Type.Literal('uni-3dar'),
              Type.Literal('unity-sentis'),
              Type.Literal('sana'),
              Type.Literal('videoprism'),
              Type.Literal('verto-asr'),
              Type.Literal('vfi-mamba'),
              Type.Literal('vismatch'),
              Type.Literal('lvface'),
              Type.Literal('voicecraft'),
              Type.Literal('voxcpm'),
              Type.Literal('vui'),
              Type.Literal('vqweb'),
              Type.Literal('vibevoice'),
              Type.Literal('videox_fun'),
              Type.Literal('wan2.2'),
              Type.Literal('wavegen'),
              Type.Literal('wham'),
              Type.Literal('whisperkit'),
              Type.Literal('wilddet3d'),
              Type.Literal('yhatmodels'),
              Type.Literal('yolov10'),
              Type.Literal('yolov26'),
              Type.Literal('zao-lib'),
              Type.Literal('zipsplat'),
              Type.Literal('zonos'),
              Type.Literal('3dtopia-xl'),
            ]),
            Type.String(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('model'),
                Type.Literal('dataset'),
                Type.Literal('space'),
                Type.Literal('org'),
                Type.Literal('user'),
                Type.Literal('paper'),
                Type.Literal('collection'),
                Type.Literal('bucket'),
                Type.Literal('container'),
                Type.Literal('kernel'),
                Type.Literal('blog'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        orgsFilter: Type.Optional(
          Type.Union([
            Type.Array(Type.Union([Type.Literal('own'), Type.Literal('unwatched')])),
            Type.Array(Type.String()),
          ]),
        ),
        reposFilter: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('skip_disabled'),
                Type.Literal('skip_gated'),
                Type.Literal('own'),
                Type.Literal('own_orgs'),
                Type.Literal('granted_access'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        pipelines: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('text-classification'),
                  Type.Literal('token-classification'),
                  Type.Literal('table-question-answering'),
                  Type.Literal('question-answering'),
                  Type.Literal('zero-shot-classification'),
                  Type.Literal('translation'),
                  Type.Literal('summarization'),
                  Type.Literal('feature-extraction'),
                  Type.Literal('text-generation'),
                  Type.Literal('fill-mask'),
                  Type.Literal('sentence-similarity'),
                  Type.Literal('text-to-speech'),
                  Type.Literal('text-to-audio'),
                  Type.Literal('automatic-speech-recognition'),
                  Type.Literal('audio-to-audio'),
                  Type.Literal('audio-classification'),
                  Type.Literal('audio-text-to-text'),
                  Type.Literal('voice-activity-detection'),
                  Type.Literal('depth-estimation'),
                  Type.Literal('image-classification'),
                  Type.Literal('object-detection'),
                  Type.Literal('image-segmentation'),
                  Type.Literal('text-to-image'),
                  Type.Literal('image-to-text'),
                  Type.Literal('image-to-image'),
                  Type.Literal('image-to-video'),
                  Type.Literal('unconditional-image-generation'),
                  Type.Literal('video-classification'),
                  Type.Literal('reinforcement-learning'),
                  Type.Literal('robotics'),
                  Type.Literal('tabular-classification'),
                  Type.Literal('tabular-regression'),
                  Type.Literal('tabular-to-text'),
                  Type.Literal('table-to-text'),
                  Type.Literal('multiple-choice'),
                  Type.Literal('text-ranking'),
                  Type.Literal('text-retrieval'),
                  Type.Literal('time-series-forecasting'),
                  Type.Literal('text-to-video'),
                  Type.Literal('image-text-to-text'),
                  Type.Literal('image-text-to-image'),
                  Type.Literal('image-text-to-video'),
                  Type.Literal('visual-question-answering'),
                  Type.Literal('document-question-answering'),
                  Type.Literal('zero-shot-image-classification'),
                  Type.Literal('graph-ml'),
                  Type.Literal('mask-generation'),
                  Type.Literal('zero-shot-object-detection'),
                  Type.Literal('text-to-3d'),
                  Type.Literal('image-to-3d'),
                  Type.Literal('image-feature-extraction'),
                  Type.Literal('video-text-to-text'),
                  Type.Literal('keypoint-detection'),
                  Type.Literal('visual-document-retrieval'),
                  Type.Literal('any-to-any'),
                  Type.Literal('video-to-video'),
                  Type.Literal('other'),
                ]),
              ),
              Type.Union([Type.String(), Type.Array(Type.String())]),
            ],
            { description: 'Comma-separated or array of pipeline types' },
          ),
        ),
        exclude: Type.Optional(
          Type.Array(
            Type.String({
              pattern:
                '^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\\/.*',
            }),
            {
              description:
                'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
              default: [],
            },
          ),
        ),
        namespace: Type.Optional(Type.String({ description: 'Namespace to filter by' })),
        includeInvitees: Type.Optional(Type.String()),
        repoName: Type.Optional(Type.String()),
        repoType: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ]),
            Type.String(),
          ]),
        ),
        discussionId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        discussionCollectionName: Type.Optional(Type.String()),
        spacesTags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        q: Type.Optional(Type.String({ default: '' })),
        limit: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, maximum: 20 }),
            Type.Integer({ minimum: 1, maximum: 20 }),
          ]),
        ),
        lang: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aa'),
              Type.Literal('ab'),
              Type.Literal('ae'),
              Type.Literal('af'),
              Type.Literal('ak'),
              Type.Literal('am'),
              Type.Literal('an'),
              Type.Literal('ar'),
              Type.Literal('as'),
              Type.Literal('av'),
              Type.Literal('ay'),
              Type.Literal('az'),
              Type.Literal('ba'),
              Type.Literal('be'),
              Type.Literal('bg'),
              Type.Literal('bh'),
              Type.Literal('bi'),
              Type.Literal('bm'),
              Type.Literal('bn'),
              Type.Literal('bo'),
              Type.Literal('br'),
              Type.Literal('bs'),
              Type.Literal('ca'),
              Type.Literal('ce'),
              Type.Literal('ch'),
              Type.Literal('co'),
              Type.Literal('cr'),
              Type.Literal('cs'),
              Type.Literal('cu'),
              Type.Literal('cv'),
              Type.Literal('cy'),
              Type.Literal('da'),
              Type.Literal('de'),
              Type.Literal('dv'),
              Type.Literal('dz'),
              Type.Literal('ee'),
              Type.Literal('el'),
              Type.Literal('en'),
              Type.Literal('eo'),
              Type.Literal('es'),
              Type.Literal('et'),
              Type.Literal('eu'),
              Type.Literal('fa'),
              Type.Literal('ff'),
              Type.Literal('fi'),
              Type.Literal('fj'),
              Type.Literal('fo'),
              Type.Literal('fr'),
              Type.Literal('fy'),
              Type.Literal('ga'),
              Type.Literal('gd'),
              Type.Literal('gl'),
              Type.Literal('gn'),
              Type.Literal('gu'),
              Type.Literal('gv'),
              Type.Literal('ha'),
              Type.Literal('he'),
              Type.Literal('hi'),
              Type.Literal('ho'),
              Type.Literal('hr'),
              Type.Literal('ht'),
              Type.Literal('hu'),
              Type.Literal('hy'),
              Type.Literal('hz'),
              Type.Literal('ia'),
              Type.Literal('id'),
              Type.Literal('ie'),
              Type.Literal('ig'),
              Type.Literal('ii'),
              Type.Literal('ik'),
              Type.Literal('io'),
              Type.Literal('is'),
              Type.Literal('it'),
              Type.Literal('iu'),
              Type.Literal('ja'),
              Type.Literal('jv'),
              Type.Literal('ka'),
              Type.Literal('kg'),
              Type.Literal('ki'),
              Type.Literal('kj'),
              Type.Literal('kk'),
              Type.Literal('kl'),
              Type.Literal('km'),
              Type.Literal('kn'),
              Type.Literal('ko'),
              Type.Literal('kr'),
              Type.Literal('ks'),
              Type.Literal('ku'),
              Type.Literal('kv'),
              Type.Literal('kw'),
              Type.Literal('ky'),
              Type.Literal('la'),
              Type.Literal('lb'),
              Type.Literal('lg'),
              Type.Literal('li'),
              Type.Literal('ln'),
              Type.Literal('lo'),
              Type.Literal('lt'),
              Type.Literal('lu'),
              Type.Literal('lv'),
              Type.Literal('mg'),
              Type.Literal('mh'),
              Type.Literal('mi'),
              Type.Literal('mk'),
              Type.Literal('ml'),
              Type.Literal('mn'),
              Type.Literal('mr'),
              Type.Literal('ms'),
              Type.Literal('mt'),
              Type.Literal('my'),
              Type.Literal('na'),
              Type.Literal('nb'),
              Type.Literal('nd'),
              Type.Literal('ne'),
              Type.Literal('ng'),
              Type.Literal('nl'),
              Type.Literal('nn'),
              Type.Literal('no'),
              Type.Literal('nr'),
              Type.Literal('nv'),
              Type.Literal('ny'),
              Type.Literal('oc'),
              Type.Literal('oj'),
              Type.Literal('om'),
              Type.Literal('or'),
              Type.Literal('os'),
              Type.Literal('pa'),
              Type.Literal('pi'),
              Type.Literal('pl'),
              Type.Literal('ps'),
              Type.Literal('pt'),
              Type.Literal('qu'),
              Type.Literal('rm'),
              Type.Literal('rn'),
              Type.Literal('ro'),
              Type.Literal('ru'),
              Type.Literal('rw'),
              Type.Literal('sa'),
              Type.Literal('sc'),
              Type.Literal('sd'),
              Type.Literal('se'),
              Type.Literal('sg'),
              Type.Literal('si'),
              Type.Literal('sk'),
              Type.Literal('sl'),
              Type.Literal('sm'),
              Type.Literal('sn'),
              Type.Literal('so'),
              Type.Literal('sq'),
              Type.Literal('sr'),
              Type.Literal('ss'),
              Type.Literal('st'),
              Type.Literal('su'),
              Type.Literal('sv'),
              Type.Literal('sw'),
              Type.Literal('ta'),
              Type.Literal('te'),
              Type.Literal('tg'),
              Type.Literal('th'),
              Type.Literal('ti'),
              Type.Literal('tk'),
              Type.Literal('tl'),
              Type.Literal('tn'),
              Type.Literal('to'),
              Type.Literal('tr'),
              Type.Literal('ts'),
              Type.Literal('tt'),
              Type.Literal('tw'),
              Type.Literal('ty'),
              Type.Literal('ug'),
              Type.Literal('uk'),
              Type.Literal('ur'),
              Type.Literal('uz'),
              Type.Literal('ve'),
              Type.Literal('vi'),
              Type.Literal('vo'),
              Type.Literal('wa'),
              Type.Literal('wo'),
              Type.Literal('xh'),
              Type.Literal('yi'),
              Type.Literal('yo'),
              Type.Literal('za'),
              Type.Literal('zh'),
              Type.Literal('zu'),
            ]),
            Type.String(),
          ]),
        ),
        library: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('aadya-neural'),
              Type.Literal('acestep'),
              Type.Literal('adapter-transformers'),
              Type.Literal('akeratos'),
              Type.Literal('alkove'),
              Type.Literal('allennlp'),
              Type.Literal('aneforge'),
              Type.Literal('anemoi'),
              Type.Literal('antinet'),
              Type.Literal('araclip'),
              Type.Literal('asimov'),
              Type.Literal('aviation-ner'),
              Type.Literal('asteroid'),
              Type.Literal('audiocraft'),
              Type.Literal('audioseal'),
              Type.Literal('bagel-mot'),
              Type.Literal('basalt'),
              Type.Literal('basedecision'),
              Type.Literal('bboxmaskpose'),
              Type.Literal('ben2'),
              Type.Literal('bertopic'),
              Type.Literal('big_vision'),
              Type.Literal('bionemo'),
              Type.Literal('birder'),
              Type.Literal('birefnet'),
              Type.Literal('bm25s'),
              Type.Literal('boltzgen'),
              Type.Literal('cancertathomev2'),
              Type.Literal('cartesia_pytorch'),
              Type.Literal('cartesia_mlx'),
              Type.Literal('causilo'),
              Type.Literal('ccpfn'),
              Type.Literal('champ'),
              Type.Literal('chatterbox'),
              Type.Literal('chaossim'),
              Type.Literal('chat_tts'),
              Type.Literal('chessqueries'),
              Type.Literal('chexmix'),
              Type.Literal('chronos-forecasting'),
              Type.Literal('circuit-tracer'),
              Type.Literal('clara'),
              Type.Literal('clipscope'),
              Type.Literal('cloud-agents'),
              Type.Literal('collectorvision'),
              Type.Literal('colipri'),
              Type.Literal('cooperscene'),
              Type.Literal('cosyvoice'),
              Type.Literal('cotracker'),
              Type.Literal('colpali'),
              Type.Literal('comet'),
              Type.Literal('cortiq'),
              Type.Literal('cosmos'),
              Type.Literal('cxr-foundation'),
              Type.Literal('deepforest'),
              Type.Literal('depth-anything-v2'),
              Type.Literal('depth-pro'),
              Type.Literal('derm-foundation'),
              Type.Literal('describe-anything'),
              Type.Literal('dewml'),
              Type.Literal('dia-tts'),
              Type.Literal('dia2'),
              Type.Literal('diff-interpretation-tuning'),
              Type.Literal('diffree'),
              Type.Literal('diffusers'),
              Type.Literal('diffusionkit'),
              Type.Literal('docking-at-home'),
              Type.Literal('doctr'),
              Type.Literal('drinkme'),
              Type.Literal('duo-world-model'),
              Type.Literal('edsnlp'),
              Type.Literal('egohand'),
              Type.Literal('elm'),
              Type.Literal('encoderfile'),
              Type.Literal('ensomi'),
              Type.Literal('espnet'),
              Type.Literal('eupe'),
              Type.Literal('fahr-face'),
              Type.Literal('fairseq'),
              Type.Literal('fastai'),
              Type.Literal('fastprint'),
              Type.Literal('fasttext'),
              Type.Literal('fixer'),
              Type.Literal('flair'),
              Type.Literal('flexray'),
              Type.Literal('flextab'),
              Type.Literal('fme'),
              Type.Literal('fse'),
              Type.Literal('gaussianformer'),
              Type.Literal('gemma.cpp'),
              Type.Literal('geometry-crafter'),
              Type.Literal('gliformer'),
              Type.Literal('gliner'),
              Type.Literal('gliner2'),
              Type.Literal('glm-tts'),
              Type.Literal('glyd'),
              Type.Literal('glyph-byt5'),
              Type.Literal('granite-library'),
              Type.Literal('grok'),
              Type.Literal('habibi-tts'),
              Type.Literal('hallo'),
              Type.Literal('minimax-h3'),
              Type.Literal('mect'),
              Type.Literal('hermes'),
              Type.Literal('holomotion'),
              Type.Literal('hezar'),
              Type.Literal('hrx-loom'),
              Type.Literal('htrflow'),
              Type.Literal('hunyuan-dit'),
              Type.Literal('hunyuan3d-2'),
              Type.Literal('hunyuanworld-voyager'),
              Type.Literal('hy-worldplay'),
              Type.Literal('hy-world-2'),
              Type.Literal('image-matching-models'),
              Type.Literal('imstoucan'),
              Type.Literal('index-tts'),
              Type.Literal('infinitetalk'),
              Type.Literal('infinite-you'),
              Type.Literal('intellifold'),
              Type.Literal('inworld-sava'),
              Type.Literal('inworld-voice-isolation'),
              Type.Literal('ising-decoding'),
              Type.Literal('jev-style'),
              Type.Literal('keras'),
              Type.Literal('tf-keras'),
              Type.Literal('keras-hub'),
              Type.Literal('zeromodels'),
              Type.Literal('kernels'),
              Type.Literal('kimi-audio'),
              Type.Literal('kittentts'),
              Type.Literal('konfai'),
              Type.Literal('kronos'),
              Type.Literal('k2'),
              Type.Literal('lyra-2.0'),
              Type.Literal('lagernvs'),
              Type.Literal('laya'),
              Type.Literal('ltx'),
              Type.Literal('lightning-ir'),
              Type.Literal('liteparse'),
              Type.Literal('litert'),
              Type.Literal('litert-lm'),
              Type.Literal('lerobot'),
              Type.Literal('libreyolo'),
              Type.Literal('lightglue'),
              Type.Literal('limx-dynamics'),
              Type.Literal('lingbot-map'),
              Type.Literal('liveportrait'),
              Type.Literal('longcat-video-avatar-1.5'),
              Type.Literal('linnet-tts'),
              Type.Literal('llama-cpp-python'),
              Type.Literal('mini-omni2'),
              Type.Literal('mindspore'),
              Type.Literal('magi-1'),
              Type.Literal('magenta-realtime'),
              Type.Literal('magenta-realtime-2'),
              Type.Literal('mamba-ssm'),
              Type.Literal('manas-1'),
              Type.Literal('mars5-tts'),
              Type.Literal('matanyone'),
              Type.Literal('mediapipe'),
              Type.Literal('memra'),
              Type.Literal('mesh-anything'),
              Type.Literal('merlin'),
              Type.Literal('medvae'),
              Type.Literal('mflux'),
              Type.Literal('microduck'),
              Type.Literal('minicpm-ocr'),
              Type.Literal('mitie'),
              Type.Literal('mjlab'),
              Type.Literal('ml-agents'),
              Type.Literal('ml-sharp'),
              Type.Literal('mlx'),
              Type.Literal('mlx-image'),
              Type.Literal('mlc-llm'),
              Type.Literal('mlpf'),
              Type.Literal('model2vec'),
              Type.Literal('mobilint'),
              Type.Literal('montreal-forced-aligner'),
              Type.Literal('moshi'),
              Type.Literal('mtvcraft'),
              Type.Literal('multimolecule'),
              Type.Literal('nemo'),
              Type.Literal('neurobrix'),
              Type.Literal('ninfer'),
              Type.Literal('nobg'),
              Type.Literal('nv-medtech'),
              Type.Literal('onnxruntime-genai'),
              Type.Literal('open-oasis'),
              Type.Literal('open_clip'),
              Type.Literal('openasr'),
              Type.Literal('opendde'),
              Type.Literal('opendecision'),
              Type.Literal('openpeerllm'),
              Type.Literal('open-sora'),
              Type.Literal('outetts'),
              Type.Literal('paddlenlp'),
              Type.Literal('PaddleOCR'),
              Type.Literal('peft'),
              Type.Literal('perception-encoder'),
              Type.Literal('phantom-wan'),
              Type.Literal('pika-h3-flex'),
              Type.Literal('piper'),
              Type.Literal('pixeldense'),
              Type.Literal('pocket-tts'),
              Type.Literal('pqgan'),
              Type.Literal('protomotions'),
              Type.Literal('pruna-ai'),
              Type.Literal('pxia'),
              Type.Literal('pyannote-audio'),
              Type.Literal('py-feat'),
              Type.Literal('pythae'),
              Type.Literal('quantumpeer'),
              Type.Literal('qwen3_tts'),
              Type.Literal('recurrentgemma'),
              Type.Literal('redefiner'),
              Type.Literal('relik'),
              Type.Literal('refiners'),
              Type.Literal('renderformer'),
              Type.Literal('reverb'),
              Type.Literal('reverb-tts'),
              Type.Literal('rkllm'),
              Type.Literal('robo-orchard-lab'),
              Type.Literal('routee-powertrain'),
              Type.Literal('rt-detr-hand-detector-v1'),
              Type.Literal('rwkv'),
              Type.Literal('s1s2'),
              Type.Literal('saelens'),
              Type.Literal('sage-music'),
              Type.Literal('scail-2'),
              Type.Literal('sam2'),
              Type.Literal('sam-3d-body'),
              Type.Literal('sam-3d-objects'),
              Type.Literal('same'),
              Type.Literal('sample-factory'),
              Type.Literal('sap-case'),
              Type.Literal('sap-rpt-1-oss'),
              Type.Literal('sapiens'),
              Type.Literal('sapiens2'),
              Type.Literal('seedvr'),
              Type.Literal('self-forcing'),
              Type.Literal('sentence-transformers'),
              Type.Literal('setfit'),
              Type.Literal('shadow'),
              Type.Literal('sklearn'),
              Type.Literal('spacy'),
              Type.Literal('span-marker'),
              Type.Literal('speechbrain'),
              Type.Literal('ssr-speech'),
              Type.Literal('stable-audio-3'),
              Type.Literal('stable-audio-tools'),
              Type.Literal('monkeyocr'),
              Type.Literal('diffusion-single-file'),
              Type.Literal('seed-story'),
              Type.Literal('skala'),
              Type.Literal('soloaudio'),
              Type.Literal('songbloom'),
              Type.Literal('stable-baselines3'),
              Type.Literal('stanza'),
              Type.Literal('strands-decider'),
              Type.Literal('supertonic'),
              Type.Literal('svdtrunc'),
              Type.Literal('swarmformer'),
              Type.Literal('synthefy-migas'),
              Type.Literal('f5-tts'),
              Type.Literal('genmo'),
              Type.Literal('tencent-song-generation'),
              Type.Literal('tensorflowtts'),
              Type.Literal('tensorrt'),
              Type.Literal('tabpfn'),
              Type.Literal('terratorch'),
              Type.Literal('tic-clip'),
              Type.Literal('timesfm'),
              Type.Literal('timee-ts'),
              Type.Literal('timm'),
              Type.Literal('tirex'),
              Type.Literal('tirex-2'),
              Type.Literal('torchgeo'),
              Type.Literal('torch-pointcloud'),
              Type.Literal('transformers'),
              Type.Literal('transformers.js'),
              Type.Literal('trellis'),
              Type.Literal('trellis2'),
              Type.Literal('tunejury'),
              Type.Literal('ultralytics'),
              Type.Literal('unitree-rl'),
              Type.Literal('univa'),
              Type.Literal('uni-3dar'),
              Type.Literal('unity-sentis'),
              Type.Literal('sana'),
              Type.Literal('videoprism'),
              Type.Literal('verto-asr'),
              Type.Literal('vfi-mamba'),
              Type.Literal('vismatch'),
              Type.Literal('lvface'),
              Type.Literal('voicecraft'),
              Type.Literal('voxcpm'),
              Type.Literal('vui'),
              Type.Literal('vqweb'),
              Type.Literal('vibevoice'),
              Type.Literal('videox_fun'),
              Type.Literal('wan2.2'),
              Type.Literal('wavegen'),
              Type.Literal('wham'),
              Type.Literal('whisperkit'),
              Type.Literal('wilddet3d'),
              Type.Literal('yhatmodels'),
              Type.Literal('yolov10'),
              Type.Literal('yolov26'),
              Type.Literal('zao-lib'),
              Type.Literal('zipsplat'),
              Type.Literal('zonos'),
              Type.Literal('3dtopia-xl'),
            ]),
            Type.String(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('model'),
                Type.Literal('dataset'),
                Type.Literal('space'),
                Type.Literal('org'),
                Type.Literal('user'),
                Type.Literal('paper'),
                Type.Literal('collection'),
                Type.Literal('bucket'),
                Type.Literal('container'),
                Type.Literal('kernel'),
                Type.Literal('blog'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        orgsFilter: Type.Optional(
          Type.Union([
            Type.Array(Type.Union([Type.Literal('own'), Type.Literal('unwatched')])),
            Type.Array(Type.String()),
          ]),
        ),
        reposFilter: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Literal('skip_disabled'),
                Type.Literal('skip_gated'),
                Type.Literal('own'),
                Type.Literal('own_orgs'),
                Type.Literal('granted_access'),
              ]),
            ),
            Type.Array(Type.String()),
          ]),
        ),
        pipelines: Type.Optional(
          Type.Union(
            [
              Type.Array(
                Type.Union([
                  Type.Literal('text-classification'),
                  Type.Literal('token-classification'),
                  Type.Literal('table-question-answering'),
                  Type.Literal('question-answering'),
                  Type.Literal('zero-shot-classification'),
                  Type.Literal('translation'),
                  Type.Literal('summarization'),
                  Type.Literal('feature-extraction'),
                  Type.Literal('text-generation'),
                  Type.Literal('fill-mask'),
                  Type.Literal('sentence-similarity'),
                  Type.Literal('text-to-speech'),
                  Type.Literal('text-to-audio'),
                  Type.Literal('automatic-speech-recognition'),
                  Type.Literal('audio-to-audio'),
                  Type.Literal('audio-classification'),
                  Type.Literal('audio-text-to-text'),
                  Type.Literal('voice-activity-detection'),
                  Type.Literal('depth-estimation'),
                  Type.Literal('image-classification'),
                  Type.Literal('object-detection'),
                  Type.Literal('image-segmentation'),
                  Type.Literal('text-to-image'),
                  Type.Literal('image-to-text'),
                  Type.Literal('image-to-image'),
                  Type.Literal('image-to-video'),
                  Type.Literal('unconditional-image-generation'),
                  Type.Literal('video-classification'),
                  Type.Literal('reinforcement-learning'),
                  Type.Literal('robotics'),
                  Type.Literal('tabular-classification'),
                  Type.Literal('tabular-regression'),
                  Type.Literal('tabular-to-text'),
                  Type.Literal('table-to-text'),
                  Type.Literal('multiple-choice'),
                  Type.Literal('text-ranking'),
                  Type.Literal('text-retrieval'),
                  Type.Literal('time-series-forecasting'),
                  Type.Literal('text-to-video'),
                  Type.Literal('image-text-to-text'),
                  Type.Literal('image-text-to-image'),
                  Type.Literal('image-text-to-video'),
                  Type.Literal('visual-question-answering'),
                  Type.Literal('document-question-answering'),
                  Type.Literal('zero-shot-image-classification'),
                  Type.Literal('graph-ml'),
                  Type.Literal('mask-generation'),
                  Type.Literal('zero-shot-object-detection'),
                  Type.Literal('text-to-3d'),
                  Type.Literal('image-to-3d'),
                  Type.Literal('image-feature-extraction'),
                  Type.Literal('video-text-to-text'),
                  Type.Literal('keypoint-detection'),
                  Type.Literal('visual-document-retrieval'),
                  Type.Literal('any-to-any'),
                  Type.Literal('video-to-video'),
                  Type.Literal('other'),
                ]),
              ),
              Type.Union([Type.String(), Type.Array(Type.String())]),
            ],
            { description: 'Comma-separated or array of pipeline types' },
          ),
        ),
        exclude: Type.Optional(
          Type.Array(
            Type.String({
              pattern:
                '^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\\/.*',
            }),
            {
              description:
                'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
              default: [],
            },
          ),
        ),
        namespace: Type.Optional(Type.String({ description: 'Namespace to filter by' })),
        includeInvitees: Type.Optional(Type.String()),
        repoName: Type.Optional(Type.String()),
        repoType: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ]),
            Type.String(),
          ]),
        ),
        discussionId: Type.Optional(
          Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        ),
        discussionCollectionName: Type.Optional(Type.String()),
        spacesTags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/search/full-text',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ maxLength: 250, default: '' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('dataset'),
                Type.Literal('model'),
                Type.Literal('space'),
                Type.Literal('bucket'),
                Type.Literal('kernel'),
                Type.Literal('container'),
              ]),
            ),
          ]),
        ),
        filter: Type.Optional(Type.String({ maxLength: 600 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/hardware', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/templates', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/zero-gpu/quota', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/spaces/:namespace/:repo/secrets',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/secrets',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
        description: Type.Optional(Type.String()),
        value: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/secrets',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('json', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/variables',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/variables',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
        description: Type.Optional(Type.String()),
        value: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/variables',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('json', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/duplicate',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Literal('spaces'),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        repository: Type.String(),
        private: Type.Optional(Type.Boolean()),
        visibility: Type.Optional(
          Type.Union([Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')]),
        ),
        resourceGroupId: Type.Optional(
          Type.Union([
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ]),
        ),
        hardware: Type.Optional(
          Type.Union(
            [
              Type.Literal('cpu-basic'),
              Type.Literal('cpu-upgrade'),
              Type.Literal('cpu-performance'),
              Type.Literal('cpu-xl'),
              Type.Literal('sprx8'),
              Type.Literal('zero-a10g'),
              Type.Literal('t4-small'),
              Type.Literal('t4-medium'),
              Type.Literal('l4x1'),
              Type.Literal('l4x4'),
              Type.Literal('l40sx1'),
              Type.Literal('l40sx4'),
              Type.Literal('l40sx8'),
              Type.Literal('a10g-small'),
              Type.Literal('a10g-large'),
              Type.Literal('a10g-largex2'),
              Type.Literal('a10g-largex4'),
              Type.Literal('a100-large'),
              Type.Literal('a100x4'),
              Type.Literal('a100x8'),
              Type.Literal('h200'),
              Type.Literal('h200x2'),
              Type.Literal('h200x4'),
              Type.Literal('h200x8'),
              Type.Literal('rtx-pro-6000'),
              Type.Literal('rtx-pro-6000x2'),
              Type.Literal('rtx-pro-6000x4'),
              Type.Literal('rtx-pro-6000x8'),
              Type.Literal('inf2x6'),
              Type.Literal(''),
            ],
            { default: '' },
          ),
        ),
        sleepTimeSeconds: Type.Optional(
          Type.Union([
            Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
            Type.Literal(-1),
          ]),
        ),
        secrets: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
              description: Type.Optional(Type.String()),
              value: Type.String(),
            }),
            { default: [] },
          ),
        ),
        variables: Type.Optional(
          Type.Array(
            Type.Object({
              key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
              description: Type.Optional(Type.String()),
              value: Type.String(),
            }),
            { default: [] },
          ),
        ),
        volumes: Type.Optional(
          Type.Array(
            Type.Object({
              type: Type.Union([
                Type.Literal('bucket'),
                Type.Literal('model'),
                Type.Literal('dataset'),
                Type.Literal('space'),
              ]),
              source: Type.String({
                description: "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
              }),
              mountPath: Type.String({
                pattern: '^\\/.*',
                description: "Mount path inside the container, e.g. '/data'",
              }),
              revision: Type.Optional(
                Type.String({ description: "Git revision (only for repos, defaults to 'main')" }),
              ),
              readOnly: Type.Optional(
                Type.Boolean({
                  description: 'Read-only mount (true for repos, false default for buckets)',
                }),
              ),
              path: Type.Optional(
                Type.String({
                  description:
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                }),
              ),
            }),
            {
              description:
                'HuggingFace Buckets or Repos to mount as volumes in the duplicated Space.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/duplicate/status',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Union([
          Type.Literal('models'),
          Type.Literal('datasets'),
          Type.Literal('spaces'),
        ]),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/create',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          name: Type.String(),
          organization: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the repository is hosted.',
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('apache-2.0'),
                Type.Literal('mit'),
                Type.Literal('openrail'),
                Type.Literal('bigscience-openrail-m'),
                Type.Literal('creativeml-openrail-m'),
                Type.Literal('bigscience-bloom-rail-1.0'),
                Type.Literal('bigcode-openrail-m'),
                Type.Literal('afl-3.0'),
                Type.Literal('artistic-2.0'),
                Type.Literal('bsl-1.0'),
                Type.Literal('bsd'),
                Type.Literal('bsd-2-clause'),
                Type.Literal('bsd-3-clause'),
                Type.Literal('bsd-3-clause-clear'),
                Type.Literal('c-uda'),
                Type.Literal('cc'),
                Type.Literal('cc0-1.0'),
                Type.Literal('cc-by-2.0'),
                Type.Literal('cc-by-2.5'),
                Type.Literal('cc-by-3.0'),
                Type.Literal('cc-by-4.0'),
                Type.Literal('cc-by-sa-3.0'),
                Type.Literal('cc-by-sa-4.0'),
                Type.Literal('cc-by-nc-2.0'),
                Type.Literal('cc-by-nc-3.0'),
                Type.Literal('cc-by-nc-4.0'),
                Type.Literal('cc-by-nd-4.0'),
                Type.Literal('cc-by-nc-nd-3.0'),
                Type.Literal('cc-by-nc-nd-4.0'),
                Type.Literal('cc-by-nc-sa-2.0'),
                Type.Literal('cc-by-nc-sa-3.0'),
                Type.Literal('cc-by-nc-sa-4.0'),
                Type.Literal('cdla-sharing-1.0'),
                Type.Literal('cdla-permissive-1.0'),
                Type.Literal('cdla-permissive-2.0'),
                Type.Literal('wtfpl'),
                Type.Literal('ecl-2.0'),
                Type.Literal('epl-1.0'),
                Type.Literal('epl-2.0'),
                Type.Literal('etalab-2.0'),
                Type.Literal('eupl-1.1'),
                Type.Literal('eupl-1.2'),
                Type.Literal('agpl-3.0'),
                Type.Literal('gfdl'),
                Type.Literal('gpl'),
                Type.Literal('gpl-2.0'),
                Type.Literal('gpl-3.0'),
                Type.Literal('lgpl'),
                Type.Literal('lgpl-2.1'),
                Type.Literal('lgpl-3.0'),
                Type.Literal('isc'),
                Type.Literal('h-research'),
                Type.Literal('intel-research'),
                Type.Literal('lppl-1.3c'),
                Type.Literal('ms-pl'),
                Type.Literal('apple-ascl'),
                Type.Literal('apple-amlr'),
                Type.Literal('mpl-2.0'),
                Type.Literal('odc-by'),
                Type.Literal('odbl'),
                Type.Literal('openmdw-1.0'),
                Type.Literal('openmdw-1.1'),
                Type.Literal('openrail++'),
                Type.Literal('osl-3.0'),
                Type.Literal('postgresql'),
                Type.Literal('ofl-1.1'),
                Type.Literal('ncsa'),
                Type.Literal('unlicense'),
                Type.Literal('zlib'),
                Type.Literal('pddl'),
                Type.Literal('lgpl-lr'),
                Type.Literal('deepfloyd-if-license'),
                Type.Literal('fair-noncommercial-research-license'),
                Type.Literal('llama2'),
                Type.Literal('llama3'),
                Type.Literal('llama3.1'),
                Type.Literal('llama3.2'),
                Type.Literal('llama3.3'),
                Type.Literal('llama4'),
                Type.Literal('grok2-community'),
                Type.Literal('gemma'),
                Type.Literal('unknown'),
                Type.Literal('other'),
              ],
              {
                description:
                  "The license of the repository. You can select 'Other' if your license is not in the list",
              },
            ),
          ),
          license_name: Type.Optional(Type.String({ pattern: '^[a-z0-9-.]+$' })),
          license_link: Type.Optional(
            Type.Union([
              Type.Literal('LICENSE'),
              Type.Literal('LICENSE.md'),
              Type.String({ format: 'uri' }),
            ]),
          ),
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union(
              [Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')],
              {
                description:
                  'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              Type.Null(),
            ]),
          ),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                content: Type.String(),
                path: Type.String(),
                encoding: Type.Optional(
                  Type.Union([Type.Literal('utf-8'), Type.Literal('base64')]),
                ),
              }),
            ),
          ),
          type: Type.Literal('dataset'),
        }),
        Type.Object({
          name: Type.String(),
          organization: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the repository is hosted.',
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('apache-2.0'),
                Type.Literal('mit'),
                Type.Literal('openrail'),
                Type.Literal('bigscience-openrail-m'),
                Type.Literal('creativeml-openrail-m'),
                Type.Literal('bigscience-bloom-rail-1.0'),
                Type.Literal('bigcode-openrail-m'),
                Type.Literal('afl-3.0'),
                Type.Literal('artistic-2.0'),
                Type.Literal('bsl-1.0'),
                Type.Literal('bsd'),
                Type.Literal('bsd-2-clause'),
                Type.Literal('bsd-3-clause'),
                Type.Literal('bsd-3-clause-clear'),
                Type.Literal('c-uda'),
                Type.Literal('cc'),
                Type.Literal('cc0-1.0'),
                Type.Literal('cc-by-2.0'),
                Type.Literal('cc-by-2.5'),
                Type.Literal('cc-by-3.0'),
                Type.Literal('cc-by-4.0'),
                Type.Literal('cc-by-sa-3.0'),
                Type.Literal('cc-by-sa-4.0'),
                Type.Literal('cc-by-nc-2.0'),
                Type.Literal('cc-by-nc-3.0'),
                Type.Literal('cc-by-nc-4.0'),
                Type.Literal('cc-by-nd-4.0'),
                Type.Literal('cc-by-nc-nd-3.0'),
                Type.Literal('cc-by-nc-nd-4.0'),
                Type.Literal('cc-by-nc-sa-2.0'),
                Type.Literal('cc-by-nc-sa-3.0'),
                Type.Literal('cc-by-nc-sa-4.0'),
                Type.Literal('cdla-sharing-1.0'),
                Type.Literal('cdla-permissive-1.0'),
                Type.Literal('cdla-permissive-2.0'),
                Type.Literal('wtfpl'),
                Type.Literal('ecl-2.0'),
                Type.Literal('epl-1.0'),
                Type.Literal('epl-2.0'),
                Type.Literal('etalab-2.0'),
                Type.Literal('eupl-1.1'),
                Type.Literal('eupl-1.2'),
                Type.Literal('agpl-3.0'),
                Type.Literal('gfdl'),
                Type.Literal('gpl'),
                Type.Literal('gpl-2.0'),
                Type.Literal('gpl-3.0'),
                Type.Literal('lgpl'),
                Type.Literal('lgpl-2.1'),
                Type.Literal('lgpl-3.0'),
                Type.Literal('isc'),
                Type.Literal('h-research'),
                Type.Literal('intel-research'),
                Type.Literal('lppl-1.3c'),
                Type.Literal('ms-pl'),
                Type.Literal('apple-ascl'),
                Type.Literal('apple-amlr'),
                Type.Literal('mpl-2.0'),
                Type.Literal('odc-by'),
                Type.Literal('odbl'),
                Type.Literal('openmdw-1.0'),
                Type.Literal('openmdw-1.1'),
                Type.Literal('openrail++'),
                Type.Literal('osl-3.0'),
                Type.Literal('postgresql'),
                Type.Literal('ofl-1.1'),
                Type.Literal('ncsa'),
                Type.Literal('unlicense'),
                Type.Literal('zlib'),
                Type.Literal('pddl'),
                Type.Literal('lgpl-lr'),
                Type.Literal('deepfloyd-if-license'),
                Type.Literal('fair-noncommercial-research-license'),
                Type.Literal('llama2'),
                Type.Literal('llama3'),
                Type.Literal('llama3.1'),
                Type.Literal('llama3.2'),
                Type.Literal('llama3.3'),
                Type.Literal('llama4'),
                Type.Literal('grok2-community'),
                Type.Literal('gemma'),
                Type.Literal('unknown'),
                Type.Literal('other'),
              ],
              {
                description:
                  "The license of the repository. You can select 'Other' if your license is not in the list",
              },
            ),
          ),
          license_name: Type.Optional(Type.String({ pattern: '^[a-z0-9-.]+$' })),
          license_link: Type.Optional(
            Type.Union([
              Type.Literal('LICENSE'),
              Type.Literal('LICENSE.md'),
              Type.String({ format: 'uri' }),
            ]),
          ),
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union(
              [Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')],
              {
                description:
                  'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              Type.Null(),
            ]),
          ),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                content: Type.String(),
                path: Type.String(),
                encoding: Type.Optional(
                  Type.Union([Type.Literal('utf-8'), Type.Literal('base64')]),
                ),
              }),
            ),
          ),
          type: Type.Optional(Type.Literal('model', { default: 'model' })),
        }),
        Type.Object({
          name: Type.String(),
          organization: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the repository is hosted.',
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('apache-2.0'),
                Type.Literal('mit'),
                Type.Literal('openrail'),
                Type.Literal('bigscience-openrail-m'),
                Type.Literal('creativeml-openrail-m'),
                Type.Literal('bigscience-bloom-rail-1.0'),
                Type.Literal('bigcode-openrail-m'),
                Type.Literal('afl-3.0'),
                Type.Literal('artistic-2.0'),
                Type.Literal('bsl-1.0'),
                Type.Literal('bsd'),
                Type.Literal('bsd-2-clause'),
                Type.Literal('bsd-3-clause'),
                Type.Literal('bsd-3-clause-clear'),
                Type.Literal('c-uda'),
                Type.Literal('cc'),
                Type.Literal('cc0-1.0'),
                Type.Literal('cc-by-2.0'),
                Type.Literal('cc-by-2.5'),
                Type.Literal('cc-by-3.0'),
                Type.Literal('cc-by-4.0'),
                Type.Literal('cc-by-sa-3.0'),
                Type.Literal('cc-by-sa-4.0'),
                Type.Literal('cc-by-nc-2.0'),
                Type.Literal('cc-by-nc-3.0'),
                Type.Literal('cc-by-nc-4.0'),
                Type.Literal('cc-by-nd-4.0'),
                Type.Literal('cc-by-nc-nd-3.0'),
                Type.Literal('cc-by-nc-nd-4.0'),
                Type.Literal('cc-by-nc-sa-2.0'),
                Type.Literal('cc-by-nc-sa-3.0'),
                Type.Literal('cc-by-nc-sa-4.0'),
                Type.Literal('cdla-sharing-1.0'),
                Type.Literal('cdla-permissive-1.0'),
                Type.Literal('cdla-permissive-2.0'),
                Type.Literal('wtfpl'),
                Type.Literal('ecl-2.0'),
                Type.Literal('epl-1.0'),
                Type.Literal('epl-2.0'),
                Type.Literal('etalab-2.0'),
                Type.Literal('eupl-1.1'),
                Type.Literal('eupl-1.2'),
                Type.Literal('agpl-3.0'),
                Type.Literal('gfdl'),
                Type.Literal('gpl'),
                Type.Literal('gpl-2.0'),
                Type.Literal('gpl-3.0'),
                Type.Literal('lgpl'),
                Type.Literal('lgpl-2.1'),
                Type.Literal('lgpl-3.0'),
                Type.Literal('isc'),
                Type.Literal('h-research'),
                Type.Literal('intel-research'),
                Type.Literal('lppl-1.3c'),
                Type.Literal('ms-pl'),
                Type.Literal('apple-ascl'),
                Type.Literal('apple-amlr'),
                Type.Literal('mpl-2.0'),
                Type.Literal('odc-by'),
                Type.Literal('odbl'),
                Type.Literal('openmdw-1.0'),
                Type.Literal('openmdw-1.1'),
                Type.Literal('openrail++'),
                Type.Literal('osl-3.0'),
                Type.Literal('postgresql'),
                Type.Literal('ofl-1.1'),
                Type.Literal('ncsa'),
                Type.Literal('unlicense'),
                Type.Literal('zlib'),
                Type.Literal('pddl'),
                Type.Literal('lgpl-lr'),
                Type.Literal('deepfloyd-if-license'),
                Type.Literal('fair-noncommercial-research-license'),
                Type.Literal('llama2'),
                Type.Literal('llama3'),
                Type.Literal('llama3.1'),
                Type.Literal('llama3.2'),
                Type.Literal('llama3.3'),
                Type.Literal('llama4'),
                Type.Literal('grok2-community'),
                Type.Literal('gemma'),
                Type.Literal('unknown'),
                Type.Literal('other'),
              ],
              {
                description:
                  "The license of the repository. You can select 'Other' if your license is not in the list",
              },
            ),
          ),
          license_name: Type.Optional(Type.String({ pattern: '^[a-z0-9-.]+$' })),
          license_link: Type.Optional(
            Type.Union([
              Type.Literal('LICENSE'),
              Type.Literal('LICENSE.md'),
              Type.String({ format: 'uri' }),
            ]),
          ),
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union(
              [Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')],
              {
                description:
                  'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              Type.Null(),
            ]),
          ),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                content: Type.String(),
                path: Type.String(),
                encoding: Type.Optional(
                  Type.Union([Type.Literal('utf-8'), Type.Literal('base64')]),
                ),
              }),
            ),
          ),
          type: Type.Literal('kernel'),
        }),
        Type.Object({
          name: Type.String(),
          organization: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the repository is hosted.',
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('apache-2.0'),
                Type.Literal('mit'),
                Type.Literal('openrail'),
                Type.Literal('bigscience-openrail-m'),
                Type.Literal('creativeml-openrail-m'),
                Type.Literal('bigscience-bloom-rail-1.0'),
                Type.Literal('bigcode-openrail-m'),
                Type.Literal('afl-3.0'),
                Type.Literal('artistic-2.0'),
                Type.Literal('bsl-1.0'),
                Type.Literal('bsd'),
                Type.Literal('bsd-2-clause'),
                Type.Literal('bsd-3-clause'),
                Type.Literal('bsd-3-clause-clear'),
                Type.Literal('c-uda'),
                Type.Literal('cc'),
                Type.Literal('cc0-1.0'),
                Type.Literal('cc-by-2.0'),
                Type.Literal('cc-by-2.5'),
                Type.Literal('cc-by-3.0'),
                Type.Literal('cc-by-4.0'),
                Type.Literal('cc-by-sa-3.0'),
                Type.Literal('cc-by-sa-4.0'),
                Type.Literal('cc-by-nc-2.0'),
                Type.Literal('cc-by-nc-3.0'),
                Type.Literal('cc-by-nc-4.0'),
                Type.Literal('cc-by-nd-4.0'),
                Type.Literal('cc-by-nc-nd-3.0'),
                Type.Literal('cc-by-nc-nd-4.0'),
                Type.Literal('cc-by-nc-sa-2.0'),
                Type.Literal('cc-by-nc-sa-3.0'),
                Type.Literal('cc-by-nc-sa-4.0'),
                Type.Literal('cdla-sharing-1.0'),
                Type.Literal('cdla-permissive-1.0'),
                Type.Literal('cdla-permissive-2.0'),
                Type.Literal('wtfpl'),
                Type.Literal('ecl-2.0'),
                Type.Literal('epl-1.0'),
                Type.Literal('epl-2.0'),
                Type.Literal('etalab-2.0'),
                Type.Literal('eupl-1.1'),
                Type.Literal('eupl-1.2'),
                Type.Literal('agpl-3.0'),
                Type.Literal('gfdl'),
                Type.Literal('gpl'),
                Type.Literal('gpl-2.0'),
                Type.Literal('gpl-3.0'),
                Type.Literal('lgpl'),
                Type.Literal('lgpl-2.1'),
                Type.Literal('lgpl-3.0'),
                Type.Literal('isc'),
                Type.Literal('h-research'),
                Type.Literal('intel-research'),
                Type.Literal('lppl-1.3c'),
                Type.Literal('ms-pl'),
                Type.Literal('apple-ascl'),
                Type.Literal('apple-amlr'),
                Type.Literal('mpl-2.0'),
                Type.Literal('odc-by'),
                Type.Literal('odbl'),
                Type.Literal('openmdw-1.0'),
                Type.Literal('openmdw-1.1'),
                Type.Literal('openrail++'),
                Type.Literal('osl-3.0'),
                Type.Literal('postgresql'),
                Type.Literal('ofl-1.1'),
                Type.Literal('ncsa'),
                Type.Literal('unlicense'),
                Type.Literal('zlib'),
                Type.Literal('pddl'),
                Type.Literal('lgpl-lr'),
                Type.Literal('deepfloyd-if-license'),
                Type.Literal('fair-noncommercial-research-license'),
                Type.Literal('llama2'),
                Type.Literal('llama3'),
                Type.Literal('llama3.1'),
                Type.Literal('llama3.2'),
                Type.Literal('llama3.3'),
                Type.Literal('llama4'),
                Type.Literal('grok2-community'),
                Type.Literal('gemma'),
                Type.Literal('unknown'),
                Type.Literal('other'),
              ],
              {
                description:
                  "The license of the repository. You can select 'Other' if your license is not in the list",
              },
            ),
          ),
          license_name: Type.Optional(Type.String({ pattern: '^[a-z0-9-.]+$' })),
          license_link: Type.Optional(
            Type.Union([
              Type.Literal('LICENSE'),
              Type.Literal('LICENSE.md'),
              Type.String({ format: 'uri' }),
            ]),
          ),
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union(
              [Type.Literal('private'), Type.Literal('public'), Type.Literal('protected')],
              {
                description:
                  'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
              Type.Null(),
            ]),
          ),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                content: Type.String(),
                path: Type.String(),
                encoding: Type.Optional(
                  Type.Union([Type.Literal('utf-8'), Type.Literal('base64')]),
                ),
              }),
            ),
          ),
          type: Type.Literal('space'),
          template: Type.Optional(Type.String()),
          short_description: Type.Optional(Type.String({ maxLength: 60 })),
          hardware: Type.Optional(
            Type.Union(
              [
                Type.Literal('cpu-basic'),
                Type.Literal('cpu-upgrade'),
                Type.Literal('cpu-performance'),
                Type.Literal('cpu-xl'),
                Type.Literal('sprx8'),
                Type.Literal('zero-a10g'),
                Type.Literal('t4-small'),
                Type.Literal('t4-medium'),
                Type.Literal('l4x1'),
                Type.Literal('l4x4'),
                Type.Literal('l40sx1'),
                Type.Literal('l40sx4'),
                Type.Literal('l40sx8'),
                Type.Literal('a10g-small'),
                Type.Literal('a10g-large'),
                Type.Literal('a10g-largex2'),
                Type.Literal('a10g-largex4'),
                Type.Literal('a100-large'),
                Type.Literal('a100x4'),
                Type.Literal('a100x8'),
                Type.Literal('h200'),
                Type.Literal('h200x2'),
                Type.Literal('h200x4'),
                Type.Literal('h200x8'),
                Type.Literal('rtx-pro-6000'),
                Type.Literal('rtx-pro-6000x2'),
                Type.Literal('rtx-pro-6000x4'),
                Type.Literal('rtx-pro-6000x8'),
                Type.Literal('inf2x6'),
                Type.Literal('zerogpu'),
              ],
              {
                description:
                  "The hardware flavor of the space. If you select 'zero-a10g' or 'zerogpu', the SDK must be Gradio.",
              },
            ),
          ),
          secrets: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                description: Type.Optional(Type.String()),
                value: Type.String(),
              }),
              { default: [] },
            ),
          ),
          variables: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
                description: Type.Optional(Type.String()),
                value: Type.String(),
              }),
              { default: [] },
            ),
          ),
          sleepTimeSeconds: Type.Optional(
            Type.Union([
              Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
              Type.Literal(-1),
            ]),
          ),
          volumes: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Union([
                  Type.Literal('bucket'),
                  Type.Literal('model'),
                  Type.Literal('dataset'),
                  Type.Literal('space'),
                ]),
                source: Type.String({
                  description:
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                }),
                mountPath: Type.String({
                  pattern: '^\\/.*',
                  description: "Mount path inside the container, e.g. '/data'",
                }),
                revision: Type.Optional(
                  Type.String({ description: "Git revision (only for repos, defaults to 'main')" }),
                ),
                readOnly: Type.Optional(
                  Type.Boolean({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  }),
                ),
              }),
              {
                description:
                  'HuggingFace Buckets or Repos to mount as volumes in the Space container.',
              },
            ),
          ),
          sdk: Type.Union(
            [Type.Literal('gradio'), Type.Literal('docker'), Type.Literal('static')],
            {
              description:
                'The Space SDK. `static` is free for everyone. `gradio` and `docker` run on compute: on the free `cpu-basic` flavor they require a subscription (PRO for users, Team/Enterprise for orgs), while paid hardware only requires billing (a payment method and prepaid credits).',
            },
          ),
          sdkVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          devModeEnabled: Type.Optional(Type.Boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/move',
    tbValidator(
      'json',
      Type.Object({
        fromRepo: Type.String({ examples: ['black-forest-labs/FLUX.1-dev'] }),
        toRepo: Type.String(),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('dataset'),
              Type.Literal('model'),
              Type.Literal('space'),
              Type.Literal('bucket'),
              Type.Literal('kernel'),
              Type.Literal('container'),
            ],
            { default: 'model' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Literal('datasets'),
        namespace: Type.String(),
        repo: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Literal('datasets'),
        namespace: Type.String(),
        repo: Type.String(),
        id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        title: Type.Optional(Type.String({ maxLength: 200 })),
        private: Type.Optional(Type.Boolean()),
        sql: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Literal('datasets'),
        namespace: Type.String(),
        repo: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed',
    tbValidator(
      'param',
      Type.Object({
        repoType: Type.Literal('datasets'),
        namespace: Type.String(),
        repo: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sql: Type.String(),
        title: Type.String({ maxLength: 200 }),
        private: Type.Optional(Type.Boolean()),
        views: Type.Array(
          Type.Object({ key: Type.String(), displayName: Type.String(), viewName: Type.String() }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/spaces/:namespace/:repo/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        range: Type.Optional(
          Type.String({ description: 'The range in bytes of the file to download' }),
        ),
        accept: Type.Optional(
          Type.Literal('application/vnd.xet-fileinfo+json', {
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/datasets/:namespace/:repo/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        range: Type.Optional(
          Type.String({ description: 'The range in bytes of the file to download' }),
        ),
        accept: Type.Optional(
          Type.Literal('application/vnd.xet-fileinfo+json', {
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/models/:namespace/:repo/:rev/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        rev: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        range: Type.Optional(
          Type.String({ description: 'The range in bytes of the file to download' }),
        ),
        accept: Type.Optional(
          Type.Literal('application/vnd.xet-fileinfo+json', {
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/cancel',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/cancel',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/user-access-request/:status',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        status: Type.Union([
          Type.Literal('pending'),
          Type.Literal('accepted'),
          Type.Literal('rejected'),
          Type.Literal('reset'),
        ]),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        before: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        q: Type.Optional(
          Type.String({
            maxLength: 250,
            description:
              'Search requests by requester username, fullname, email, email domain or verified organization',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/user-access-request/:status',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        status: Type.Union([
          Type.Literal('pending'),
          Type.Literal('accepted'),
          Type.Literal('rejected'),
          Type.Literal('reset'),
        ]),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        before: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
        q: Type.Optional(
          Type.String({
            maxLength: 250,
            description:
              'Search requests by requester username, fullname, email, email domain or verified organization',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/handle',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          requestId: Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description:
              "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
          }),
        }),
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          userId: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        }),
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          user: Type.String(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/handle',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          requestId: Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description:
              "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
          }),
        }),
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          userId: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
        }),
        Type.Object({
          status: Type.Union([
            Type.Literal('accepted'),
            Type.Literal('rejected'),
            Type.Literal('pending'),
            Type.Literal('reset'),
          ]),
          rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
          resetReason: Type.Optional(Type.String({ maxLength: 200 })),
          user: Type.String(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([
          Type.Literal('accepted'),
          Type.Literal('rejected'),
          Type.Literal('pending'),
          Type.Literal('reset'),
        ]),
        rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
        resetReason: Type.Optional(Type.String({ maxLength: 200 })),
        requests: Type.Array(
          Type.Union([
            Type.Object({
              requestId: Type.String({
                pattern: '^[0-9a-fA-F]{24}$',
                minLength: 24,
                maxLength: 24,
                description:
                  "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
              }),
            }),
            Type.Object({
              userId: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            }),
            Type.Object({ user: Type.String() }),
          ]),
          { minItems: 1, maxItems: 100 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([
          Type.Literal('accepted'),
          Type.Literal('rejected'),
          Type.Literal('pending'),
          Type.Literal('reset'),
        ]),
        rejectionReason: Type.Optional(Type.String({ maxLength: 200 })),
        resetReason: Type.Optional(Type.String({ maxLength: 200 })),
        requests: Type.Array(
          Type.Union([
            Type.Object({
              requestId: Type.String({
                pattern: '^[0-9a-fA-F]{24}$',
                minLength: 24,
                maxLength: 24,
                description:
                  "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
              }),
            }),
            Type.Object({
              userId: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            }),
            Type.Object({ user: Type.String() }),
          ]),
          { minItems: 1, maxItems: 100 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/grant',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          userId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
          user: Type.Optional(Type.String()),
        },
        { description: 'The user to grant access to either by userId or user' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/grant',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          userId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
          user: Type.Optional(Type.String()),
        },
        { description: 'The user to grant access to either by userId or user' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/volumes',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        volumes: Type.Array(
          Type.Object({
            type: Type.Union([
              Type.Literal('bucket'),
              Type.Literal('model'),
              Type.Literal('dataset'),
              Type.Literal('space'),
            ]),
            source: Type.String({
              description: "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
            }),
            mountPath: Type.String({
              pattern: '^\\/.*',
              description: "Mount path inside the container, e.g. '/data'",
            }),
            revision: Type.Optional(
              Type.String({ description: "Git revision (only for repos, defaults to 'main')" }),
            ),
            readOnly: Type.Optional(
              Type.Boolean({
                description: 'Read-only mount (true for repos, false default for buckets)',
              }),
            ),
            path: Type.Optional(
              Type.String({
                description: "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
              }),
            ),
          }),
          { minItems: 1 },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/volumes',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/hardware',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        flavor: Type.Union([
          Type.Literal('cpu-basic'),
          Type.Literal('cpu-upgrade'),
          Type.Literal('cpu-performance'),
          Type.Literal('cpu-xl'),
          Type.Literal('sprx8'),
          Type.Literal('zero-a10g'),
          Type.Literal('t4-small'),
          Type.Literal('t4-medium'),
          Type.Literal('l4x1'),
          Type.Literal('l4x4'),
          Type.Literal('l40sx1'),
          Type.Literal('l40sx4'),
          Type.Literal('l40sx8'),
          Type.Literal('a10g-small'),
          Type.Literal('a10g-large'),
          Type.Literal('a10g-largex2'),
          Type.Literal('a10g-largex4'),
          Type.Literal('a100-large'),
          Type.Literal('a100x4'),
          Type.Literal('a100x8'),
          Type.Literal('h200'),
          Type.Literal('h200x2'),
          Type.Literal('h200x4'),
          Type.Literal('h200x8'),
          Type.Literal('rtx-pro-6000'),
          Type.Literal('rtx-pro-6000x2'),
          Type.Literal('rtx-pro-6000x4'),
          Type.Literal('rtx-pro-6000x8'),
          Type.Literal('inf2x6'),
        ]),
        sleepTimeSeconds: Type.Optional(
          Type.Union([
            Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
            Type.Literal(-1),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/sleeptime',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        seconds: Type.Union([
          Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
          Type.Literal(-1),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/logs/:logType',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        logType: Type.Union([Type.Literal('build'), Type.Literal('run')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tail: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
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
    '/api/spaces/:namespace/:repo/events',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('query', Type.Object({ session_uuid: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/metrics',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/dev-mode',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator('json', Type.Object({ enabled: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/custom-domain',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ domain: Type.String({ pattern: '^([a-z0-9]+(-[a-z0-9_]+)*\\.)+[a-z]{2,}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/semantic-search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ maxLength: 250 })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('image-generation'),
            Type.Literal('video-generation'),
            Type.Literal('text-generation'),
            Type.Literal('language-translation'),
            Type.Literal('speech-synthesis'),
            Type.Literal('voice-cloning'),
            Type.Literal('face-recognition'),
            Type.Literal('object-detection'),
            Type.Literal('pose-estimation'),
            Type.Literal('text-analysis'),
            Type.Literal('sentiment-analysis'),
            Type.Literal('question-answering'),
            Type.Literal('code-generation'),
            Type.Literal('data-visualization'),
            Type.Literal('3d-modeling'),
            Type.Literal('image-editing'),
            Type.Literal('background-removal'),
            Type.Literal('image-upscaling'),
            Type.Literal('ocr'),
            Type.Literal('document-analysis'),
            Type.Literal('visual-qa'),
            Type.Literal('image-captioning'),
            Type.Literal('chatbots'),
            Type.Literal('text-summarization'),
            Type.Literal('music-generation'),
            Type.Literal('medical-imaging'),
            Type.Literal('financial-analysis'),
            Type.Literal('game-ai'),
            Type.Literal('model-benchmarking'),
            Type.Literal('fine-tuning-tools'),
            Type.Literal('dataset-creation'),
            Type.Literal('anomaly-detection'),
            Type.Literal('recommendation-systems'),
            Type.Literal('character-animation'),
            Type.Literal('style-transfer'),
            Type.Literal('agent-environment'),
            Type.Literal('image'),
            Type.Literal('other'),
          ]),
        ),
        includeNonRunning: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sdk: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('gradio'),
              Type.Literal('docker'),
              Type.Literal('static'),
              Type.Literal('streamlit'),
            ]),
          ),
        ),
        filter: Type.Optional(Type.Array(Type.String())),
        agents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/featured',
    tbValidator('query', Type.Object({ date: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daily_papers',
    tbValidator(
      'query',
      Type.Object({
        p: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
        date: Type.Optional(
          Type.String({
            format: 'date',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
          }),
        ),
        week: Type.Optional(Type.String({ pattern: '^\\d{4}-W(0[1-9]|[1-4][0-9]|5[0-2])$' })),
        month: Type.Optional(Type.String({ pattern: '^\\d{4}-(0[1-9]|1[0-2])$' })),
        submitter: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('publishedAt'), Type.Literal('trending')], {
            default: 'publishedAt',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/search',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ maxLength: 250, default: '' })),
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
              (value) => Number(value) <= 120,
              () => 'must be <= 120',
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
    '/api/papers/index',
    tbValidator(
      'json',
      Type.Object({
        arxivId: Type.String({
          pattern: '^\\d{4}\\.\\d{4,5}$',
          description: 'The arXiv ID of the paper to index (e.g. 2301.00001)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/:paperId',
    tbValidator('param', Type.Object({ paperId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        field: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('submissionDeadline'), Type.Literal('comments')]),
            Type.Array(Type.Union([Type.Literal('submissionDeadline'), Type.Literal('comments')])),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment',
    tbValidator('param', Type.Object({ paperId: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reply',
    tbValidator('param', Type.Object({ paperId: Type.String(), commentId: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/edit',
    tbValidator('param', Type.Object({ paperId: Type.String(), commentId: Type.String() })),
    tbValidator('json', Type.Object({ content: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/hide',
    tbValidator('param', Type.Object({ paperId: Type.String(), commentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.Union([
            Type.Literal('Spam'),
            Type.Literal('Abuse'),
            Type.Literal('Graphic Content'),
            Type.Literal('Resolved'),
            Type.Literal('Off-Topic'),
            Type.Literal('Low Quality'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reaction',
    tbValidator('param', Type.Object({ paperId: Type.String(), commentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        reaction: Type.Union([
          Type.Literal('🔥'),
          Type.Literal('🚀'),
          Type.Literal('👀'),
          Type.Literal('❤️'),
          Type.Literal('🤗'),
          Type.Literal('😎'),
          Type.Literal('➕'),
          Type.Literal('🧠'),
          Type.Literal('👍'),
          Type.Literal('🤝'),
          Type.Literal('😔'),
          Type.Literal('🤯'),
        ]),
        action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/links',
    tbValidator('param', Type.Object({ paperId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        projectPage: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        githubRepo: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
        organizationId: Type.Optional(
          Type.Union([
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/media',
    tbValidator('param', Type.Object({ paperId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mediaUrls: Type.Array(
          Type.String({
            pattern:
              '(^https:\\/\\/s3\\.amazonaws\\.com\\/hf-hub-cdn-uploads\\/.*\\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)|(^https:\\/\\/cdn-uploads\\.huggingface\\.co\\/.*\\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)',
          }),
          { description: 'Media URLs, in display order' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/posts/:username/:postSlug',
    tbValidator('param', Type.Object({ username: Type.String(), postSlug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment',
    tbValidator('param', Type.Object({ username: Type.String(), postSlug: Type.String() })),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reply',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), postSlug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator('json', Type.Object({ comment: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reaction',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), postSlug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reaction: Type.Union([
          Type.Literal('🔥'),
          Type.Literal('🚀'),
          Type.Literal('👀'),
          Type.Literal('❤️'),
          Type.Literal('🤗'),
          Type.Literal('😎'),
          Type.Literal('➕'),
          Type.Literal('🧠'),
          Type.Literal('👍'),
          Type.Literal('🤝'),
          Type.Literal('😔'),
          Type.Literal('🤯'),
        ]),
        action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/hide',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), postSlug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Optional(
          Type.Union([
            Type.Literal('Spam'),
            Type.Literal('Abuse'),
            Type.Literal('Graphic Content'),
            Type.Literal('Resolved'),
            Type.Literal('Off-Topic'),
            Type.Literal('Low Quality'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/edit',
    tbValidator(
      'param',
      Type.Object({ username: Type.String(), postSlug: Type.String(), commentId: Type.String() }),
    ),
    tbValidator('json', Type.Object({ content: Type.String({ minLength: 1, maxLength: 65536 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
        private: Type.Optional(Type.Boolean()),
        theme: Type.Optional(
          Type.Union([
            Type.Literal('orange'),
            Type.Literal('blue'),
            Type.Literal('green'),
            Type.Literal('purple'),
            Type.Literal('pink'),
            Type.Literal('indigo'),
          ]),
        ),
        title: Type.Optional(Type.String({ minLength: 1, maxLength: 60 })),
        description: Type.Optional(Type.String({ maxLength: 150 })),
        gating: Type.Optional(
          Type.Union([
            Type.Literal(false),
            Type.Object({
              mode: Type.Literal('auto'),
              profileSharing: Type.Optional(
                Type.Union(
                  [
                    Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
                    Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
                  ],
                  {
                    description:
                      'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  },
                ),
              ),
            }),
            Type.Object({
              mode: Type.Literal('manual'),
              notifications: Type.Object({
                mode: Type.Union([Type.Literal('bulk'), Type.Literal('real-time')]),
                email: Type.Optional(Type.String()),
              }),
              profileSharing: Type.Optional(
                Type.Union(
                  [
                    Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
                    Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
                  ],
                  {
                    description:
                      'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  },
                ),
              ),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
        private: Type.Optional(Type.Boolean()),
        theme: Type.Optional(
          Type.Union([
            Type.Literal('orange'),
            Type.Literal('blue'),
            Type.Literal('green'),
            Type.Literal('purple'),
            Type.Literal('pink'),
            Type.Literal('indigo'),
          ]),
        ),
        title: Type.Optional(Type.String({ minLength: 1, maxLength: 60 })),
        description: Type.Optional(Type.String({ maxLength: 150 })),
        gating: Type.Optional(
          Type.Union([
            Type.Literal(false),
            Type.Object({
              mode: Type.Literal('auto'),
              profileSharing: Type.Optional(
                Type.Union(
                  [
                    Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
                    Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
                  ],
                  {
                    description:
                      'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  },
                ),
              ),
            }),
            Type.Object({
              mode: Type.Literal('manual'),
              notifications: Type.Object({
                mode: Type.Union([Type.Literal('bulk'), Type.Literal('real-time')]),
                email: Type.Optional(Type.String()),
              }),
              profileSharing: Type.Optional(
                Type.Union(
                  [
                    Type.Object({ username: Type.Literal(true), email: Type.Boolean() }),
                    Type.Object({ username: Type.Literal(false), email: Type.Literal(false) }),
                  ],
                  {
                    description:
                      'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  },
                ),
              ),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        item: Type.Object({
          type: Type.Union([
            Type.Literal('paper'),
            Type.Literal('collection'),
            Type.Literal('space'),
            Type.Literal('model'),
            Type.Literal('dataset'),
            Type.Literal('bucket'),
          ]),
          id: Type.String(),
        }),
        note: Type.Optional(Type.String({ maxLength: 500 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        item: Type.Object({
          type: Type.Union([
            Type.Literal('paper'),
            Type.Literal('collection'),
            Type.Literal('space'),
            Type.Literal('model'),
            Type.Literal('dataset'),
            Type.Literal('bucket'),
          ]),
          id: Type.String(),
        }),
        note: Type.Optional(Type.String({ maxLength: 500 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items/batch',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Literal('update'),
          _id: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          data: Type.Object({
            gallery: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
            note: Type.Optional(Type.String({ maxLength: 500 })),
            position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          action: Type.Literal('update'),
          _id: Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          data: Type.Object({
            gallery: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
            note: Type.Optional(Type.String({ maxLength: 500 })),
            position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        slug: Type.String(),
        id: Type.String(),
        itemId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        slug: Type.String(),
        id: Type.String(),
        itemId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        gallery: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
        note: Type.Optional(Type.String({ maxLength: 500 })),
        position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug/items/:slug',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug/items/:slug',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        gallery: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
        note: Type.Optional(Type.String({ maxLength: 500 })),
        position: Type.Optional(Type.Integer({ minimum: 0, maximum: 9007199254740991 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections',
    tbValidator(
      'query',
      Type.Object({
        item: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ pattern: '^spaces|models|datasets|papers\\/.*' })),
            Type.String({ pattern: '^spaces|models|datasets|papers\\/.*' }),
          ]),
        ),
        owner: Type.Optional(
          Type.Union([
            Type.Array(Type.String()),
            Type.String(),
            Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
          ]),
        ),
        q: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('upvotes'), Type.Literal('lastModified'), Type.Literal('trending')],
            { default: 'trending' },
          ),
        ),
        cursor: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '10',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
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
    '/api/collections',
    tbValidator(
      'json',
      Type.Object({
        title: Type.String({ minLength: 1, maxLength: 60 }),
        description: Type.Optional(Type.String({ maxLength: 150 })),
        namespace: Type.String(),
        item: Type.Optional(
          Type.Object({
            type: Type.Union([
              Type.Literal('paper'),
              Type.Literal('collection'),
              Type.Literal('space'),
              Type.Literal('model'),
              Type.Literal('dataset'),
              Type.Literal('bucket'),
            ]),
            id: Type.String(),
          }),
        ),
        private: Type.Optional(
          Type.Boolean({
            description:
              "If not provided, the collection will be public. This field will respect the organization's visibility setting.",
          }),
        ),
        resourceGroupId: Type.Optional(
          Type.String({
            pattern: '^[0-9a-fA-F]{24}$',
            minLength: 24,
            maxLength: 24,
            description:
              'Assign the collection to a resource group of the owning organization. Only valid for organization-owned collections.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id/resource-group',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/resource-group',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), slug: Type.String(), id: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/resource-group',
    tbValidator('param', Type.Object({ namespace: Type.String(), slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        resourceGroupId: Type.Union(
          [
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            Type.Null(),
          ],
          {
            description:
              'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union([Type.Literal('private'), Type.Literal('public')], {
              description: 'Bucket visibility. Cannot be specified along with private.',
            }),
          ),
          resourceGroupId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
          cdn: Type.Optional(
            Type.Array(
              Type.Object({
                provider: Type.Union([Type.Literal('gcp'), Type.Literal('aws')]),
                region: Type.Union([Type.Literal('us'), Type.Literal('eu')]),
              }),
              { description: 'CDN pre-warming regions' },
            ),
          ),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the bucket is hosted.',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 500, description: 'Free-text description.' }),
          ),
        },
        { description: 'Bucket creation options' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/buckets/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          private: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
              }),
              Type.Null(),
            ]),
          ),
          visibility: Type.Optional(
            Type.Union([Type.Literal('private'), Type.Literal('public')], {
              description: 'Bucket visibility. Cannot be specified along with private.',
            }),
          ),
          resourceGroupId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
          cdn: Type.Optional(
            Type.Array(
              Type.Object({
                provider: Type.Union([Type.Literal('gcp'), Type.Literal('aws')]),
                region: Type.Union([Type.Literal('us'), Type.Literal('eu')]),
              }),
              { description: 'CDN pre-warming regions' },
            ),
          ),
          region: Type.Optional(
            Type.Union([Type.Literal('us'), Type.Literal('eu')], {
              description: 'The region where the bucket is hosted.',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 500, description: 'Free-text description.' }),
          ),
        },
        { description: 'Bucket creation options' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/buckets/:namespace/:repo/settings',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        private: Type.Optional(Type.String()),
        cdnRegions: Type.Optional(
          Type.Array(
            Type.Object({
              provider: Type.Union([Type.Literal('gcp'), Type.Literal('aws')]),
              region: Type.Union([Type.Literal('us'), Type.Literal('eu')]),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/containers/:namespace/:repo/settings',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        private: Type.Optional(Type.String()),
        cdnRegions: Type.Optional(
          Type.Array(
            Type.Object({
              provider: Type.Union([Type.Literal('gcp'), Type.Literal('aws')]),
              region: Type.Union([Type.Literal('us'), Type.Literal('eu')]),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo/tags/:tag',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), repo: Type.String(), tag: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ search: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/batch',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/tree/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor' })),
        startAfter: Type.Optional(
          Type.String({
            description:
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
          }),
        ),
        recursive: Type.Optional(
          Type.String({
            description:
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
          }),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('path'), Type.Literal('uploadedAt')], {
            description:
              'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
            default: 'path',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/tree/:path',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        repo: Type.String(),
        path: Type.String({ description: 'Wildcard path parameter' }),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor' })),
        startAfter: Type.Optional(
          Type.String({
            description:
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
          }),
        ),
        recursive: Type.Optional(
          Type.String({
            description:
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
          }),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('path'), Type.Literal('uploadedAt')], {
            description:
              'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
            default: 'path',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description:
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/events',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({
            description: 'Opaque cursor from a previous `ready`/`changes` event; resume after it',
          }),
        ),
        since: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
            description:
              "Resume from this instant instead of a cursor (e.g. the bucket's `updatedAt` you last saw)",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/paths-info',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        paths: Type.Union([Type.Array(Type.String(), { maxItems: 2000 }), Type.String()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/paths-info',
    tbValidator('param', Type.Object({ namespace: Type.String(), repo: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        paths: Type.Union([Type.Array(Type.String(), { maxItems: 2000 }), Type.String()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jobs/hardware', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        label: Type.Optional(
          Type.Union(
            [
              Type.String({
                pattern: '^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$',
                description:
                  "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
              }),
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$',
                  description:
                    "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                }),
              ),
            ],
            {
              description:
                "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production'). Repeat the parameter to filter by several labels.",
            },
          ),
        ),
        stage: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('COMPLETED'),
                Type.Literal('CANCELED'),
                Type.Literal('ERROR'),
                Type.Literal('DELETED'),
                Type.Literal('RUNNING'),
                Type.Literal('SCHEDULING'),
              ]),
              Type.Array(
                Type.Union([
                  Type.Literal('COMPLETED'),
                  Type.Literal('CANCELED'),
                  Type.Literal('ERROR'),
                  Type.Literal('DELETED'),
                  Type.Literal('RUNNING'),
                  Type.Literal('SCHEDULING'),
                ]),
              ),
            ],
            {
              description:
                'Filter jobs by status stage. Repeat the parameter to filter by several stages.',
            },
          ),
        ),
        cursor: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              'Pagination cursor obtained from the `rel="next"` link of a previous response\'s `Link` header.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          spaceId: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
          dockerImage: Type.Optional(Type.String()),
          arguments: Type.Optional(Type.Array(Type.String())),
          command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
          environment: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
              default: {},
            }),
          ),
          secrets: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
            }),
          ),
          flavor: Type.Union([
            Type.Literal('cpu-basic'),
            Type.Literal('cpu-upgrade'),
            Type.Literal('cpu-performance'),
            Type.Literal('cpu-xl'),
            Type.Literal('sprx8'),
            Type.Literal('zero-a10g'),
            Type.Literal('t4-small'),
            Type.Literal('t4-medium'),
            Type.Literal('l4x1'),
            Type.Literal('l4x4'),
            Type.Literal('l40sx1'),
            Type.Literal('l40sx4'),
            Type.Literal('l40sx8'),
            Type.Literal('a10g-small'),
            Type.Literal('a10g-large'),
            Type.Literal('a10g-largex2'),
            Type.Literal('a10g-largex4'),
            Type.Literal('a100-large'),
            Type.Literal('a100x4'),
            Type.Literal('a100x8'),
            Type.Literal('h200'),
            Type.Literal('h200x2'),
            Type.Literal('h200x4'),
            Type.Literal('h200x8'),
            Type.Literal('rtx-pro-6000'),
            Type.Literal('rtx-pro-6000x2'),
            Type.Literal('rtx-pro-6000x4'),
            Type.Literal('rtx-pro-6000x8'),
            Type.Literal('inf2x6'),
          ]),
          arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
          timeoutSeconds: Type.Optional(
            Type.Union(
              [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
              { default: null },
            ),
          ),
          schedulingTimeoutSeconds: Type.Optional(
            Type.Integer({
              minimum: 5,
              maximum: 86400,
              description:
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            }),
          ),
          attempts: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              description:
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              default: 1,
            }),
          ),
          labels: Type.Optional(
            Type.Record(
              Type.String(),
              Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
              {
                propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                description:
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              },
            ),
          ),
          volumes: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Union([
                  Type.Literal('bucket'),
                  Type.Literal('model'),
                  Type.Literal('dataset'),
                  Type.Literal('space'),
                ]),
                source: Type.String({
                  description:
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                }),
                mountPath: Type.String({
                  pattern: '^\\/.*',
                  description: "Mount path inside the container, e.g. '/data'",
                }),
                revision: Type.Optional(
                  Type.String({ description: "Git revision (only for repos, defaults to 'main')" }),
                ),
                readOnly: Type.Optional(
                  Type.Boolean({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              },
            ),
          ),
          expose: Type.Optional(
            Type.Object(
              {
                ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
                portsPublic: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                    maxItems: 20,
                    description: 'Subset of `ports` reachable without any authentication.',
                  }),
                ),
              },
              {
                description:
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              },
            ),
          ),
          ssh: Type.Optional(
            Type.Object(
              { enabled: Type.Optional(Type.Boolean({ default: false })) },
              {
                description:
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              },
            ),
          ),
          network: Type.Optional(
            Type.Object(
              {
                group: Type.String({
                  pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                  maxLength: 46,
                  description: "Group name, scoped to the job's owner and resource group.",
                }),
                aliases: Type.Optional(
                  Type.Array(
                    Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                    {
                      maxItems: 20,
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      default: [],
                    },
                  ),
                ),
              },
              {
                description:
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
        }),
        Type.Object({
          spaceId: Type.Optional(Type.String()),
          dockerImage: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
          arguments: Type.Optional(Type.Array(Type.String())),
          command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
          environment: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
              default: {},
            }),
          ),
          secrets: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
            }),
          ),
          flavor: Type.Union([
            Type.Literal('cpu-basic'),
            Type.Literal('cpu-upgrade'),
            Type.Literal('cpu-performance'),
            Type.Literal('cpu-xl'),
            Type.Literal('sprx8'),
            Type.Literal('zero-a10g'),
            Type.Literal('t4-small'),
            Type.Literal('t4-medium'),
            Type.Literal('l4x1'),
            Type.Literal('l4x4'),
            Type.Literal('l40sx1'),
            Type.Literal('l40sx4'),
            Type.Literal('l40sx8'),
            Type.Literal('a10g-small'),
            Type.Literal('a10g-large'),
            Type.Literal('a10g-largex2'),
            Type.Literal('a10g-largex4'),
            Type.Literal('a100-large'),
            Type.Literal('a100x4'),
            Type.Literal('a100x8'),
            Type.Literal('h200'),
            Type.Literal('h200x2'),
            Type.Literal('h200x4'),
            Type.Literal('h200x8'),
            Type.Literal('rtx-pro-6000'),
            Type.Literal('rtx-pro-6000x2'),
            Type.Literal('rtx-pro-6000x4'),
            Type.Literal('rtx-pro-6000x8'),
            Type.Literal('inf2x6'),
          ]),
          arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
          timeoutSeconds: Type.Optional(
            Type.Union(
              [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
              { default: null },
            ),
          ),
          schedulingTimeoutSeconds: Type.Optional(
            Type.Integer({
              minimum: 5,
              maximum: 86400,
              description:
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            }),
          ),
          attempts: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              description:
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              default: 1,
            }),
          ),
          labels: Type.Optional(
            Type.Record(
              Type.String(),
              Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
              {
                propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                description:
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              },
            ),
          ),
          volumes: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Union([
                  Type.Literal('bucket'),
                  Type.Literal('model'),
                  Type.Literal('dataset'),
                  Type.Literal('space'),
                ]),
                source: Type.String({
                  description:
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                }),
                mountPath: Type.String({
                  pattern: '^\\/.*',
                  description: "Mount path inside the container, e.g. '/data'",
                }),
                revision: Type.Optional(
                  Type.String({ description: "Git revision (only for repos, defaults to 'main')" }),
                ),
                readOnly: Type.Optional(
                  Type.Boolean({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  }),
                ),
              }),
              {
                minItems: 1,
                description:
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              },
            ),
          ),
          expose: Type.Optional(
            Type.Object(
              {
                ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
                portsPublic: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                    maxItems: 20,
                    description: 'Subset of `ports` reachable without any authentication.',
                  }),
                ),
              },
              {
                description:
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              },
            ),
          ),
          ssh: Type.Optional(
            Type.Object(
              { enabled: Type.Optional(Type.Boolean({ default: false })) },
              {
                description:
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              },
            ),
          ),
          network: Type.Optional(
            Type.Object(
              {
                group: Type.String({
                  pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                  maxLength: 46,
                  description: "Group name, scoped to the job's owner and resource group.",
                }),
                aliases: Type.Optional(
                  Type.Array(
                    Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                    {
                      maxItems: 20,
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      default: [],
                    },
                  ),
                ),
              },
              {
                description:
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              },
            ),
          ),
          resourceGroupId: Type.Optional(
            Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/count',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        stage: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('COMPLETED'),
              Type.Literal('CANCELED'),
              Type.Literal('ERROR'),
              Type.Literal('DELETED'),
              Type.Literal('RUNNING'),
              Type.Literal('SCHEDULING'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('COMPLETED'),
                Type.Literal('CANCELED'),
                Type.Literal('ERROR'),
                Type.Literal('DELETED'),
                Type.Literal('RUNNING'),
                Type.Literal('SCHEDULING'),
              ]),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/logs',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tail: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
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
    '/api/jobs/:namespace/:jobId/metrics',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/events',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/cancel',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/duplicate',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/labels',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Record(
          Type.String(),
          Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
          {
            propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
            description: 'The new labels to set on the job. Replaces all existing labels.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/expose',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
        portsPublic: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
            maxItems: 20,
            description: 'Subset of `ports` reachable without any authentication.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        label: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$',
            description:
              "Filter scheduled jobs by label. Format: 'key=value' (e.g., 'environment=production').",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        jobSpec: Type.Union([
          Type.Object({
            spaceId: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
            dockerImage: Type.Optional(Type.String()),
            arguments: Type.Optional(Type.Array(Type.String())),
            command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
            environment: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                default: {},
              }),
            ),
            secrets: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
              }),
            ),
            flavor: Type.Union([
              Type.Literal('cpu-basic'),
              Type.Literal('cpu-upgrade'),
              Type.Literal('cpu-performance'),
              Type.Literal('cpu-xl'),
              Type.Literal('sprx8'),
              Type.Literal('zero-a10g'),
              Type.Literal('t4-small'),
              Type.Literal('t4-medium'),
              Type.Literal('l4x1'),
              Type.Literal('l4x4'),
              Type.Literal('l40sx1'),
              Type.Literal('l40sx4'),
              Type.Literal('l40sx8'),
              Type.Literal('a10g-small'),
              Type.Literal('a10g-large'),
              Type.Literal('a10g-largex2'),
              Type.Literal('a10g-largex4'),
              Type.Literal('a100-large'),
              Type.Literal('a100x4'),
              Type.Literal('a100x8'),
              Type.Literal('h200'),
              Type.Literal('h200x2'),
              Type.Literal('h200x4'),
              Type.Literal('h200x8'),
              Type.Literal('rtx-pro-6000'),
              Type.Literal('rtx-pro-6000x2'),
              Type.Literal('rtx-pro-6000x4'),
              Type.Literal('rtx-pro-6000x8'),
              Type.Literal('inf2x6'),
            ]),
            arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
            timeoutSeconds: Type.Optional(
              Type.Union(
                [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                { default: null },
              ),
            ),
            schedulingTimeoutSeconds: Type.Optional(
              Type.Integer({
                minimum: 5,
                maximum: 86400,
                description:
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              }),
            ),
            attempts: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                description:
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                default: 1,
              }),
            ),
            labels: Type.Optional(
              Type.Record(
                Type.String(),
                Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                },
              ),
            ),
            volumes: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Union([
                    Type.Literal('bucket'),
                    Type.Literal('model'),
                    Type.Literal('dataset'),
                    Type.Literal('space'),
                  ]),
                  source: Type.String({
                    description:
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  }),
                  mountPath: Type.String({
                    pattern: '^\\/.*',
                    description: "Mount path inside the container, e.g. '/data'",
                  }),
                  revision: Type.Optional(
                    Type.String({
                      description: "Git revision (only for repos, defaults to 'main')",
                    }),
                  ),
                  readOnly: Type.Optional(
                    Type.Boolean({
                      description: 'Read-only mount (true for repos, false default for buckets)',
                    }),
                  ),
                  path: Type.Optional(
                    Type.String({
                      description:
                        "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                    }),
                  ),
                }),
                {
                  minItems: 1,
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                },
              ),
            ),
            expose: Type.Optional(
              Type.Object(
                {
                  ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
                  portsPublic: Type.Optional(
                    Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                      description: 'Subset of `ports` reachable without any authentication.',
                    }),
                  ),
                },
                {
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                },
              ),
            ),
            ssh: Type.Optional(
              Type.Object(
                { enabled: Type.Optional(Type.Boolean({ default: false })) },
                {
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                },
              ),
            ),
            network: Type.Optional(
              Type.Object(
                {
                  group: Type.String({
                    pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                    maxLength: 46,
                    description: "Group name, scoped to the job's owner and resource group.",
                  }),
                  aliases: Type.Optional(
                    Type.Array(
                      Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                      {
                        maxItems: 20,
                        description:
                          'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                        default: [],
                      },
                    ),
                  ),
                },
                {
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                },
              ),
            ),
            resourceGroupId: Type.Optional(
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            ),
          }),
          Type.Object({
            spaceId: Type.Optional(Type.String()),
            dockerImage: Type.Intersect([Type.String(), Type.String({ minLength: 1 })]),
            arguments: Type.Optional(Type.Array(Type.String())),
            command: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { minItems: 1 })),
            environment: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]+$' }),
                default: {},
              }),
            ),
            secrets: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                propertyNames: Type.String({ pattern: '^[a-zA-Z][_a-zA-Z0-9]*$' }),
              }),
            ),
            flavor: Type.Union([
              Type.Literal('cpu-basic'),
              Type.Literal('cpu-upgrade'),
              Type.Literal('cpu-performance'),
              Type.Literal('cpu-xl'),
              Type.Literal('sprx8'),
              Type.Literal('zero-a10g'),
              Type.Literal('t4-small'),
              Type.Literal('t4-medium'),
              Type.Literal('l4x1'),
              Type.Literal('l4x4'),
              Type.Literal('l40sx1'),
              Type.Literal('l40sx4'),
              Type.Literal('l40sx8'),
              Type.Literal('a10g-small'),
              Type.Literal('a10g-large'),
              Type.Literal('a10g-largex2'),
              Type.Literal('a10g-largex4'),
              Type.Literal('a100-large'),
              Type.Literal('a100x4'),
              Type.Literal('a100x8'),
              Type.Literal('h200'),
              Type.Literal('h200x2'),
              Type.Literal('h200x4'),
              Type.Literal('h200x8'),
              Type.Literal('rtx-pro-6000'),
              Type.Literal('rtx-pro-6000x2'),
              Type.Literal('rtx-pro-6000x4'),
              Type.Literal('rtx-pro-6000x8'),
              Type.Literal('inf2x6'),
            ]),
            arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
            timeoutSeconds: Type.Optional(
              Type.Union(
                [Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }), Type.Null()],
                { default: null },
              ),
            ),
            schedulingTimeoutSeconds: Type.Optional(
              Type.Integer({
                minimum: 5,
                maximum: 86400,
                description:
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              }),
            ),
            attempts: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                description:
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                default: 1,
              }),
            ),
            labels: Type.Optional(
              Type.Record(
                Type.String(),
                Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
                {
                  propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                },
              ),
            ),
            volumes: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Union([
                    Type.Literal('bucket'),
                    Type.Literal('model'),
                    Type.Literal('dataset'),
                    Type.Literal('space'),
                  ]),
                  source: Type.String({
                    description:
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  }),
                  mountPath: Type.String({
                    pattern: '^\\/.*',
                    description: "Mount path inside the container, e.g. '/data'",
                  }),
                  revision: Type.Optional(
                    Type.String({
                      description: "Git revision (only for repos, defaults to 'main')",
                    }),
                  ),
                  readOnly: Type.Optional(
                    Type.Boolean({
                      description: 'Read-only mount (true for repos, false default for buckets)',
                    }),
                  ),
                  path: Type.Optional(
                    Type.String({
                      description:
                        "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                    }),
                  ),
                }),
                {
                  minItems: 1,
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                },
              ),
            ),
            expose: Type.Optional(
              Type.Object(
                {
                  ports: Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
                  portsPublic: Type.Optional(
                    Type.Array(Type.Integer({ minimum: 1, maximum: 65535 }), {
                      maxItems: 20,
                      description: 'Subset of `ports` reachable without any authentication.',
                    }),
                  ),
                },
                {
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                },
              ),
            ),
            ssh: Type.Optional(
              Type.Object(
                { enabled: Type.Optional(Type.Boolean({ default: false })) },
                {
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                },
              ),
            ),
            network: Type.Optional(
              Type.Object(
                {
                  group: Type.String({
                    pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
                    maxLength: 46,
                    description: "Group name, scoped to the job's owner and resource group.",
                  }),
                  aliases: Type.Optional(
                    Type.Array(
                      Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
                      {
                        maxItems: 20,
                        description:
                          'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                        default: [],
                      },
                    ),
                  ),
                },
                {
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                },
              ),
            ),
            resourceGroupId: Type.Optional(
              Type.String({ pattern: '^[0-9a-fA-F]{24}$', minLength: 24, maxLength: 24 }),
            ),
          }),
        ]),
        schedule: Type.String({
          pattern:
            '^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\\d+,)+\\d+|((\\*|\\d+)(\\/|-)\\d+)|\\d+|\\*) ?){5,7}))$',
          description: "CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday).",
        }),
        suspend: Type.Optional(
          Type.Boolean({
            description: 'Whether the scheduled job is suspended (paused)',
            default: false,
          }),
        ),
        concurrency: Type.Optional(
          Type.Boolean({
            description: 'Whether multiple instances of this job can run concurrently',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace/:jobId',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scheduled-jobs/:namespace/:jobId',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/suspend',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/resume',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/run',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/schedule',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schedule: Type.String({
          pattern:
            '^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\\d+,)+\\d+|((\\*|\\d+)(\\/|-)\\d+)|\\d+|\\*) ?){5,7}))$',
          description: "CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday).",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scheduled-jobs/:namespace/:jobId/labels',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Record(
          Type.String(),
          Type.String({ pattern: '^[a-zA-Z0-9_-]*$', maxLength: 100 }),
          {
            propertyNames: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', maxLength: 100 }),
            description: 'The new labels to set on the job. Replaces all existing labels.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/partners/:provider/models',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('openrouter'),
          Type.Literal('deepinfra'),
          Type.Literal('hf-inference'),
          Type.Literal('fal-ai'),
          Type.Literal('replicate'),
          Type.Literal('wavespeed'),
        ]),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          type: Type.Optional(Type.Literal('single-model', { default: 'single-model' })),
          hfModel: Type.String({ maxLength: 96 }),
          providerModel: Type.String({ maxLength: 128 }),
          status: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('staging'), Type.Literal('error')], {
              default: 'staging',
            }),
          ),
          task: Type.Union([
            Type.Literal('conversational'),
            Type.Literal('text-classification'),
            Type.Literal('token-classification'),
            Type.Literal('table-question-answering'),
            Type.Literal('question-answering'),
            Type.Literal('zero-shot-classification'),
            Type.Literal('translation'),
            Type.Literal('summarization'),
            Type.Literal('feature-extraction'),
            Type.Literal('text-generation'),
            Type.Literal('fill-mask'),
            Type.Literal('sentence-similarity'),
            Type.Literal('text-to-speech'),
            Type.Literal('text-to-audio'),
            Type.Literal('automatic-speech-recognition'),
            Type.Literal('audio-to-audio'),
            Type.Literal('audio-classification'),
            Type.Literal('audio-text-to-text'),
            Type.Literal('voice-activity-detection'),
            Type.Literal('depth-estimation'),
            Type.Literal('image-classification'),
            Type.Literal('object-detection'),
            Type.Literal('image-segmentation'),
            Type.Literal('text-to-image'),
            Type.Literal('image-to-text'),
            Type.Literal('image-to-image'),
            Type.Literal('image-to-video'),
            Type.Literal('unconditional-image-generation'),
            Type.Literal('video-classification'),
            Type.Literal('reinforcement-learning'),
            Type.Literal('robotics'),
            Type.Literal('tabular-classification'),
            Type.Literal('tabular-regression'),
            Type.Literal('tabular-to-text'),
            Type.Literal('table-to-text'),
            Type.Literal('multiple-choice'),
            Type.Literal('text-ranking'),
            Type.Literal('text-retrieval'),
            Type.Literal('time-series-forecasting'),
            Type.Literal('text-to-video'),
            Type.Literal('image-text-to-text'),
            Type.Literal('image-text-to-image'),
            Type.Literal('image-text-to-video'),
            Type.Literal('visual-question-answering'),
            Type.Literal('document-question-answering'),
            Type.Literal('zero-shot-image-classification'),
            Type.Literal('graph-ml'),
            Type.Literal('mask-generation'),
            Type.Literal('zero-shot-object-detection'),
            Type.Literal('text-to-3d'),
            Type.Literal('image-to-3d'),
            Type.Literal('image-feature-extraction'),
            Type.Literal('video-text-to-text'),
            Type.Literal('keypoint-detection'),
            Type.Literal('visual-document-retrieval'),
            Type.Literal('any-to-any'),
            Type.Literal('video-to-video'),
          ]),
        }),
        Type.Object({
          type: Type.Literal('tag-filter'),
          providerModel: Type.String({ maxLength: 128 }),
          status: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('staging'), Type.Literal('error')], {
              default: 'staging',
            }),
          ),
          task: Type.Union([
            Type.Literal('conversational'),
            Type.Literal('text-classification'),
            Type.Literal('token-classification'),
            Type.Literal('table-question-answering'),
            Type.Literal('question-answering'),
            Type.Literal('zero-shot-classification'),
            Type.Literal('translation'),
            Type.Literal('summarization'),
            Type.Literal('feature-extraction'),
            Type.Literal('text-generation'),
            Type.Literal('fill-mask'),
            Type.Literal('sentence-similarity'),
            Type.Literal('text-to-speech'),
            Type.Literal('text-to-audio'),
            Type.Literal('automatic-speech-recognition'),
            Type.Literal('audio-to-audio'),
            Type.Literal('audio-classification'),
            Type.Literal('audio-text-to-text'),
            Type.Literal('voice-activity-detection'),
            Type.Literal('depth-estimation'),
            Type.Literal('image-classification'),
            Type.Literal('object-detection'),
            Type.Literal('image-segmentation'),
            Type.Literal('text-to-image'),
            Type.Literal('image-to-text'),
            Type.Literal('image-to-image'),
            Type.Literal('image-to-video'),
            Type.Literal('unconditional-image-generation'),
            Type.Literal('video-classification'),
            Type.Literal('reinforcement-learning'),
            Type.Literal('robotics'),
            Type.Literal('tabular-classification'),
            Type.Literal('tabular-regression'),
            Type.Literal('tabular-to-text'),
            Type.Literal('table-to-text'),
            Type.Literal('multiple-choice'),
            Type.Literal('text-ranking'),
            Type.Literal('text-retrieval'),
            Type.Literal('time-series-forecasting'),
            Type.Literal('text-to-video'),
            Type.Literal('image-text-to-text'),
            Type.Literal('image-text-to-image'),
            Type.Literal('image-text-to-video'),
            Type.Literal('visual-question-answering'),
            Type.Literal('document-question-answering'),
            Type.Literal('zero-shot-image-classification'),
            Type.Literal('graph-ml'),
            Type.Literal('mask-generation'),
            Type.Literal('zero-shot-object-detection'),
            Type.Literal('text-to-3d'),
            Type.Literal('image-to-3d'),
            Type.Literal('image-feature-extraction'),
            Type.Literal('video-text-to-text'),
            Type.Literal('keypoint-detection'),
            Type.Literal('visual-document-retrieval'),
            Type.Literal('any-to-any'),
            Type.Literal('video-to-video'),
          ]),
          tags: Type.Array(Type.String({ maxLength: 128 }), { minItems: 1, maxItems: 10 }),
          adapterType: Type.Literal('lora'),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/partners/:provider/models/:mappingId/status',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('openrouter'),
          Type.Literal('deepinfra'),
          Type.Literal('hf-inference'),
          Type.Literal('fal-ai'),
          Type.Literal('replicate'),
          Type.Literal('wavespeed'),
        ]),
        mappingId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([Type.Literal('live'), Type.Literal('staging'), Type.Literal('error')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
