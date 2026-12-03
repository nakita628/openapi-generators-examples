import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RepoIdSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/notifications',
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        readStatus: v.optional(v.picklist(['all', 'unread']), 'all'),
        repoType: v.optional(
          v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
        ),
        repoName: v.optional(v.string()),
        postAuthor: v.optional(v.string()),
        paperId: v.optional(v.string()),
        articleId: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
        mention: v.optional(v.picklist(['all', 'participating', 'mentions']), 'all'),
        lastUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications',
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        readStatus: v.optional(v.picklist(['all', 'unread']), 'all'),
        repoType: v.optional(
          v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
        ),
        repoName: v.optional(v.string()),
        postAuthor: v.optional(v.string()),
        paperId: v.optional(v.string()),
        articleId: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
        mention: v.optional(v.picklist(['all', 'participating', 'mentions']), 'all'),
        lastUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        applyToAll: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          discussionIds: v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
            v.minLength(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mark-as-read',
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        readStatus: v.optional(v.picklist(['all', 'unread']), 'all'),
        repoType: v.optional(
          v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
        ),
        repoName: v.optional(v.string()),
        postAuthor: v.optional(v.string()),
        paperId: v.optional(v.string()),
        articleId: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
        mention: v.optional(v.picklist(['all', 'participating', 'mentions']), 'all'),
        lastUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        applyToAll: v.optional(v.string()),
      }),
    ),
    sValidator(
      'json',
      v.object({
        discussionIds: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
        ),
        read: v.optional(v.boolean(), true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/credentials/revoke',
    sValidator(
      'json',
      v.object({
        credentials: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                v.object({
                  accessKeyId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                  secretAccessKey: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                }),
              ]),
            ),
            v.minLength(1),
            v.maxLength(1000),
          ),
          v.description(
            'Raw access token values, OAuth access or refresh tokens, or S3 credentials (access key ID and secret) to invalidate, at most 1000.',
          ),
          v.metadata({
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
          }),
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
      v.object({
        notifications: v.partial(
          v.object({
            announcements: v.boolean(),
            arxiv_paper_activity: v.boolean(),
            content_access_policy_request: v.boolean(),
            daily_papers_digest: v.boolean(),
            discussions_participating: v.boolean(),
            discussions_watched: v.boolean(),
            gated_user_access_request: v.boolean(),
            inference_endpoint_status: v.boolean(),
            job_status: v.boolean(),
            launch_autonlp: v.boolean(),
            launch_spaces: v.boolean(),
            launch_prepaid_credits: v.boolean(),
            launch_training_cluster: v.boolean(),
            org_request: v.boolean(),
            org_suggestions: v.boolean(),
            org_verified_suggestions: v.boolean(),
            org_suggestions_to_create: v.boolean(),
            posts_participating: v.boolean(),
            user_follows: v.boolean(),
            secret_detected: v.boolean(),
            web_discussions_participating: v.boolean(),
            web_discussions_watched: v.boolean(),
            web_posts_participating: v.boolean(),
            product_updates_after: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            api_inference_sunset: v.boolean(),
            locked_out: v.boolean(),
            repo_release: v.boolean(),
          }),
        ),
        prepaidAmount: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(24)),
            v.description('To be provided when enabling launch_prepaid_credits'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/settings/watch',
    sValidator(
      'json',
      v.object({
        delete: v.optional(
          v.array(v.object({ id: v.string(), type: v.picklist(['org', 'user', 'repo']) })),
          [],
        ),
        add: v.optional(
          v.array(v.object({ id: v.string(), type: v.picklist(['org', 'user', 'repo']) })),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/webhooks',
    sValidator(
      'json',
      v.object({
        watched: v.pipe(
          v.array(
            v.object({
              type: v.picklist([
                'dataset',
                'model',
                'space',
                'bucket',
                'kernel',
                'container',
                'user',
                'org',
              ]),
              name: v.string(),
            }),
          ),
          v.minLength(1),
        ),
        url: v.optional(v.pipe(v.string(), v.url())),
        job: v.optional(
          v.union([
            v.object({
              spaceId: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
              dockerImage: v.optional(v.string()),
              arguments: v.optional(v.array(v.string())),
              command: v.optional(
                v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
              ),
              environment: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                    ),
                  ),
                ),
                {},
              ),
              secrets: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                    ),
                  ),
                ),
              ),
              flavor: v.picklist([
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
              ]),
              arch: v.optional(v.picklist(['amd64', 'arm64'])),
              timeoutSeconds: v.optional(
                v.union([
                  v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                  v.null(),
                ]),
                null,
              ),
              schedulingTimeoutSeconds: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                  v.description(
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                  ),
                ),
              ),
              attempts: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                  1,
                ),
                v.description(
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                ),
              ),
              labels: v.optional(
                v.pipe(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                    ),
                    v.check((input) =>
                      Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                    ),
                  ),
                  v.description(
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  ),
                ),
              ),
              volumes: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                        source: v.pipe(
                          v.string(),
                          v.description(
                            "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                          ),
                        ),
                        mountPath: v.pipe(
                          v.pipe(v.string(), v.regex(/^\/.*/)),
                          v.description("Mount path inside the container, e.g. '/data'"),
                        ),
                        revision: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Git revision (only for repos, defaults to 'main')"),
                          ),
                        ),
                        readOnly: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Read-only mount (true for repos, false default for buckets)',
                            ),
                          ),
                        ),
                        path: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  ),
                ),
              ),
              expose: v.optional(
                v.pipe(
                  v.object({
                    ports: v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    portsPublic: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          ),
                          v.maxLength(20),
                        ),
                        v.description('Subset of `ports` reachable without any authentication.'),
                      ),
                    ),
                  }),
                  v.description(
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  ),
                ),
              ),
              ssh: v.optional(
                v.pipe(
                  v.object({ enabled: v.optional(v.boolean(), false) }),
                  v.description(
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  ),
                ),
              ),
              network: v.optional(
                v.pipe(
                  v.object({
                    group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                        v.maxCodePoints(46),
                      ),
                      v.description("Group name, scoped to the job's owner and resource group."),
                    ),
                    aliases: v.pipe(
                      v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                              v.maxCodePoints(34),
                            ),
                          ),
                          v.maxLength(20),
                        ),
                        [],
                      ),
                      v.description(
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      ),
                    ),
                  }),
                  v.description(
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  ),
                ),
              ),
              resourceGroupId: v.optional(
                v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              ),
            }),
            v.object({
              spaceId: v.optional(v.string()),
              dockerImage: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
              arguments: v.optional(v.array(v.string())),
              command: v.optional(
                v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
              ),
              environment: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                    ),
                  ),
                ),
                {},
              ),
              secrets: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                    ),
                  ),
                ),
              ),
              flavor: v.picklist([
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
              ]),
              arch: v.optional(v.picklist(['amd64', 'arm64'])),
              timeoutSeconds: v.optional(
                v.union([
                  v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                  v.null(),
                ]),
                null,
              ),
              schedulingTimeoutSeconds: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                  v.description(
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                  ),
                ),
              ),
              attempts: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                  1,
                ),
                v.description(
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                ),
              ),
              labels: v.optional(
                v.pipe(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                    ),
                    v.check((input) =>
                      Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                    ),
                  ),
                  v.description(
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  ),
                ),
              ),
              volumes: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                        source: v.pipe(
                          v.string(),
                          v.description(
                            "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                          ),
                        ),
                        mountPath: v.pipe(
                          v.pipe(v.string(), v.regex(/^\/.*/)),
                          v.description("Mount path inside the container, e.g. '/data'"),
                        ),
                        revision: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Git revision (only for repos, defaults to 'main')"),
                          ),
                        ),
                        readOnly: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Read-only mount (true for repos, false default for buckets)',
                            ),
                          ),
                        ),
                        path: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  ),
                ),
              ),
              expose: v.optional(
                v.pipe(
                  v.object({
                    ports: v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    portsPublic: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          ),
                          v.maxLength(20),
                        ),
                        v.description('Subset of `ports` reachable without any authentication.'),
                      ),
                    ),
                  }),
                  v.description(
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  ),
                ),
              ),
              ssh: v.optional(
                v.pipe(
                  v.object({ enabled: v.optional(v.boolean(), false) }),
                  v.description(
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  ),
                ),
              ),
              network: v.optional(
                v.pipe(
                  v.object({
                    group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                        v.maxCodePoints(46),
                      ),
                      v.description("Group name, scoped to the job's owner and resource group."),
                    ),
                    aliases: v.pipe(
                      v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                              v.maxCodePoints(34),
                            ),
                          ),
                          v.maxLength(20),
                        ),
                        [],
                      ),
                      v.description(
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      ),
                    ),
                  }),
                  v.description(
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  ),
                ),
              ),
              resourceGroupId: v.optional(
                v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              ),
            }),
          ]),
        ),
        jobSourceId: v.optional(v.string()),
        secrets: v.optional(
          v.pipe(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              ),
            ),
            v.description(
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
            ),
          ),
        ),
        domains: v.pipe(v.array(v.picklist(['repo', 'discussion'])), v.minLength(1)),
        secret: v.optional(v.pipe(v.string(), v.regex(/^[\x20-\x7F]*$/))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator(
      'json',
      v.object({
        watched: v.pipe(
          v.array(
            v.object({
              type: v.picklist([
                'dataset',
                'model',
                'space',
                'bucket',
                'kernel',
                'container',
                'user',
                'org',
              ]),
              name: v.string(),
            }),
          ),
          v.minLength(1),
        ),
        url: v.optional(v.pipe(v.string(), v.url())),
        job: v.optional(
          v.union([
            v.object({
              spaceId: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
              dockerImage: v.optional(v.string()),
              arguments: v.optional(v.array(v.string())),
              command: v.optional(
                v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
              ),
              environment: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                    ),
                  ),
                ),
                {},
              ),
              secrets: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                    ),
                  ),
                ),
              ),
              flavor: v.picklist([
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
              ]),
              arch: v.optional(v.picklist(['amd64', 'arm64'])),
              timeoutSeconds: v.optional(
                v.union([
                  v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                  v.null(),
                ]),
                null,
              ),
              schedulingTimeoutSeconds: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                  v.description(
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                  ),
                ),
              ),
              attempts: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                  1,
                ),
                v.description(
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                ),
              ),
              labels: v.optional(
                v.pipe(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                    ),
                    v.check((input) =>
                      Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                    ),
                  ),
                  v.description(
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  ),
                ),
              ),
              volumes: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                        source: v.pipe(
                          v.string(),
                          v.description(
                            "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                          ),
                        ),
                        mountPath: v.pipe(
                          v.pipe(v.string(), v.regex(/^\/.*/)),
                          v.description("Mount path inside the container, e.g. '/data'"),
                        ),
                        revision: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Git revision (only for repos, defaults to 'main')"),
                          ),
                        ),
                        readOnly: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Read-only mount (true for repos, false default for buckets)',
                            ),
                          ),
                        ),
                        path: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  ),
                ),
              ),
              expose: v.optional(
                v.pipe(
                  v.object({
                    ports: v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    portsPublic: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          ),
                          v.maxLength(20),
                        ),
                        v.description('Subset of `ports` reachable without any authentication.'),
                      ),
                    ),
                  }),
                  v.description(
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  ),
                ),
              ),
              ssh: v.optional(
                v.pipe(
                  v.object({ enabled: v.optional(v.boolean(), false) }),
                  v.description(
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  ),
                ),
              ),
              network: v.optional(
                v.pipe(
                  v.object({
                    group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                        v.maxCodePoints(46),
                      ),
                      v.description("Group name, scoped to the job's owner and resource group."),
                    ),
                    aliases: v.pipe(
                      v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                              v.maxCodePoints(34),
                            ),
                          ),
                          v.maxLength(20),
                        ),
                        [],
                      ),
                      v.description(
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      ),
                    ),
                  }),
                  v.description(
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  ),
                ),
              ),
              resourceGroupId: v.optional(
                v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              ),
            }),
            v.object({
              spaceId: v.optional(v.string()),
              dockerImage: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
              arguments: v.optional(v.array(v.string())),
              command: v.optional(
                v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
              ),
              environment: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                    ),
                  ),
                ),
                {},
              ),
              secrets: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.check((input) =>
                    Object.keys(input).every((key) =>
                      new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                    ),
                  ),
                ),
              ),
              flavor: v.picklist([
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
              ]),
              arch: v.optional(v.picklist(['amd64', 'arm64'])),
              timeoutSeconds: v.optional(
                v.union([
                  v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                  v.null(),
                ]),
                null,
              ),
              schedulingTimeoutSeconds: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                  v.description(
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                  ),
                ),
              ),
              attempts: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                  1,
                ),
                v.description(
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                ),
              ),
              labels: v.optional(
                v.pipe(
                  v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                    ),
                    v.check((input) =>
                      Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                    ),
                  ),
                  v.description(
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                  ),
                ),
              ),
              volumes: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                        source: v.pipe(
                          v.string(),
                          v.description(
                            "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                          ),
                        ),
                        mountPath: v.pipe(
                          v.pipe(v.string(), v.regex(/^\/.*/)),
                          v.description("Mount path inside the container, e.g. '/data'"),
                        ),
                        revision: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Git revision (only for repos, defaults to 'main')"),
                          ),
                        ),
                        readOnly: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Read-only mount (true for repos, false default for buckets)',
                            ),
                          ),
                        ),
                        path: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                  ),
                ),
              ),
              expose: v.optional(
                v.pipe(
                  v.object({
                    ports: v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    portsPublic: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
                          ),
                          v.maxLength(20),
                        ),
                        v.description('Subset of `ports` reachable without any authentication.'),
                      ),
                    ),
                  }),
                  v.description(
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                  ),
                ),
              ),
              ssh: v.optional(
                v.pipe(
                  v.object({ enabled: v.optional(v.boolean(), false) }),
                  v.description(
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                  ),
                ),
              ),
              network: v.optional(
                v.pipe(
                  v.object({
                    group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                        v.maxCodePoints(46),
                      ),
                      v.description("Group name, scoped to the job's owner and resource group."),
                    ),
                    aliases: v.pipe(
                      v.optional(
                        v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                              v.maxCodePoints(34),
                            ),
                          ),
                          v.maxLength(20),
                        ),
                        [],
                      ),
                      v.description(
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                      ),
                    ),
                  }),
                  v.description(
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                  ),
                ),
              ),
              resourceGroupId: v.optional(
                v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              ),
            }),
          ]),
        ),
        jobSourceId: v.optional(v.string()),
        secrets: v.optional(
          v.pipe(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              ),
            ),
            v.description(
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
            ),
          ),
        ),
        domains: v.pipe(v.array(v.picklist(['repo', 'discussion'])), v.minLength(1)),
        secret: v.optional(v.pipe(v.string(), v.regex(/^[\x20-\x7F]*$/))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/:action',
    sValidator(
      'param',
      v.object({ webhookId: v.string(), action: v.picklist(['enable', 'disable']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/replay/:logId',
    sValidator('param', v.object({ webhookId: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/papers/claim',
    sValidator(
      'json',
      v.object({
        paperId: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}\.\d{4,5}$/)),
          v.description('ArXiv paper identifier being claimed.'),
        ),
        claimAuthorId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          v.description('Author entry on the paper being claimed.'),
        ),
        targetUserId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description('HF user who should receive the claim.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers',
    sValidator(
      'json',
      v.pipe(
        v.record(
          v.string(),
          v.object({
            enabled: v.boolean(),
            position: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
          }),
        ),
        v.check((input) =>
          Object.keys(input).every((key) =>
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers/api-key',
    sValidator(
      'json',
      v.object({
        provider: v.picklist(['fal-ai', 'replicate', 'wavespeed']),
        apiKey: v.pipe(v.string(), v.maxCodePoints(1024)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/default-billing-entity',
    sValidator(
      'json',
      v.partial(
        v.object({ orgId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/usage-limits',
    sValidator(
      'json',
      v.object({
        spendingLimitCents: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200000)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/repositories',
    sValidator(
      'query',
      v.object({
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter repositories by name (case-insensitive substring match)'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.description('Filter by repository type'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('Max number of repositories to return'),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['storage', 'updatedAt']), 'storage'),
          v.description('Sort field (default: storage)'),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction (default: desc)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description('Pagination cursor from the `Link` header'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        q: v.pipe(
          v.optional(v.string(), '-status:revoked'),
          v.description(
            'Filter on `owner:`, `role:`, `status:` and `token:` (last 4 characters), negatable with `-`. Pass `status:all` to include revoked tokens.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        enforceFineGrained: v.boolean(),
        requiresApproval: v.optional(v.boolean()),
        requiresRepoScope: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/approve',
    sValidator('param', v.object({ name: v.string(), tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/deny',
    sValidator('param', v.object({ name: v.string(), tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/revoke',
    sValidator('param', v.object({ name: v.string(), tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/repositories',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter repositories by name (case-insensitive substring match)'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.description('Filter by repository type'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('Max number of repositories to return'),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['storage', 'updatedAt']), 'storage'),
          v.description('Sort field (default: storage)'),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction (default: desc)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/settings/sso/credentials',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.object({ clientSecret: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)) }),
          v.description('OIDC client secret'),
        ),
        v.pipe(
          v.object({ x509Cert: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)) }),
          v.description('SAML IdP x509 certificate'),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/audit-log/export',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.pipe(
            v.string(),
            v.metadata({ examples: ['author:huggingface', 'ip:127.0.0.0', 'type:repo.create'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          description: v.pipe(v.string(), v.maxCodePoints(500)),
          spendLimits: v.partial(
            v.object({
              total: v.union([
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              inferenceProviders: v.union([
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              spaces: v.union([
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              jobs: v.union([
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              endpoints: v.union([
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          autoJoin: v.union([
            v.object({
              enabled: v.union([v.literal(true), v.literal('true')]),
              role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              scope: v.optional(v.picklist(['all', 'read_plus'])),
            }),
            v.object({ enabled: v.union([v.literal(false), v.literal('false')]) }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    sValidator(
      'json',
      v.object({
        users: v.pipe(
          v.array(
            v.union([
              v.object({
                name: v.string(),
                role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              }),
              v.object({
                user: v.string(),
                role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              }),
            ]),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    sValidator(
      'json',
      v.object({
        username: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/),
            v.minCodePoints(2),
            v.maxCodePoints(42),
          ),
          v.description('Username of an existing Hugging Face user'),
        ),
        role: v.pipe(
          v.picklist(['read', 'write']),
          v.description('Role the invitee gets inside the resource group'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    sValidator('param', v.object({ name: v.string(), resourceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    sValidator(
      'param',
      v.object({ name: v.string(), resourceGroupId: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    sValidator(
      'param',
      v.object({ name: v.string(), resourceGroupId: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator(
      'param',
      v.object({ name: v.string(), resourceGroupId: v.string(), username: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator(
      'param',
      v.object({ name: v.string(), resourceGroupId: v.string(), username: v.string() }),
    ),
    sValidator(
      'json',
      v.union([
        v.object({
          role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
        }),
        v.pipe(
          v.object({ resetToScimRole: v.literal(true) }),
          v.description('Reset the role to the one mapped from SCIM groups'),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        users: v.optional(
          v.array(
            v.object({
              user: v.string(),
              role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
            }),
          ),
          [],
        ),
        repos: v.optional(v.array(RepoIdSchema), []),
        autoJoin: v.optional(
          v.union([
            v.object({
              enabled: v.literal(true),
              role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              scope: v.optional(v.picklist(['all', 'read_plus'])),
            }),
            v.object({ enabled: v.literal(false) }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          minRoleToCreate: v.pipe(
            v.picklist(['admin', 'write', 'contributor', 'read']),
            v.description('Minimum organization role required to create a resource group'),
          ),
          allowExternalInvites: v.pipe(
            v.union([v.string(), v.boolean()]),
            v.description(
              'Whether resource group admins may invite users from outside the organization',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          enforceAuth: v.boolean(),
          enforceIpRestriction: v.boolean(),
          highRateLimits: v.boolean(),
          ipRanges: v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
                v.regex(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
              ),
              v.pipe(
                v.string(),
                v.regex(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
                v.regex(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
              ),
            ]),
          ),
          blockedContents: v.array(
            v.object({
              resource: v.union([
                v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
                v.literal('*'),
              ]),
              scope: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          allowedContents: v.array(
            v.object({
              resource: v.union([
                v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
                v.literal('*'),
              ]),
              scope: v.pipe(v.string(), v.minCodePoints(1)),
            }),
          ),
          keepReposMetadataVisible: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Display name for the service account'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Optional description of what this service account is used for'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', v.object({ name: v.string(), serviceAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', v.object({ name: v.string(), serviceAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    sValidator('param', v.object({ name: v.string(), serviceAccountId: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)), 'API Token'),
          v.description('Display name for the token'),
        ),
        permissions: v.pipe(
          v.optional(
            v.array(
              v.picklist([
                'repo.content.read',
                'repo.contribute.write',
                'repo.write',
                'inference.serverless.write',
                'inference.endpoints.infer.write',
                'inference.endpoints.write',
                'org.read',
                'org.write',
                'collection.read',
                'collection.write',
                'resourceGroup.write',
                'job.write',
                'org.serviceAccounts.read',
                'org.serviceAccounts.write',
                'org.auditLog.write',
              ]),
            ),
            [],
          ),
          v.description('Org-wide permissions for this token'),
        ),
        repoIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
            v.description(
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
            ),
          ),
        ),
        repoPermissions: v.pipe(
          v.optional(v.array(v.picklist(['repo.content.read', 'repo.write'])), []),
          v.description('Permissions granted on the selected `repoIds`.'),
        ),
        resourceGroupIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
            v.description(
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
            ),
          ),
        ),
        resourceGroupPermissions: v.pipe(
          v.optional(v.array(v.picklist(['repo.content.read', 'repo.write'])), []),
          v.description(
            'Permissions granted on the repositories of the selected `resourceGroupIds`.',
          ),
        ),
        userPermissions: v.pipe(
          v.optional(v.array(v.literal('user.gated-repos-requests.write')), []),
          v.description('Permissions on the service account itself.'),
        ),
        endpointPatterns: v.pipe(
          v.optional(
            v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^[^.?()\]\\[{}]+$/), v.maxCodePoints(256))),
              v.maxLength(20),
            ),
            [],
          ),
          v.description(
            "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          ),
        ),
        skipNetworkSecurity: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
          ),
        ),
        canReadGatedRepos: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Read contents of gated repos the service account has access to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      v.object({ name: v.string(), serviceAccountId: v.string(), tokenId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      v.object({ name: v.string(), serviceAccountId: v.string(), tokenId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          displayName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('New display name for the token'),
          ),
          permissions: v.pipe(
            v.array(
              v.picklist([
                'repo.content.read',
                'repo.contribute.write',
                'repo.write',
                'inference.serverless.write',
                'inference.endpoints.infer.write',
                'inference.endpoints.write',
                'org.read',
                'org.write',
                'collection.read',
                'collection.write',
                'resourceGroup.write',
                'job.write',
                'org.serviceAccounts.read',
                'org.serviceAccounts.write',
                'org.auditLog.write',
              ]),
            ),
            v.description('Org-wide permissions for this token'),
          ),
          repoIds: v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
            v.description(
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
            ),
          ),
          repoPermissions: v.pipe(
            v.array(v.picklist(['repo.content.read', 'repo.write'])),
            v.description('Permissions granted on the selected `repoIds`.'),
          ),
          resourceGroupIds: v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24))),
            v.description(
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
            ),
          ),
          resourceGroupPermissions: v.pipe(
            v.array(v.picklist(['repo.content.read', 'repo.write'])),
            v.description(
              'Permissions granted on the repositories of the selected `resourceGroupIds`.',
            ),
          ),
          userPermissions: v.pipe(
            v.array(v.literal('user.gated-repos-requests.write')),
            v.description('Permissions on the service account itself.'),
          ),
          endpointPatterns: v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.regex(/^[^.?()\]\\[{}]+$/), v.maxCodePoints(256))),
              v.maxLength(20),
            ),
            v.description(
              "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
            ),
          ),
          skipNetworkSecurity: v.pipe(
            v.boolean(),
            v.description(
              "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
            ),
          ),
          canReadGatedRepos: v.pipe(
            v.boolean(),
            v.description('Read contents of gated repos the service account has access to.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    sValidator(
      'param',
      v.object({ name: v.string(), serviceAccountId: v.string(), tokenId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', v.object({ name: v.string(), serviceAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', v.object({ name: v.string(), serviceAccountId: v.string() })),
    sValidator(
      'json',
      v.object({
        issuerUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
          ),
        ),
        claims: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                v.object({ kind: v.literal('eq'), value: v.string() }),
                v.object({
                  kind: v.literal('prefix'),
                  value: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ]),
              v.description('The claim must equal `value` (`eq`) or start with it (`prefix`).'),
            ),
          ),
          v.description(
            'Claims the OIDC token must match, by claim name. At least one is required.',
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.array(v.picklist(['inference-api', 'request-gated-repos'])),
            v.description(
              'Scopes granted to matching tokens on top of `gated-repos` (read the gated repos the account has access to).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    sValidator(
      'param',
      v.object({ name: v.string(), serviceAccountId: v.string(), publisherId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/avatar',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          redirect: v.pipe(
            v.string(),
            v.description('Redirect to the avatar url instead of returning it'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/members',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        search: v.optional(v.string()),
        email: v.optional(
          v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        includeExternal: v.optional(
          v.pipe(
            v.string(),
            v.description('Include external collaborators. Only honored for org admins.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/role',
    sValidator('param', v.object({ name: v.string(), username: v.string() })),
    sValidator(
      'json',
      v.object({
        role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access']),
        resourceGroups: v.optional(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              role: v.picklist(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/account-type',
    sValidator('param', v.object({ name: v.string(), username: v.string() })),
    sValidator('json', v.object({ accountType: v.picklist(['member', 'external']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ServiceProviderConfig',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ResourceTypes',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas/:schemaId',
    sValidator('param', v.object({ name: v.string(), schemaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        filter: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        ),
        userName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/),
            v.minCodePoints(2),
            v.maxCodePoints(42),
          ),
          v.description(
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          ),
        ),
        emails: v.pipe(
          v.array(
            v.object({
              value: v.pipe(
                v.string(),
                v.email(),
                v.regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
              ),
            }),
          ),
          v.length(1),
        ),
        name: v.object({
          givenName: v.pipe(v.string(), v.minCodePoints(1)),
          familyName: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        active: v.optional(v.boolean(), true),
        externalId: v.pipe(
          v.string(),
          v.description(
            'External ID for the user, it must be unique within the organization and is required for managed users',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        ),
        userName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/),
            v.minCodePoints(2),
            v.maxCodePoints(42),
          ),
          v.description(
            'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          ),
        ),
        emails: v.pipe(
          v.array(
            v.object({
              value: v.pipe(
                v.string(),
                v.email(),
                v.regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
              ),
            }),
          ),
          v.maxLength(1),
        ),
        name: v.object({
          givenName: v.pipe(v.string(), v.minCodePoints(1)),
          familyName: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        active: v.optional(v.boolean(), true),
        externalId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(
            v.array(v.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp')),
            v.minLength(1),
          ),
          v.metadata({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        ),
        Operations: v.array(
          v.object({
            op: v.string(),
            path: v.optional(
              v.picklist([
                'active',
                'externalId',
                'userName',
                'emails[type eq "work"].value',
                'name.givenName',
                'name.familyName',
              ]),
            ),
            value: v.any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        filter: v.optional(v.string(), ''),
        excludedAttributes: v.optional(v.literal('members')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.string()),
        members: v.pipe(
          v.array(
            v.object({ value: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)) }),
          ),
          v.description('Array of SCIM user ids'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator('query', v.partial(v.object({ excludedAttributes: v.literal('members') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.literal('urn:ietf:params:scim:schemas:core:2.0:Group')), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
        ),
        displayName: v.string(),
        externalId: v.optional(v.string()),
        members: v.array(
          v.object({ value: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(
            v.array(v.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp')),
            v.minLength(1),
          ),
          v.metadata({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        ),
        Operations: v.array(
          v.union([
            v.object({
              op: v.string(),
              path: v.string(),
              value: v.optional(v.array(v.object({ value: v.string() }))),
            }),
            v.object({ op: v.string(), path: v.optional(v.string()), value: v.any() }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        filter: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        ),
        userName: v.pipe(
          v.string(),
          v.description('IdP username. Ignored: the user is matched by confirmed email'),
        ),
        emails: v.pipe(
          v.array(
            v.object({
              value: v.pipe(
                v.string(),
                v.email(),
                v.regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
              ),
            }),
          ),
          v.length(1),
        ),
        active: v.optional(v.boolean(), true),
        externalId: v.pipe(
          v.string(),
          v.description(
            'IdP SCIM identifier, used to look the user up. SSO login matches the SAML NameID or OIDC sub separately',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        ),
        active: v.optional(v.boolean(), true),
        externalId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', v.object({ name: v.string(), userId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(
            v.array(v.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp')),
            v.minLength(1),
          ),
          v.metadata({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        ),
        Operations: v.array(
          v.object({
            op: v.pipe(
              v.string(),
              v.description('`remove` operation is not supported for non-managed organizations'),
            ),
            path: v.optional(
              v.picklist([
                'active',
                'externalId',
                'userName',
                'emails[type eq "work"].value',
                'name.givenName',
                'name.familyName',
              ]),
            ),
            value: v.any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        filter: v.optional(v.string(), ''),
        excludedAttributes: v.optional(v.literal('members')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.string(),
        externalId: v.optional(v.string()),
        members: v.pipe(
          v.array(
            v.object({ value: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)) }),
          ),
          v.description('Array of SCIM user ids'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator('query', v.partial(v.object({ excludedAttributes: v.literal('members') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(v.array(v.literal('urn:ietf:params:scim:schemas:core:2.0:Group')), v.minLength(1)),
          v.metadata({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
        ),
        displayName: v.string(),
        externalId: v.optional(v.string()),
        members: v.array(
          v.object({ value: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', v.object({ name: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.object({
        schemas: v.pipe(
          v.pipe(
            v.array(v.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp')),
            v.minLength(1),
          ),
          v.metadata({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        ),
        Operations: v.array(
          v.union([
            v.object({
              op: v.string(),
              path: v.string(),
              value: v.optional(v.array(v.object({ value: v.string() }))),
            }),
            v.object({ op: v.string(), path: v.optional(v.string()), value: v.any() }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/registry/token',
    sValidator(
      'query',
      v.object({
        service: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Registry service identifier — placed in the JWT `aud` claim.'),
        ),
        scope: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description(
              'Docker Distribution scope(s), e.g. `repository:org/img:push,pull`. May be repeated.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reply',
    sValidator('param', v.object({ slug: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reaction',
    sValidator('param', v.object({ slug: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({
        reaction: v.picklist([
          '🔥',
          '🚀',
          '👀',
          '❤️',
          '🤗',
          '😎',
          '➕',
          '🧠',
          '👍',
          '🤝',
          '😔',
          '🤯',
        ]),
        action: v.picklist(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/hide',
    sValidator('param', v.object({ slug: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.picklist([
            'Spam',
            'Abuse',
            'Graphic Content',
            'Resolved',
            'Off-Topic',
            'Low Quality',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/edit',
    sValidator('param', v.object({ slug: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({ content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reply',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reaction',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        reaction: v.picklist([
          '🔥',
          '🚀',
          '👀',
          '❤️',
          '🤗',
          '😎',
          '➕',
          '🧠',
          '👍',
          '🤝',
          '😔',
          '🤯',
        ]),
        action: v.picklist(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/hide',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.picklist([
            'Spam',
            'Abuse',
            'Graphic Content',
            'Resolved',
            'Off-Topic',
            'Low Quality',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/edit',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({ content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the blog to. If null, the blog is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/zh',
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        community_sort: v.optional(v.picklist(['trending', 'recent']), 'trending'),
        tag: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/docs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/docs/search',
    sValidator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.maxCodePoints(250)),
        product: v.optional(
          v.picklist([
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
          ]),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/docs/search/full-text',
    sValidator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.maxCodePoints(250)),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '9',
          ),
          v.metadata({ default: 9 }),
        ),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/whoami-v2', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:name/billing/usage-v2',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-resource-group',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T00:00:00.000Z',
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T19:47:40.613Z',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-inference-session',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T00:00:00.000Z',
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T19:47:40.613Z',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/inference',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T00:00:00.000Z',
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T19:47:40.614Z',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 31 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(31),
            ),
            '7',
          ),
          v.description('Number of daily periods per page'),
          v.metadata({ default: 7 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/live',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/credits',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.object({ amountUsd: v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(5000)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/credits', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/billing/prepaid-credits/purchase-link',
    sValidator(
      'json',
      v.object({ amountUsd: v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(5000)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-v2',
    sValidator(
      'query',
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(9007199254740991),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-by-inference-session',
    sValidator(
      'query',
      v.object({
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T00:00:00.000Z',
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          '2026-12-01T19:47:40.613Z',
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
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/overview',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/socials',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/avatar',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          redirect: v.pipe(
            v.string(),
            v.description('Redirect to the avatar url instead of returning it'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/likes',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('Max number of likes to return'),
          ),
          cursor: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description(
              'Cursor for pagination. Always check to see if more results, a page can be empty or not filled.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/followers',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description('Cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '500',
          ),
          v.description('Max number of followers to return'),
          v.metadata({ default: 500 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('followedAt')),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description('Cursor for pagination'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following/orgs',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description('Cursor for pagination'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/socials',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/avatars/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/auth-check/:perms',
    sValidator(
      'param',
      v.object({ namespace: v.string(), perms: v.picklist(['read', 'write', 'infer']) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          own: v.string(),
          is_creator: v.string(),
          creator_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          incur_cost: v.string(),
          resource_group_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          repo_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        endpoint: v.string(),
        perms: v.picklist(['read', 'write', 'infer']),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          own: v.string(),
          is_creator: v.string(),
          creator_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          incur_cost: v.string(),
          resource_group_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          repo_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/auth-check/:perms',
    sValidator('param', v.object({ namespace: v.string(), perms: v.picklist(['read', 'write']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/auth-check/:perms',
    sValidator(
      'param',
      v.object({ namespace: v.string(), jobId: v.string(), perms: v.picklist(['read', 'write']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/likers',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('likedAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/likers',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('likedAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/likers',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('likedAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/likers',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('likedAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/safetensors-metadata/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/lfs-files',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.picklist(['size', 'pushedAt']), 'size'),
        xet: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/lfs-files',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.picklist(['size', 'pushedAt']), 'size'),
        xet: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/lfs-files',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        sort: v.optional(v.picklist(['size', 'pushedAt']), 'size'),
        xet: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        deletions: v.object({
          sha: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          rewriteHistory: v.optional(v.boolean(), true),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        deletions: v.object({
          sha: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          rewriteHistory: v.optional(v.boolean(), true),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        deletions: v.object({
          sha: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          rewriteHistory: v.optional(v.boolean(), true),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/lfs-files/:sha',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), sha: v.string() })),
    sValidator('query', v.partial(v.object({ rewriteHistory: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/lfs-files/:sha',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), sha: v.string() })),
    sValidator('query', v.partial(v.object({ rewriteHistory: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/lfs-files/:sha',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), sha: v.string() })),
    sValidator('query', v.partial(v.object({ rewriteHistory: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        target: v.object({
          type: v.picklist(['model', 'space', 'dataset', 'kernel']),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        files: v.pipe(
          v.array(
            v.object({
              xetHash: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              sha256: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              filename: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
            }),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        target: v.object({
          type: v.picklist(['model', 'space', 'dataset', 'kernel']),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        files: v.pipe(
          v.array(
            v.object({
              xetHash: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              sha256: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              filename: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
            }),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        target: v.object({
          type: v.picklist(['model', 'space', 'dataset', 'kernel']),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        files: v.pipe(
          v.array(
            v.object({
              xetHash: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              sha256: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              filename: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
            }),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        target: v.object({
          type: v.picklist(['model', 'space', 'dataset', 'kernel']),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        files: v.pipe(
          v.array(
            v.object({
              xetHash: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              sha256: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              filename: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
            }),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        target: v.object({
          type: v.picklist(['model', 'space', 'dataset', 'kernel']),
          name: v.pipe(v.string(), v.minCodePoints(1)),
        }),
        files: v.pipe(
          v.array(
            v.object({
              xetHash: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              sha256: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{64}$/), v.codePoints(64)),
              filename: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
            }),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/commits/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                minimum: -9007199254740991,
                maximum: 9007199254740991,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-9007199254740991),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('formatted')),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/commits/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                minimum: -9007199254740991,
                maximum: 9007199254740991,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-9007199254740991),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('formatted')),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/commits/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                minimum: -9007199254740991,
                maximum: 9007199254740991,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-9007199254740991),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('formatted')),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/refs',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ include_prs: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/refs',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ include_prs: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/refs',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ include_prs: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/compare/:compare',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), compare: v.string() })),
    sValidator('query', v.partial(v.object({ raw: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/compare/:compare',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), compare: v.string() })),
    sValidator('query', v.partial(v.object({ raw: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/compare/:compare',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), compare: v.string() })),
    sValidator('query', v.partial(v.object({ raw: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/paths-info/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        paths: v.union([v.pipe(v.array(v.string()), v.maxLength(2000)), v.string()]),
        expand: v.optional(
          v.pipe(
            v.union([v.string(), v.optional(v.boolean(), false)]),
            v.description('Expand the response with the last commit and security file status'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/paths-info/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        paths: v.union([v.pipe(v.array(v.string()), v.maxLength(2000)), v.string()]),
        expand: v.optional(
          v.pipe(
            v.union([v.string(), v.optional(v.boolean(), false)]),
            v.description('Expand the response with the last commit and security file status'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/paths-info/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        paths: v.union([v.pipe(v.array(v.string()), v.maxLength(2000)), v.string()]),
        expand: v.optional(
          v.pipe(
            v.union([v.string(), v.optional(v.boolean(), false)]),
            v.description('Expand the response with the last commit and security file status'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/preupload/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        files: v.pipe(
          v.array(v.object({ path: v.string(), size: v.number(), sample: v.string() })),
          v.maxLength(1000),
        ),
        gitAttributes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
            ),
          ),
        ),
        gitIgnore: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/preupload/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        files: v.pipe(
          v.array(v.object({ path: v.string(), size: v.number(), sample: v.string() })),
          v.maxLength(1000),
        ),
        gitAttributes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
            ),
          ),
        ),
        gitIgnore: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/preupload/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        files: v.pipe(
          v.array(v.object({ path: v.string(), size: v.number(), sample: v.string() })),
          v.maxLength(1000),
        ),
        gitAttributes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
            ),
          ),
        ),
        gitIgnore: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-write-token',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-write-token',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-read-token',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-read-token',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/commit/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          create_pr: v.pipe(
            v.string(),
            v.description('Whether to create a pull request from the commit'),
          ),
          hot_reload: v.pipe(
            v.string(),
            v.description(
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(
          v.optional(
            v.picklist(['application/json', 'application/x-ndjson']),
            'application/x-ndjson',
          ),
          v.description('`application/x-ndjson` if you to commit by json lines'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/commit/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          create_pr: v.pipe(
            v.string(),
            v.description('Whether to create a pull request from the commit'),
          ),
          hot_reload: v.pipe(
            v.string(),
            v.description(
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(
          v.optional(
            v.picklist(['application/json', 'application/x-ndjson']),
            'application/x-ndjson',
          ),
          v.description('`application/x-ndjson` if you to commit by json lines'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/commit/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          create_pr: v.pipe(
            v.string(),
            v.description('Whether to create a pull request from the commit'),
          ),
          hot_reload: v.pipe(
            v.string(),
            v.description(
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(
          v.optional(
            v.picklist(['application/json', 'application/x-ndjson']),
            'application/x-ndjson',
          ),
          v.description('`application/x-ndjson` if you to commit by json lines'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.object({ tag: v.string(), message: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.object({ tag: v.string(), message: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.object({ tag: v.string(), message: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        startingPoint: v.optional(v.pipe(v.string(), v.description('The commit to start from'))),
        emptyBranch: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Create an empty branch'),
        ),
        overwrite: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Overwrite the branch if it already exists'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        startingPoint: v.optional(v.pipe(v.string(), v.description('The commit to start from'))),
        emptyBranch: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Create an empty branch'),
        ),
        overwrite: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Overwrite the branch if it already exists'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator(
      'json',
      v.object({
        startingPoint: v.optional(v.pipe(v.string(), v.description('The commit to start from'))),
        emptyBranch: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Create an empty branch'),
        ),
        overwrite: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Overwrite the branch if it already exists'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/super-squash/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(500)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/super-squash/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(500)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/super-squash/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    sValidator('json', v.partial(v.object({ message: v.pipe(v.string(), v.maxCodePoints(500)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/models/:namespace/:repo/settings',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          private: v.boolean(),
          visibility: v.pipe(
            v.picklist(['private', 'public', 'protected']),
            v.description('Repository visibility. `protected` is only supported for Spaces.'),
          ),
          discussionsDisabled: v.boolean(),
          discussionsSorting: v.picklist(['recently-created', 'trending', 'reactions']),
          gated: v.union([v.literal(false), v.picklist(['auto', 'manual'])]),
          orgMembersGated: v.pipe(
            v.boolean(),
            v.description(
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
            ),
          ),
          gatedProfileSharing: v.pipe(
            v.union([
              v.object({ username: v.literal(true), email: v.boolean() }),
              v.object({ username: v.literal(false), email: v.literal(false) }),
            ]),
            v.description(
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            ),
          ),
          gatedNotificationsEmail: v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
          gatedNotificationsMode: v.picklist(['bulk', 'real-time']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/settings',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          private: v.boolean(),
          visibility: v.pipe(
            v.picklist(['private', 'public', 'protected']),
            v.description('Repository visibility. `protected` is only supported for Spaces.'),
          ),
          discussionsDisabled: v.boolean(),
          discussionsSorting: v.picklist(['recently-created', 'trending', 'reactions']),
          gated: v.union([v.literal(false), v.picklist(['auto', 'manual'])]),
          orgMembersGated: v.pipe(
            v.boolean(),
            v.description(
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
            ),
          ),
          gatedProfileSharing: v.pipe(
            v.union([
              v.object({ username: v.literal(true), email: v.boolean() }),
              v.object({ username: v.literal(false), email: v.literal(false) }),
            ]),
            v.description(
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            ),
          ),
          gatedNotificationsEmail: v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
          gatedNotificationsMode: v.picklist(['bulk', 'real-time']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/datasets/:namespace/:repo/settings',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          private: v.boolean(),
          visibility: v.pipe(
            v.picklist(['private', 'public', 'protected']),
            v.description('Repository visibility. `protected` is only supported for Spaces.'),
          ),
          discussionsDisabled: v.boolean(),
          discussionsSorting: v.picklist(['recently-created', 'trending', 'reactions']),
          gated: v.union([v.literal(false), v.picklist(['auto', 'manual'])]),
          orgMembersGated: v.pipe(
            v.boolean(),
            v.description(
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
            ),
          ),
          gatedProfileSharing: v.pipe(
            v.union([
              v.object({ username: v.literal(true), email: v.boolean() }),
              v.object({ username: v.literal(false), email: v.literal(false) }),
            ]),
            v.description(
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
            ),
          ),
          gatedNotificationsEmail: v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
          gatedNotificationsMode: v.picklist(['bulk', 'real-time']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: v.string(),
        repo: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: v.string(),
        repo: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        issuerUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
          ),
        ),
        claims: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                v.object({ kind: v.literal('eq'), value: v.string() }),
                v.object({
                  kind: v.literal('prefix'),
                  value: v.pipe(v.string(), v.minCodePoints(1)),
                }),
              ]),
              v.description('The claim must equal `value` (`eq`) or start with it (`prefix`).'),
            ),
          ),
          v.description(
            'Claims the OIDC token must match, by claim name. At least one is required.',
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['repo.content.read', 'repo.content.write'])),
              v.minLength(1),
            ),
            v.description(
              'Permissions granted on the repo to matching tokens. Defaults to `["repo.content.write"]`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: v.string(),
        repo: v.string(),
        publisherId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
            ),
          ),
          recursive: v.pipe(v.string(), v.description('If true, returns the tree recursively.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('1.000 by default, 100 by default for expand=true'),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
            ),
          ),
          recursive: v.pipe(v.string(), v.description('If true, returns the tree recursively.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('1.000 by default, 100 by default for expand=true'),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.description(
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
            ),
          ),
          recursive: v.pipe(v.string(), v.description('If true, returns the tree recursively.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9007199254740991),
            ),
            v.description('1.000 by default, 100 by default for expand=true'),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/scan',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/scan',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/scan',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/scan',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        type: v.optional(v.picklist(['all', 'discussion', 'pull_request']), 'all'),
        status: v.optional(v.picklist(['all', 'open', 'closed']), 'all'),
        author: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/),
            v.minCodePoints(2),
            v.maxCodePoints(42),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.picklist(['recently-created', 'trending', 'reactions']),
          'recently-created',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        title: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(200)),
        description: v.pipe(v.string(), v.maxCodePoints(65536)),
        pullRequest: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/status',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({ status: v.picklist(['open', 'closed']), comment: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/title',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({ title: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(200)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/pin',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator('json', v.object({ pinned: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/merge',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator('json', v.partial(v.object({ comment: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num/ref',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num/storage',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/ignore',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
      }),
    ),
    sValidator('json', v.object({ action: v.picklist(['add', 'remove']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
        commentId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({ content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
        commentId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.picklist([
            'Spam',
            'Abuse',
            'Graphic Content',
            'Resolved',
            'Off-Topic',
            'Low Quality',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'spaces', 'datasets', 'kernels']),
        namespace: v.string(),
        repo: v.string(),
        num: v.string(),
        commentId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        reaction: v.picklist([
          '🔥',
          '🚀',
          '👀',
          '❤️',
          '🤗',
          '😎',
          '➕',
          '🧠',
          '👍',
          '🤝',
          '😔',
          '🤯',
        ]),
        action: v.picklist(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels',
    sValidator(
      'query',
      v.object({
        search: v.optional(v.pipe(v.string(), v.description('Filter by search term'))),
        author: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description('Filter by author'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description('Filter by ID'),
          ),
        ),
        arxivIds: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description('Filter by Arxiv ID'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            v.description('Filter by tags'),
          ),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'downloads',
              'likes',
              'lastModified',
              'trendingScore',
              'likes30d',
              '_id',
              'id',
            ]),
            'trendingScore',
          ),
          v.description('Sort field (e.g. downloads, likes, lastModified, trendingScore)'),
        ),
        direction: v.pipe(
          v.optional(v.picklist(['1', '-1']), '-1'),
          v.description('Sort direction: 1 for ascending, -1 for descending'),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.description('Maximum number of results to return'),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.pipe(v.string(), v.description('Pagination cursor from Link header'))),
        full: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Return full kernel info including author, sha, lastModified, files, gated',
            ),
          ),
        ),
        gated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by gated'),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.union([
              v.picklist([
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
              ]),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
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
                  ]),
                ),
              ),
            ]),
            v.description('Display specific fields in the response'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/revision/:rev',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), rev: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/access-request/approve',
    sValidator(
      'json',
      v.object({
        namespace: v.pipe(v.string(), v.minCodePoints(1)),
        sendEmail: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/leaderboard',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ task_id: v.string(), max_params: v.string(), base_model: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/jwt',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          write: v.string(),
          expiration: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.description(
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
          expires_in: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 60, maximum: 86400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(60),
              v.maxValue(86400),
            ),
            v.description(
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
            ),
          ),
          encrypted: v.string(),
          inference_api: v.string(),
          include_pro_status: v.pipe(
            v.string(),
            v.description('Use billing_details instead.'),
            v.metadata({ deprecated: true }),
          ),
          billing_details: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/jwt',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          write: v.string(),
          expiration: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.description(
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
          expires_in: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 60, maximum: 86400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(60),
              v.maxValue(86400),
            ),
            v.description(
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
            ),
          ),
          encrypted: v.string(),
          inference_api: v.string(),
          include_pro_status: v.pipe(
            v.string(),
            v.description('Use billing_details instead.'),
            v.metadata({ deprecated: true }),
          ),
          billing_details: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/jwt',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          write: v.string(),
          expiration: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.description(
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
          expires_in: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 60, maximum: 86400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(60),
              v.maxValue(86400),
            ),
            v.description(
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
            ),
          ),
          encrypted: v.string(),
          inference_api: v.string(),
          include_pro_status: v.pipe(
            v.string(),
            v.description('Use billing_details instead.'),
            v.metadata({ deprecated: true }),
          ),
          billing_details: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/agent-harnesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/models-tags-by-type',
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.picklist([
            'pipeline_tag',
            'library',
            'dataset',
            'bucket',
            'language',
            'license',
            'arxiv',
            'doi',
            'region',
            'deploy',
            'other',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets-tags-by-type',
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.picklist([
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
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trending',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.picklist(['all', 'model', 'space', 'dataset']), 'all'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quicksearch',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string(), ''),
        limit: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
          ]),
        ),
        lang: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        library: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        type: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'model',
                  'dataset',
                  'space',
                  'org',
                  'user',
                  'paper',
                  'collection',
                  'bucket',
                  'container',
                  'kernel',
                  'blog',
                ]),
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        orgsFilter: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['own', 'unwatched'])),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        reposFilter: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access']),
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        pipelines: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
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
                  ]),
                ),
              ),
              v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            ]),
            v.description('Comma-separated or array of pipeline types'),
          ),
        ),
        exclude: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
                  ),
                ),
              ),
            ),
            [],
          ),
          v.description(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        ),
        namespace: v.optional(v.pipe(v.string(), v.description('Namespace to filter by'))),
        includeInvitees: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.string(),
          ]),
        ),
        repoName: v.optional(v.string()),
        repoType: v.optional(
          v.union([
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.string(),
          ]),
        ),
        discussionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
        ),
        discussionCollectionName: v.optional(v.string()),
        spacesTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quicksearch',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string(), ''),
        limit: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
          ]),
        ),
        lang: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        library: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        type: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
                  'model',
                  'dataset',
                  'space',
                  'org',
                  'user',
                  'paper',
                  'collection',
                  'bucket',
                  'container',
                  'kernel',
                  'blog',
                ]),
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        orgsFilter: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['own', 'unwatched'])),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        reposFilter: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access']),
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        pipelines: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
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
                  ]),
                ),
              ),
              v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            ]),
            v.description('Comma-separated or array of pipeline types'),
          ),
        ),
        exclude: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
                  ),
                ),
              ),
            ),
            [],
          ),
          v.description(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        ),
        namespace: v.optional(v.pipe(v.string(), v.description('Namespace to filter by'))),
        includeInvitees: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.string(),
          ]),
        ),
        repoName: v.optional(v.string()),
        repoType: v.optional(
          v.union([
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.string(),
          ]),
        ),
        discussionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
        ),
        discussionCollectionName: v.optional(v.string()),
        spacesTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        q: v.optional(v.string(), ''),
        limit: v.optional(
          v.union([
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
          ]),
        ),
        lang: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        library: v.optional(
          v.union([
            v.picklist([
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
            ]),
            v.string(),
          ]),
        ),
        type: v.optional(
          v.union([
            v.array(
              v.picklist([
                'model',
                'dataset',
                'space',
                'org',
                'user',
                'paper',
                'collection',
                'bucket',
                'container',
                'kernel',
                'blog',
              ]),
            ),
            v.array(v.string()),
          ]),
        ),
        orgsFilter: v.optional(
          v.union([v.array(v.picklist(['own', 'unwatched'])), v.array(v.string())]),
        ),
        reposFilter: v.optional(
          v.union([
            v.array(
              v.picklist(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access']),
            ),
            v.array(v.string()),
          ]),
        ),
        pipelines: v.optional(
          v.pipe(
            v.union([
              v.array(
                v.picklist([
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
                ]),
              ),
              v.union([v.string(), v.array(v.string())]),
            ]),
            v.description('Comma-separated or array of pipeline types'),
          ),
        ),
        exclude: v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
                ),
              ),
            ),
            [],
          ),
          v.description(
            'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          ),
        ),
        namespace: v.optional(v.pipe(v.string(), v.description('Namespace to filter by'))),
        includeInvitees: v.optional(v.union([v.boolean(), v.string()])),
        repoName: v.optional(v.string()),
        repoType: v.optional(
          v.union([
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.string(),
          ]),
        ),
        discussionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
        ),
        discussionCollectionName: v.optional(v.string()),
        spacesTags: v.optional(v.array(v.string())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/search/full-text',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(250)), ''),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        skip: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        type: v.optional(
          v.union([
            v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])),
            ),
          ]),
        ),
        filter: v.optional(v.pipe(v.string(), v.maxCodePoints(600))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/hardware', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/templates', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/zero-gpu/quota', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
        description: v.optional(v.string()),
        value: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('json', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
        description: v.optional(v.string()),
        value: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('json', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/duplicate',
    sValidator(
      'param',
      v.object({ repoType: v.literal('spaces'), namespace: v.string(), repo: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        repository: v.string(),
        private: v.optional(v.boolean()),
        visibility: v.optional(v.picklist(['private', 'public', 'protected'])),
        resourceGroupId: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
        ),
        hardware: v.optional(
          v.picklist([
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
          ]),
          '',
        ),
        sleepTimeSeconds: v.optional(
          v.union([
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
            v.literal(-1),
          ]),
        ),
        secrets: v.optional(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
              description: v.optional(v.string()),
              value: v.string(),
            }),
          ),
          [],
        ),
        variables: v.optional(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
              description: v.optional(v.string()),
              value: v.string(),
            }),
          ),
          [],
        ),
        volumes: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                source: v.pipe(
                  v.string(),
                  v.description(
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  ),
                ),
                mountPath: v.pipe(
                  v.pipe(v.string(), v.regex(/^\/.*/)),
                  v.description("Mount path inside the container, e.g. '/data'"),
                ),
                revision: v.optional(
                  v.pipe(
                    v.string(),
                    v.description("Git revision (only for repos, defaults to 'main')"),
                  ),
                ),
                readOnly: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Read-only mount (true for repos, false default for buckets)'),
                  ),
                ),
                path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'HuggingFace Buckets or Repos to mount as volumes in the duplicated Space.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/duplicate/status',
    sValidator(
      'param',
      v.object({
        repoType: v.picklist(['models', 'datasets', 'spaces']),
        namespace: v.string(),
        repo: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/create',
    sValidator(
      'json',
      v.union([
        v.object({
          name: v.string(),
          organization: v.optional(v.nullable(v.string())),
          region: v.optional(
            v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the repository is hosted.'),
            ),
          ),
          license: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                "The license of the repository. You can select 'Other' if your license is not in the list",
              ),
            ),
          ),
          license_name: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-.]+$/))),
          license_link: v.optional(
            v.union([v.literal('LICENSE'), v.literal('LICENSE.md'), v.pipe(v.string(), v.url())]),
          ),
          private: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
          ),
          visibility: v.optional(
            v.pipe(
              v.picklist(['private', 'public', 'protected']),
              v.description(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          ),
          files: v.optional(
            v.array(
              v.object({
                content: v.string(),
                path: v.string(),
                encoding: v.optional(v.picklist(['utf-8', 'base64'])),
              }),
            ),
          ),
          type: v.literal('dataset'),
        }),
        v.object({
          name: v.string(),
          organization: v.optional(v.nullable(v.string())),
          region: v.optional(
            v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the repository is hosted.'),
            ),
          ),
          license: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                "The license of the repository. You can select 'Other' if your license is not in the list",
              ),
            ),
          ),
          license_name: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-.]+$/))),
          license_link: v.optional(
            v.union([v.literal('LICENSE'), v.literal('LICENSE.md'), v.pipe(v.string(), v.url())]),
          ),
          private: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
          ),
          visibility: v.optional(
            v.pipe(
              v.picklist(['private', 'public', 'protected']),
              v.description(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          ),
          files: v.optional(
            v.array(
              v.object({
                content: v.string(),
                path: v.string(),
                encoding: v.optional(v.picklist(['utf-8', 'base64'])),
              }),
            ),
          ),
          type: v.optional(v.literal('model'), 'model'),
        }),
        v.object({
          name: v.string(),
          organization: v.optional(v.nullable(v.string())),
          region: v.optional(
            v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the repository is hosted.'),
            ),
          ),
          license: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                "The license of the repository. You can select 'Other' if your license is not in the list",
              ),
            ),
          ),
          license_name: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-.]+$/))),
          license_link: v.optional(
            v.union([v.literal('LICENSE'), v.literal('LICENSE.md'), v.pipe(v.string(), v.url())]),
          ),
          private: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
          ),
          visibility: v.optional(
            v.pipe(
              v.picklist(['private', 'public', 'protected']),
              v.description(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          ),
          files: v.optional(
            v.array(
              v.object({
                content: v.string(),
                path: v.string(),
                encoding: v.optional(v.picklist(['utf-8', 'base64'])),
              }),
            ),
          ),
          type: v.literal('kernel'),
        }),
        v.object({
          name: v.string(),
          organization: v.optional(v.nullable(v.string())),
          region: v.optional(
            v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the repository is hosted.'),
            ),
          ),
          license: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                "The license of the repository. You can select 'Other' if your license is not in the list",
              ),
            ),
          ),
          license_name: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-.]+$/))),
          license_link: v.optional(
            v.union([v.literal('LICENSE'), v.literal('LICENSE.md'), v.pipe(v.string(), v.url())]),
          ),
          private: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
          ),
          visibility: v.optional(
            v.pipe(
              v.picklist(['private', 'public', 'protected']),
              v.description(
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          ),
          files: v.optional(
            v.array(
              v.object({
                content: v.string(),
                path: v.string(),
                encoding: v.optional(v.picklist(['utf-8', 'base64'])),
              }),
            ),
          ),
          type: v.literal('space'),
          template: v.optional(v.string()),
          short_description: v.optional(v.pipe(v.string(), v.maxCodePoints(60))),
          hardware: v.optional(
            v.pipe(
              v.picklist([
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
              ]),
              v.description(
                "The hardware flavor of the space. If you select 'zero-a10g' or 'zerogpu', the SDK must be Gradio.",
              ),
            ),
          ),
          secrets: v.optional(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
                description: v.optional(v.string()),
                value: v.string(),
              }),
            ),
            [],
          ),
          variables: v.optional(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.regex(/^[a-zA-Z][_a-zA-Z0-9]*$/)),
                description: v.optional(v.string()),
                value: v.string(),
              }),
            ),
            [],
          ),
          sleepTimeSeconds: v.optional(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
              v.literal(-1),
            ]),
          ),
          volumes: v.optional(
            v.pipe(
              v.array(
                v.object({
                  type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                  source: v.pipe(
                    v.string(),
                    v.description(
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    ),
                  ),
                  mountPath: v.pipe(
                    v.pipe(v.string(), v.regex(/^\/.*/)),
                    v.description("Mount path inside the container, e.g. '/data'"),
                  ),
                  revision: v.optional(
                    v.pipe(
                      v.string(),
                      v.description("Git revision (only for repos, defaults to 'main')"),
                    ),
                  ),
                  readOnly: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Read-only mount (true for repos, false default for buckets)'),
                    ),
                  ),
                  path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'HuggingFace Buckets or Repos to mount as volumes in the Space container.',
              ),
            ),
          ),
          sdk: v.pipe(
            v.picklist(['gradio', 'docker', 'static']),
            v.description(
              'The Space SDK. `static` is free for everyone. `gradio` and `docker` run on compute: on the free `cpu-basic` flavor they require a subscription (PRO for users, Team/Enterprise for orgs), while paid hardware only requires billing (a payment method and prepaid credits).',
            ),
          ),
          sdkVersion: v.optional(v.nullable(v.string())),
          devModeEnabled: v.optional(v.boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/move',
    sValidator(
      'json',
      v.object({
        fromRepo: v.pipe(v.string(), v.metadata({ examples: ['black-forest-labs/FLUX.1-dev'] })),
        toRepo: v.string(),
        type: v.optional(
          v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
          'model',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      v.object({
        repoType: v.literal('datasets'),
        namespace: v.string(),
        repo: v.string(),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      v.object({
        repoType: v.literal('datasets'),
        namespace: v.string(),
        repo: v.string(),
        id: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          title: v.pipe(v.string(), v.maxCodePoints(200)),
          private: v.boolean(),
          sql: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide',
    sValidator(
      'param',
      v.object({
        repoType: v.literal('datasets'),
        namespace: v.string(),
        repo: v.string(),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed',
    sValidator(
      'param',
      v.object({ repoType: v.literal('datasets'), namespace: v.string(), repo: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        sql: v.string(),
        title: v.pipe(v.string(), v.maxCodePoints(200)),
        private: v.optional(v.boolean()),
        views: v.pipe(
          v.array(v.object({ key: v.string(), displayName: v.string(), viewName: v.string() })),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/spaces/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          range: v.pipe(v.string(), v.description('The range in bytes of the file to download')),
          accept: v.pipe(
            v.literal('application/vnd.xet-fileinfo+json'),
            v.description(
              'Returns json information about the XET file info - if the file is a xet file',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/datasets/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          range: v.pipe(v.string(), v.description('The range in bytes of the file to download')),
          accept: v.pipe(
            v.literal('application/vnd.xet-fileinfo+json'),
            v.description(
              'Returns json information about the XET file info - if the file is a xet file',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/models/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        rev: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          range: v.pipe(v.string(), v.description('The range in bytes of the file to download')),
          accept: v.pipe(
            v.literal('application/vnd.xet-fileinfo+json'),
            v.description(
              'Returns json information about the XET file info - if the file is a xet file',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/cancel',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/cancel',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        status: v.picklist(['pending', 'accepted', 'rejected', 'reset']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        q: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description(
              'Search requests by requester username, fullname, email, email domain or verified organization',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        status: v.picklist(['pending', 'accepted', 'rejected', 'reset']),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
        ),
        q: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description(
              'Search requests by requester username, fullname, email, email domain or verified organization',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/handle',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          requestId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description(
              "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
            ),
          ),
        }),
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
        }),
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          user: v.string(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/handle',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          requestId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description(
              "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
            ),
          ),
        }),
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
        }),
        v.object({
          status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
          user: v.string(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
        rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        requests: v.pipe(
          v.array(
            v.union([
              v.object({
                requestId: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
                  v.description(
                    "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                  ),
                ),
              }),
              v.object({
                userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              }),
              v.object({ user: v.string() }),
            ]),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        status: v.picklist(['accepted', 'rejected', 'pending', 'reset']),
        rejectionReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        resetReason: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        requests: v.pipe(
          v.array(
            v.union([
              v.object({
                requestId: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
                  v.description(
                    "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                  ),
                ),
              }),
              v.object({
                userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
              }),
              v.object({ user: v.string() }),
            ]),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/grant',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            user: v.string(),
          }),
        ),
        v.description('The user to grant access to either by userId or user'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/grant',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            userId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            user: v.string(),
          }),
        ),
        v.description('The user to grant access to either by userId or user'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        volumes: v.pipe(
          v.array(
            v.object({
              type: v.picklist(['bucket', 'model', 'dataset', 'space']),
              source: v.pipe(
                v.string(),
                v.description(
                  "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                ),
              ),
              mountPath: v.pipe(
                v.pipe(v.string(), v.regex(/^\/.*/)),
                v.description("Mount path inside the container, e.g. '/data'"),
              ),
              revision: v.optional(
                v.pipe(
                  v.string(),
                  v.description("Git revision (only for repos, defaults to 'main')"),
                ),
              ),
              readOnly: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Read-only mount (true for repos, false default for buckets)'),
                ),
              ),
              path: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  ),
                ),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/hardware',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        flavor: v.picklist([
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
        ]),
        sleepTimeSeconds: v.optional(
          v.union([
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
            v.literal(-1),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/sleeptime',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({
        seconds: v.union([
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          v.literal(-1),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/logs/:logType',
    sValidator(
      'param',
      v.object({ namespace: v.string(), repo: v.string(), logType: v.picklist(['build', 'run']) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          tail: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            v.description('Maximum number of lines to return from the logs.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/events',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('query', v.partial(v.object({ session_uuid: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/metrics',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/dev-mode',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator('json', v.object({ enabled: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/custom-domain',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({ domain: v.pipe(v.string(), v.regex(/^([a-z0-9]+(-[a-z0-9_]+)*\.)+[a-z]{2,}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/semantic-search',
    sValidator(
      'query',
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.maxCodePoints(250)),
          category: v.picklist([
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
          ]),
          includeNonRunning: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sdk: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['gradio', 'docker', 'static', 'streamlit'])),
          ),
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          agents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/featured',
    sValidator('query', v.partial(v.object({ date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daily_papers',
    sValidator(
      'query',
      v.object({
        p: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        week: v.optional(v.pipe(v.string(), v.regex(/^\d{4}-W(0[1-9]|[1-4][0-9]|5[0-2])$/))),
        month: v.optional(v.pipe(v.string(), v.regex(/^\d{4}-(0[1-9]|1[0-2])$/))),
        submitter: v.optional(v.string()),
        sort: v.optional(v.picklist(['publishedAt', 'trending']), 'publishedAt'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.description('Pagination cursor'))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/search',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.maxCodePoints(250)), ''),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 120 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(120),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/index',
    sValidator(
      'json',
      v.object({
        arxivId: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}\.\d{4,5}$/)),
          v.description('The arXiv ID of the paper to index (e.g. 2301.00001)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/:paperId',
    sValidator('param', v.object({ paperId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          field: v.union([
            v.picklist(['submissionDeadline', 'comments']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['submissionDeadline', 'comments'])),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment',
    sValidator('param', v.object({ paperId: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reply',
    sValidator('param', v.object({ paperId: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/edit',
    sValidator('param', v.object({ paperId: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({ content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/hide',
    sValidator('param', v.object({ paperId: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.picklist([
            'Spam',
            'Abuse',
            'Graphic Content',
            'Resolved',
            'Off-Topic',
            'Low Quality',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reaction',
    sValidator('param', v.object({ paperId: v.string(), commentId: v.string() })),
    sValidator(
      'json',
      v.object({
        reaction: v.picklist([
          '🔥',
          '🚀',
          '👀',
          '❤️',
          '🤗',
          '😎',
          '➕',
          '🧠',
          '👍',
          '🤝',
          '😔',
          '🤯',
        ]),
        action: v.picklist(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/links',
    sValidator('param', v.object({ paperId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          projectPage: v.union([v.pipe(v.string(), v.url()), v.null()]),
          githubRepo: v.union([v.pipe(v.string(), v.url()), v.null()]),
          organizationId: v.union([
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.null(),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/media',
    sValidator('param', v.object({ paperId: v.string() })),
    sValidator(
      'json',
      v.object({
        mediaUrls: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /(^https:\/\/s3\.amazonaws\.com\/hf-hub-cdn-uploads\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)|(^https:\/\/cdn-uploads\.huggingface\.co\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)/,
              ),
            ),
          ),
          v.description('Media URLs, in display order'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/posts/:username/:postSlug',
    sValidator('param', v.object({ username: v.string(), postSlug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment',
    sValidator('param', v.object({ username: v.string(), postSlug: v.string() })),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reply',
    sValidator(
      'param',
      v.object({ username: v.string(), postSlug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({ comment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reaction',
    sValidator(
      'param',
      v.object({ username: v.string(), postSlug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        reaction: v.picklist([
          '🔥',
          '🚀',
          '👀',
          '❤️',
          '🤗',
          '😎',
          '➕',
          '🧠',
          '👍',
          '🤝',
          '😔',
          '🤯',
        ]),
        action: v.picklist(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/hide',
    sValidator(
      'param',
      v.object({ username: v.string(), postSlug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          reason: v.picklist([
            'Spam',
            'Abuse',
            'Graphic Content',
            'Resolved',
            'Off-Topic',
            'Low Quality',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/edit',
    sValidator(
      'param',
      v.object({ username: v.string(), postSlug: v.string(), commentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({ content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          position: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
          private: v.boolean(),
          theme: v.picklist(['orange', 'blue', 'green', 'purple', 'pink', 'indigo']),
          title: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
          description: v.pipe(v.string(), v.maxCodePoints(150)),
          gating: v.union([
            v.literal(false),
            v.object({
              mode: v.literal('auto'),
              profileSharing: v.optional(
                v.pipe(
                  v.union([
                    v.object({ username: v.literal(true), email: v.boolean() }),
                    v.object({ username: v.literal(false), email: v.literal(false) }),
                  ]),
                  v.description(
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  ),
                ),
              ),
            }),
            v.object({
              mode: v.literal('manual'),
              notifications: v.object({
                mode: v.picklist(['bulk', 'real-time']),
                email: v.optional(v.string()),
              }),
              profileSharing: v.optional(
                v.pipe(
                  v.union([
                    v.object({ username: v.literal(true), email: v.boolean() }),
                    v.object({ username: v.literal(false), email: v.literal(false) }),
                  ]),
                  v.description(
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  ),
                ),
              ),
            }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          position: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
          private: v.boolean(),
          theme: v.picklist(['orange', 'blue', 'green', 'purple', 'pink', 'indigo']),
          title: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
          description: v.pipe(v.string(), v.maxCodePoints(150)),
          gating: v.union([
            v.literal(false),
            v.object({
              mode: v.literal('auto'),
              profileSharing: v.optional(
                v.pipe(
                  v.union([
                    v.object({ username: v.literal(true), email: v.boolean() }),
                    v.object({ username: v.literal(false), email: v.literal(false) }),
                  ]),
                  v.description(
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  ),
                ),
              ),
            }),
            v.object({
              mode: v.literal('manual'),
              notifications: v.object({
                mode: v.picklist(['bulk', 'real-time']),
                email: v.optional(v.string()),
              }),
              profileSharing: v.optional(
                v.pipe(
                  v.union([
                    v.object({ username: v.literal(true), email: v.boolean() }),
                    v.object({ username: v.literal(false), email: v.literal(false) }),
                  ]),
                  v.description(
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                  ),
                ),
              ),
            }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.object({
        item: v.object({
          type: v.picklist(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
          id: v.string(),
        }),
        note: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.object({
        item: v.object({
          type: v.picklist(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
          id: v.string(),
        }),
        note: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items/batch',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.array(
        v.object({
          action: v.literal('update'),
          _id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          data: v.partial(
            v.object({
              gallery: v.array(v.pipe(v.string(), v.url())),
              note: v.pipe(v.string(), v.maxCodePoints(500)),
              position: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items/batch',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.array(
        v.object({
          action: v.literal('update'),
          _id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          data: v.partial(
            v.object({
              gallery: v.array(v.pipe(v.string(), v.url())),
              note: v.pipe(v.string(), v.maxCodePoints(500)),
              position: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), id: v.string(), itemId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      v.object({ namespace: v.string(), slug: v.string(), id: v.string(), itemId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          gallery: v.array(v.pipe(v.string(), v.url())),
          note: v.pipe(v.string(), v.maxCodePoints(500)),
          position: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          gallery: v.array(v.pipe(v.string(), v.url())),
          note: v.pipe(v.string(), v.maxCodePoints(500)),
          position: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections',
    sValidator(
      'query',
      v.object({
        item: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/^spaces|models|datasets|papers\/.*/))),
            ),
            v.pipe(v.string(), v.regex(/^spaces|models|datasets|papers\/.*/)),
          ]),
        ),
        owner: v.optional(
          v.union([
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.string(),
            v.record(v.string(), v.string()),
          ]),
        ),
        q: v.optional(v.string()),
        sort: v.optional(v.picklist(['upvotes', 'lastModified', 'trending']), 'trending'),
        cursor: v.optional(v.string()),
        expand: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections',
    sValidator(
      'json',
      v.object({
        title: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        namespace: v.string(),
        item: v.optional(
          v.object({
            type: v.picklist(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
            id: v.string(),
          }),
        ),
        private: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If not provided, the collection will be public. This field will respect the organization's visibility setting.",
            ),
          ),
        ),
        resourceGroupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            v.description(
              'Assign the collection to a resource group of the owning organization. Only valid for organization-owned collections.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', v.object({ namespace: v.string(), slug: v.string() })),
    sValidator(
      'json',
      v.object({
        resourceGroupId: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)), v.null()]),
          v.description(
            'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            private: v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
            visibility: v.pipe(
              v.picklist(['private', 'public']),
              v.description('Bucket visibility. Cannot be specified along with private.'),
            ),
            resourceGroupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            cdn: v.pipe(
              v.array(
                v.object({
                  provider: v.picklist(['gcp', 'aws']),
                  region: v.picklist(['us', 'eu']),
                }),
              ),
              v.description('CDN pre-warming regions'),
            ),
            region: v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the bucket is hosted.'),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(500)),
              v.description('Free-text description.'),
            ),
          }),
        ),
        v.description('Bucket creation options'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/buckets/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            private: v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
              ),
            ),
            visibility: v.pipe(
              v.picklist(['private', 'public']),
              v.description('Bucket visibility. Cannot be specified along with private.'),
            ),
            resourceGroupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            cdn: v.pipe(
              v.array(
                v.object({
                  provider: v.picklist(['gcp', 'aws']),
                  region: v.picklist(['us', 'eu']),
                }),
              ),
              v.description('CDN pre-warming regions'),
            ),
            region: v.pipe(
              v.picklist(['us', 'eu']),
              v.description('The region where the bucket is hosted.'),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(500)),
              v.description('Free-text description.'),
            ),
          }),
        ),
        v.description('Bucket creation options'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/buckets/:namespace/:repo/settings',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          private: v.union([v.boolean(), v.string()]),
          cdnRegions: v.array(
            v.object({ provider: v.picklist(['gcp', 'aws']), region: v.picklist(['us', 'eu']) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/containers/:namespace/:repo/settings',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          private: v.union([v.boolean(), v.string()]),
          cdnRegions: v.array(
            v.object({ provider: v.picklist(['gcp', 'aws']), region: v.picklist(['us', 'eu']) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo/tags/:tag',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string(), tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/batch',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.pipe(v.string(), v.description('Pagination cursor'))),
        startAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
            ),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
            ),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['path', 'uploadedAt']), 'path'),
          v.description(
            'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        repo: v.string(),
        path: v.pipe(v.string(), v.description('Wildcard path parameter')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.pipe(v.string(), v.description('Pagination cursor'))),
        startAfter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
            ),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
            ),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['path', 'uploadedAt']), 'path'),
          v.description(
            'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/events',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.description('Opaque cursor from a previous `ready`/`changes` event; resume after it'),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.description(
              "Resume from this instant instead of a cursor (e.g. the bucket's `updatedAt` you last saw)",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/paths-info',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({ paths: v.union([v.pipe(v.array(v.string()), v.maxLength(2000)), v.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/paths-info',
    sValidator('param', v.object({ namespace: v.string(), repo: v.string() })),
    sValidator(
      'json',
      v.object({ paths: v.union([v.pipe(v.array(v.string()), v.maxLength(2000)), v.string()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jobs/hardware', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          label: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)),
                v.description(
                  "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)),
                    v.description(
                      "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                    ),
                  ),
                ),
              ),
            ]),
            v.description(
              "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production'). Repeat the parameter to filter by several labels.",
            ),
          ),
          stage: v.pipe(
            v.union([
              v.picklist(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'COMPLETED',
                    'CANCELED',
                    'ERROR',
                    'DELETED',
                    'RUNNING',
                    'SCHEDULING',
                  ]),
                ),
              ),
            ]),
            v.description(
              'Filter jobs by status stage. Repeat the parameter to filter by several stages.',
            ),
          ),
          cursor: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              'Pagination cursor obtained from the `rel="next"` link of a previous response\'s `Link` header.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          spaceId: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
          dockerImage: v.optional(v.string()),
          arguments: v.optional(v.array(v.string())),
          command: v.optional(
            v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          ),
          environment: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
              ),
            ),
            {},
          ),
          secrets: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              ),
            ),
          ),
          flavor: v.picklist([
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
          ]),
          arch: v.optional(v.picklist(['amd64', 'arm64'])),
          timeoutSeconds: v.optional(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
              v.null(),
            ]),
            null,
          ),
          schedulingTimeoutSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
              v.description(
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              ),
            ),
          ),
          attempts: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
              1,
            ),
            v.description(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
          ),
          labels: v.optional(
            v.pipe(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                ),
              ),
              v.description(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            ),
          ),
          volumes: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                    source: v.pipe(
                      v.string(),
                      v.description(
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      ),
                    ),
                    mountPath: v.pipe(
                      v.pipe(v.string(), v.regex(/^\/.*/)),
                      v.description("Mount path inside the container, e.g. '/data'"),
                    ),
                    revision: v.optional(
                      v.pipe(
                        v.string(),
                        v.description("Git revision (only for repos, defaults to 'main')"),
                      ),
                    ),
                    readOnly: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Read-only mount (true for repos, false default for buckets)',
                        ),
                      ),
                    ),
                    path: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                        ),
                      ),
                    ),
                  }),
                ),
                v.minLength(1),
              ),
              v.description(
                'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              ),
            ),
          ),
          expose: v.optional(
            v.pipe(
              v.object({
                ports: v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                  v.maxLength(20),
                ),
                portsPublic: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    v.description('Subset of `ports` reachable without any authentication.'),
                  ),
                ),
              }),
              v.description(
                "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              ),
            ),
          ),
          ssh: v.optional(
            v.pipe(
              v.object({ enabled: v.optional(v.boolean(), false) }),
              v.description(
                "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              ),
            ),
          ),
          network: v.optional(
            v.pipe(
              v.object({
                group: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                    v.maxCodePoints(46),
                  ),
                  v.description("Group name, scoped to the job's owner and resource group."),
                ),
                aliases: v.pipe(
                  v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                          v.maxCodePoints(34),
                        ),
                      ),
                      v.maxLength(20),
                    ),
                    [],
                  ),
                  v.description(
                    'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                  ),
                ),
              }),
              v.description(
                "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          ),
        }),
        v.object({
          spaceId: v.optional(v.string()),
          dockerImage: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
          arguments: v.optional(v.array(v.string())),
          command: v.optional(
            v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          ),
          environment: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
              ),
            ),
            {},
          ),
          secrets: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.check((input) =>
                Object.keys(input).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              ),
            ),
          ),
          flavor: v.picklist([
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
          ]),
          arch: v.optional(v.picklist(['amd64', 'arm64'])),
          timeoutSeconds: v.optional(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
              v.null(),
            ]),
            null,
          ),
          schedulingTimeoutSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
              v.description(
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              ),
            ),
          ),
          attempts: v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
              1,
            ),
            v.description(
              'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            ),
          ),
          labels: v.optional(
            v.pipe(
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                ),
              ),
              v.description(
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              ),
            ),
          ),
          volumes: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                    source: v.pipe(
                      v.string(),
                      v.description(
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      ),
                    ),
                    mountPath: v.pipe(
                      v.pipe(v.string(), v.regex(/^\/.*/)),
                      v.description("Mount path inside the container, e.g. '/data'"),
                    ),
                    revision: v.optional(
                      v.pipe(
                        v.string(),
                        v.description("Git revision (only for repos, defaults to 'main')"),
                      ),
                    ),
                    readOnly: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Read-only mount (true for repos, false default for buckets)',
                        ),
                      ),
                    ),
                    path: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                        ),
                      ),
                    ),
                  }),
                ),
                v.minLength(1),
              ),
              v.description(
                'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              ),
            ),
          ),
          expose: v.optional(
            v.pipe(
              v.object({
                ports: v.pipe(
                  v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                  v.maxLength(20),
                ),
                portsPublic: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                      v.maxLength(20),
                    ),
                    v.description('Subset of `ports` reachable without any authentication.'),
                  ),
                ),
              }),
              v.description(
                "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              ),
            ),
          ),
          ssh: v.optional(
            v.pipe(
              v.object({ enabled: v.optional(v.boolean(), false) }),
              v.description(
                "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              ),
            ),
          ),
          network: v.optional(
            v.pipe(
              v.object({
                group: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                    v.maxCodePoints(46),
                  ),
                  v.description("Group name, scoped to the job's owner and resource group."),
                ),
                aliases: v.pipe(
                  v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                          v.maxCodePoints(34),
                        ),
                      ),
                      v.maxLength(20),
                    ),
                    [],
                  ),
                  v.description(
                    'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                  ),
                ),
              }),
              v.description(
                "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              ),
            ),
          ),
          resourceGroupId: v.optional(
            v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/count',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          stage: v.union([
            v.picklist(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/logs',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          tail: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            v.description('Maximum number of lines to return from the logs.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/metrics',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/events',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/cancel',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/duplicate',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/labels',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator(
      'json',
      v.object({
        labels: v.pipe(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            ),
          ),
          v.description('The new labels to set on the job. Replaces all existing labels.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/expose',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator(
      'json',
      v.object({
        ports: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
          v.maxLength(20),
        ),
        portsPublic: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
              v.maxLength(20),
            ),
            v.description('Subset of `ports` reachable without any authentication.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          label: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)),
            v.description(
              "Filter scheduled jobs by label. Format: 'key=value' (e.g., 'environment=production').",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'json',
      v.object({
        jobSpec: v.union([
          v.object({
            spaceId: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
            dockerImage: v.optional(v.string()),
            arguments: v.optional(v.array(v.string())),
            command: v.optional(
              v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
            ),
            environment: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.check((input) =>
                  Object.keys(input).every((key) =>
                    new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                  ),
                ),
              ),
              {},
            ),
            secrets: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.check((input) =>
                  Object.keys(input).every((key) =>
                    new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                  ),
                ),
              ),
            ),
            flavor: v.picklist([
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
            ]),
            arch: v.optional(v.picklist(['amd64', 'arm64'])),
            timeoutSeconds: v.optional(
              v.union([
                v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              null,
            ),
            schedulingTimeoutSeconds: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                v.description(
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                ),
              ),
            ),
            attempts: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                1,
              ),
              v.description(
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              ),
            ),
            labels: v.optional(
              v.pipe(
                v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                  ),
                  v.check((input) =>
                    Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                  ),
                ),
                v.description(
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                ),
              ),
            ),
            volumes: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                      source: v.pipe(
                        v.string(),
                        v.description(
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                        ),
                      ),
                      mountPath: v.pipe(
                        v.pipe(v.string(), v.regex(/^\/.*/)),
                        v.description("Mount path inside the container, e.g. '/data'"),
                      ),
                      revision: v.optional(
                        v.pipe(
                          v.string(),
                          v.description("Git revision (only for repos, defaults to 'main')"),
                        ),
                      ),
                      readOnly: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Read-only mount (true for repos, false default for buckets)',
                          ),
                        ),
                      ),
                      path: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                ),
              ),
            ),
            expose: v.optional(
              v.pipe(
                v.object({
                  ports: v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                    v.maxLength(20),
                  ),
                  portsPublic: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                        v.maxLength(20),
                      ),
                      v.description('Subset of `ports` reachable without any authentication.'),
                    ),
                  ),
                }),
                v.description(
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                ),
              ),
            ),
            ssh: v.optional(
              v.pipe(
                v.object({ enabled: v.optional(v.boolean(), false) }),
                v.description(
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                ),
              ),
            ),
            network: v.optional(
              v.pipe(
                v.object({
                  group: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                      v.maxCodePoints(46),
                    ),
                    v.description("Group name, scoped to the job's owner and resource group."),
                  ),
                  aliases: v.pipe(
                    v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                            v.maxCodePoints(34),
                          ),
                        ),
                        v.maxLength(20),
                      ),
                      [],
                    ),
                    v.description(
                      'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    ),
                  ),
                }),
                v.description(
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                ),
              ),
            ),
            resourceGroupId: v.optional(
              v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            ),
          }),
          v.object({
            spaceId: v.optional(v.string()),
            dockerImage: v.intersect([v.string(), v.pipe(v.string(), v.minCodePoints(1))]),
            arguments: v.optional(v.array(v.string())),
            command: v.optional(
              v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
            ),
            environment: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.check((input) =>
                  Object.keys(input).every((key) =>
                    new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key),
                  ),
                ),
              ),
              {},
            ),
            secrets: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.check((input) =>
                  Object.keys(input).every((key) =>
                    new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key),
                  ),
                ),
              ),
            ),
            flavor: v.picklist([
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
            ]),
            arch: v.optional(v.picklist(['amd64', 'arm64'])),
            timeoutSeconds: v.optional(
              v.union([
                v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
                v.null(),
              ]),
              null,
            ),
            schedulingTimeoutSeconds: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(86400)),
                v.description(
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                ),
              ),
            ),
            attempts: v.pipe(
              v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9007199254740991)),
                1,
              ),
              v.description(
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              ),
            ),
            labels: v.optional(
              v.pipe(
                v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
                  ),
                  v.check((input) =>
                    Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                  ),
                ),
                v.description(
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                ),
              ),
            ),
            volumes: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      type: v.picklist(['bucket', 'model', 'dataset', 'space']),
                      source: v.pipe(
                        v.string(),
                        v.description(
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                        ),
                      ),
                      mountPath: v.pipe(
                        v.pipe(v.string(), v.regex(/^\/.*/)),
                        v.description("Mount path inside the container, e.g. '/data'"),
                      ),
                      revision: v.optional(
                        v.pipe(
                          v.string(),
                          v.description("Git revision (only for repos, defaults to 'main')"),
                        ),
                      ),
                      readOnly: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Read-only mount (true for repos, false default for buckets)',
                          ),
                        ),
                      ),
                      path: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                ),
              ),
            ),
            expose: v.optional(
              v.pipe(
                v.object({
                  ports: v.pipe(
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                    v.maxLength(20),
                  ),
                  portsPublic: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
                        v.maxLength(20),
                      ),
                      v.description('Subset of `ports` reachable without any authentication.'),
                    ),
                  ),
                }),
                v.description(
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                ),
              ),
            ),
            ssh: v.optional(
              v.pipe(
                v.object({ enabled: v.optional(v.boolean(), false) }),
                v.description(
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                ),
              ),
            ),
            network: v.optional(
              v.pipe(
                v.object({
                  group: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                      v.maxCodePoints(46),
                    ),
                    v.description("Group name, scoped to the job's owner and resource group."),
                  ),
                  aliases: v.pipe(
                    v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
                            v.maxCodePoints(34),
                          ),
                        ),
                        v.maxLength(20),
                      ),
                      [],
                    ),
                    v.description(
                      'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    ),
                  ),
                }),
                v.description(
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                ),
              ),
            ),
            resourceGroupId: v.optional(
              v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/), v.codePoints(24)),
            ),
          }),
        ]),
        schedule: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
            ),
          ),
          v.description("CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday)."),
        ),
        suspend: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the scheduled job is suspended (paused)'),
        ),
        concurrency: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether multiple instances of this job can run concurrently'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/suspend',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/resume',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/run',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/schedule',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator(
      'json',
      v.object({
        schedule: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
            ),
          ),
          v.description("CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday)."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scheduled-jobs/:namespace/:jobId/labels',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator(
      'json',
      v.object({
        labels: v.pipe(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]*$/), v.maxCodePoints(100)),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            ),
          ),
          v.description('The new labels to set on the job. Replaces all existing labels.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/partners/:provider/models',
    sValidator(
      'param',
      v.object({
        provider: v.picklist([
          'openrouter',
          'deepinfra',
          'hf-inference',
          'fal-ai',
          'replicate',
          'wavespeed',
        ]),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.object({
          type: v.optional(v.literal('single-model'), 'single-model'),
          hfModel: v.pipe(v.string(), v.maxCodePoints(96)),
          providerModel: v.pipe(v.string(), v.maxCodePoints(128)),
          status: v.optional(v.picklist(['live', 'staging', 'error']), 'staging'),
          task: v.picklist([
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
          ]),
        }),
        v.object({
          type: v.literal('tag-filter'),
          providerModel: v.pipe(v.string(), v.maxCodePoints(128)),
          status: v.optional(v.picklist(['live', 'staging', 'error']), 'staging'),
          task: v.picklist([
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
          ]),
          tags: v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(128))),
            v.minLength(1),
            v.maxLength(10),
          ),
          adapterType: v.literal('lora'),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/partners/:provider/models/:mappingId/status',
    sValidator(
      'param',
      v.object({
        provider: v.picklist([
          'openrouter',
          'deepinfra',
          'hf-inference',
          'fal-ai',
          'replicate',
          'wavespeed',
        ]),
        mappingId: v.string(),
      }),
    ),
    sValidator('json', v.object({ status: v.picklist(['live', 'staging', 'error']) })),
    (c) => { throw new Error('Not implemented') },
  )
