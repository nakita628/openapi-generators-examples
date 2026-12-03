import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RepoIdSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/notifications',
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        readStatus: z.enum(['all', 'unread']).default('all').exactOptional(),
        repoType: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .exactOptional(),
        repoName: z.string().exactOptional(),
        postAuthor: z.string().exactOptional(),
        paperId: z.string().exactOptional(),
        articleId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        mention: z.enum(['all', 'participating', 'mentions']).default('all').exactOptional(),
        lastUpdate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications',
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        readStatus: z.enum(['all', 'unread']).default('all').exactOptional(),
        repoType: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .exactOptional(),
        repoName: z.string().exactOptional(),
        postAuthor: z.string().exactOptional(),
        paperId: z.string().exactOptional(),
        articleId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        mention: z.enum(['all', 'participating', 'mentions']).default('all').exactOptional(),
        lastUpdate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        applyToAll: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        discussionIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .min(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications/mark-as-read',
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        readStatus: z.enum(['all', 'unread']).default('all').exactOptional(),
        repoType: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .exactOptional(),
        repoName: z.string().exactOptional(),
        postAuthor: z.string().exactOptional(),
        paperId: z.string().exactOptional(),
        articleId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        mention: z.enum(['all', 'participating', 'mentions']).default('all').exactOptional(),
        lastUpdate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        applyToAll: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        discussionIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .exactOptional(),
        read: z.boolean().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/credentials/revoke',
    sValidator(
      'json',
      z.object({
        credentials: z
          .array(
            z.union([
              z.string().min(1).max(4000),
              z.object({
                accessKeyId: z.string().min(1).max(200),
                secretAccessKey: z.string().min(1).max(200),
              }),
            ]),
          )
          .min(1)
          .max(1000)
          .meta({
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
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/mcp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/settings/notifications',
    sValidator(
      'json',
      z.object({
        notifications: z.object({
          announcements: z.boolean().exactOptional(),
          arxiv_paper_activity: z.boolean().exactOptional(),
          content_access_policy_request: z.boolean().exactOptional(),
          daily_papers_digest: z.boolean().exactOptional(),
          discussions_participating: z.boolean().exactOptional(),
          discussions_watched: z.boolean().exactOptional(),
          gated_user_access_request: z.boolean().exactOptional(),
          inference_endpoint_status: z.boolean().exactOptional(),
          job_status: z.boolean().exactOptional(),
          launch_autonlp: z.boolean().exactOptional(),
          launch_spaces: z.boolean().exactOptional(),
          launch_prepaid_credits: z.boolean().exactOptional(),
          launch_training_cluster: z.boolean().exactOptional(),
          org_request: z.boolean().exactOptional(),
          org_suggestions: z.boolean().exactOptional(),
          org_verified_suggestions: z.boolean().exactOptional(),
          org_suggestions_to_create: z.boolean().exactOptional(),
          posts_participating: z.boolean().exactOptional(),
          user_follows: z.boolean().exactOptional(),
          secret_detected: z.boolean().exactOptional(),
          web_discussions_participating: z.boolean().exactOptional(),
          web_discussions_watched: z.boolean().exactOptional(),
          web_posts_participating: z.boolean().exactOptional(),
          product_updates_after: z.iso
            .datetime({ offset: true })
            .regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            )
            .exactOptional(),
          api_inference_sunset: z.boolean().exactOptional(),
          locked_out: z.boolean().exactOptional(),
          repo_release: z.boolean().exactOptional(),
        }),
        prepaidAmount: z
          .string()
          .max(24)
          .meta({ description: 'To be provided when enabling launch_prepaid_credits' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/settings/watch',
    sValidator(
      'json',
      z.object({
        delete: z
          .array(z.object({ id: z.string(), type: z.enum(['org', 'user', 'repo']) }))
          .default([])
          .exactOptional(),
        add: z
          .array(z.object({ id: z.string(), type: z.enum(['org', 'user', 'repo']) }))
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/webhooks',
    sValidator(
      'json',
      z.object({
        watched: z
          .array(
            z.object({
              type: z.enum([
                'dataset',
                'model',
                'space',
                'bucket',
                'kernel',
                'container',
                'user',
                'org',
              ]),
              name: z.string(),
            }),
          )
          .min(1),
        url: z.url().exactOptional(),
        job: z
          .xor([
            z.object({
              spaceId: z.intersection(z.string(), z.string().min(1)),
              dockerImage: z.string().exactOptional(),
              arguments: z.array(z.string()).exactOptional(),
              command: z.array(z.string().min(1)).min(1).exactOptional(),
              environment: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
                )
                .default({})
                .exactOptional(),
              secrets: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
                )
                .exactOptional(),
              flavor: z.enum([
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
              arch: z.enum(['amd64', 'arm64']).exactOptional(),
              timeoutSeconds: z
                .union([z.int().gt(0).max(9007199254740991), z.null()])
                .default(null)
                .exactOptional(),
              schedulingTimeoutSeconds: z
                .int()
                .min(5)
                .max(86400)
                .meta({
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                })
                .exactOptional(),
              attempts: z
                .int()
                .min(1)
                .max(9007199254740991)
                .default(1)
                .meta({
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                })
                .exactOptional(),
              labels: z
                .record(
                  z.string(),
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9_-]*$/)
                    .max(100),
                )
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                )
                .meta({
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                })
                .exactOptional(),
              volumes: z
                .array(
                  z.object({
                    type: z.enum(['bucket', 'model', 'dataset', 'space']),
                    source: z
                      .string()
                      .meta({
                        description:
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      }),
                    mountPath: z
                      .string()
                      .regex(/^\/.*/)
                      .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                    revision: z
                      .string()
                      .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                      .exactOptional(),
                    readOnly: z
                      .boolean()
                      .meta({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      })
                      .exactOptional(),
                    path: z
                      .string()
                      .meta({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      })
                      .exactOptional(),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                })
                .exactOptional(),
              expose: z
                .object({
                  ports: z.array(z.int().min(1).max(65535)).max(20),
                  portsPublic: z
                    .array(z.int().min(1).max(65535))
                    .max(20)
                    .meta({
                      description: 'Subset of `ports` reachable without any authentication.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                })
                .exactOptional(),
              ssh: z
                .object({ enabled: z.boolean().default(false).exactOptional() })
                .meta({
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                })
                .exactOptional(),
              network: z
                .object({
                  group: z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(46)
                    .meta({
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                  aliases: z
                    .array(
                      z
                        .string()
                        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                        .max(34),
                    )
                    .max(20)
                    .default([])
                    .meta({
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                })
                .exactOptional(),
              resourceGroupId: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24)
                .exactOptional(),
            }),
            z.object({
              spaceId: z.string().exactOptional(),
              dockerImage: z.intersection(z.string(), z.string().min(1)),
              arguments: z.array(z.string()).exactOptional(),
              command: z.array(z.string().min(1)).min(1).exactOptional(),
              environment: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
                )
                .default({})
                .exactOptional(),
              secrets: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
                )
                .exactOptional(),
              flavor: z.enum([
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
              arch: z.enum(['amd64', 'arm64']).exactOptional(),
              timeoutSeconds: z
                .union([z.int().gt(0).max(9007199254740991), z.null()])
                .default(null)
                .exactOptional(),
              schedulingTimeoutSeconds: z
                .int()
                .min(5)
                .max(86400)
                .meta({
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                })
                .exactOptional(),
              attempts: z
                .int()
                .min(1)
                .max(9007199254740991)
                .default(1)
                .meta({
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                })
                .exactOptional(),
              labels: z
                .record(
                  z.string(),
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9_-]*$/)
                    .max(100),
                )
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                )
                .meta({
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                })
                .exactOptional(),
              volumes: z
                .array(
                  z.object({
                    type: z.enum(['bucket', 'model', 'dataset', 'space']),
                    source: z
                      .string()
                      .meta({
                        description:
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      }),
                    mountPath: z
                      .string()
                      .regex(/^\/.*/)
                      .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                    revision: z
                      .string()
                      .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                      .exactOptional(),
                    readOnly: z
                      .boolean()
                      .meta({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      })
                      .exactOptional(),
                    path: z
                      .string()
                      .meta({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      })
                      .exactOptional(),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                })
                .exactOptional(),
              expose: z
                .object({
                  ports: z.array(z.int().min(1).max(65535)).max(20),
                  portsPublic: z
                    .array(z.int().min(1).max(65535))
                    .max(20)
                    .meta({
                      description: 'Subset of `ports` reachable without any authentication.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                })
                .exactOptional(),
              ssh: z
                .object({ enabled: z.boolean().default(false).exactOptional() })
                .meta({
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                })
                .exactOptional(),
              network: z
                .object({
                  group: z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(46)
                    .meta({
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                  aliases: z
                    .array(
                      z
                        .string()
                        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                        .max(34),
                    )
                    .max(20)
                    .default([])
                    .meta({
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                })
                .exactOptional(),
              resourceGroupId: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24)
                .exactOptional(),
            }),
          ])
          .exactOptional(),
        jobSourceId: z.string().exactOptional(),
        secrets: z
          .record(z.string(), z.string())
          .refine((val) =>
            Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          )
          .meta({
            description:
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          })
          .exactOptional(),
        domains: z.array(z.enum(['repo', 'discussion'])).min(1),
        secret: z
          .string()
          .regex(/^[\x20-\x7F]*$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    sValidator(
      'json',
      z.object({
        watched: z
          .array(
            z.object({
              type: z.enum([
                'dataset',
                'model',
                'space',
                'bucket',
                'kernel',
                'container',
                'user',
                'org',
              ]),
              name: z.string(),
            }),
          )
          .min(1),
        url: z.url().exactOptional(),
        job: z
          .xor([
            z.object({
              spaceId: z.intersection(z.string(), z.string().min(1)),
              dockerImage: z.string().exactOptional(),
              arguments: z.array(z.string()).exactOptional(),
              command: z.array(z.string().min(1)).min(1).exactOptional(),
              environment: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
                )
                .default({})
                .exactOptional(),
              secrets: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
                )
                .exactOptional(),
              flavor: z.enum([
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
              arch: z.enum(['amd64', 'arm64']).exactOptional(),
              timeoutSeconds: z
                .union([z.int().gt(0).max(9007199254740991), z.null()])
                .default(null)
                .exactOptional(),
              schedulingTimeoutSeconds: z
                .int()
                .min(5)
                .max(86400)
                .meta({
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                })
                .exactOptional(),
              attempts: z
                .int()
                .min(1)
                .max(9007199254740991)
                .default(1)
                .meta({
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                })
                .exactOptional(),
              labels: z
                .record(
                  z.string(),
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9_-]*$/)
                    .max(100),
                )
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                )
                .meta({
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                })
                .exactOptional(),
              volumes: z
                .array(
                  z.object({
                    type: z.enum(['bucket', 'model', 'dataset', 'space']),
                    source: z
                      .string()
                      .meta({
                        description:
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      }),
                    mountPath: z
                      .string()
                      .regex(/^\/.*/)
                      .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                    revision: z
                      .string()
                      .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                      .exactOptional(),
                    readOnly: z
                      .boolean()
                      .meta({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      })
                      .exactOptional(),
                    path: z
                      .string()
                      .meta({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      })
                      .exactOptional(),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                })
                .exactOptional(),
              expose: z
                .object({
                  ports: z.array(z.int().min(1).max(65535)).max(20),
                  portsPublic: z
                    .array(z.int().min(1).max(65535))
                    .max(20)
                    .meta({
                      description: 'Subset of `ports` reachable without any authentication.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                })
                .exactOptional(),
              ssh: z
                .object({ enabled: z.boolean().default(false).exactOptional() })
                .meta({
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                })
                .exactOptional(),
              network: z
                .object({
                  group: z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(46)
                    .meta({
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                  aliases: z
                    .array(
                      z
                        .string()
                        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                        .max(34),
                    )
                    .max(20)
                    .default([])
                    .meta({
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                })
                .exactOptional(),
              resourceGroupId: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24)
                .exactOptional(),
            }),
            z.object({
              spaceId: z.string().exactOptional(),
              dockerImage: z.intersection(z.string(), z.string().min(1)),
              arguments: z.array(z.string()).exactOptional(),
              command: z.array(z.string().min(1)).min(1).exactOptional(),
              environment: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
                )
                .default({})
                .exactOptional(),
              secrets: z
                .record(z.string(), z.string())
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
                )
                .exactOptional(),
              flavor: z.enum([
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
              arch: z.enum(['amd64', 'arm64']).exactOptional(),
              timeoutSeconds: z
                .union([z.int().gt(0).max(9007199254740991), z.null()])
                .default(null)
                .exactOptional(),
              schedulingTimeoutSeconds: z
                .int()
                .min(5)
                .max(86400)
                .meta({
                  description:
                    'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
                })
                .exactOptional(),
              attempts: z
                .int()
                .min(1)
                .max(9007199254740991)
                .default(1)
                .meta({
                  description:
                    'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
                })
                .exactOptional(),
              labels: z
                .record(
                  z.string(),
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9_-]*$/)
                    .max(100),
                )
                .refine((val) =>
                  Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
                )
                .meta({
                  description:
                    'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
                })
                .exactOptional(),
              volumes: z
                .array(
                  z.object({
                    type: z.enum(['bucket', 'model', 'dataset', 'space']),
                    source: z
                      .string()
                      .meta({
                        description:
                          "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                      }),
                    mountPath: z
                      .string()
                      .regex(/^\/.*/)
                      .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                    revision: z
                      .string()
                      .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                      .exactOptional(),
                    readOnly: z
                      .boolean()
                      .meta({
                        description: 'Read-only mount (true for repos, false default for buckets)',
                      })
                      .exactOptional(),
                    path: z
                      .string()
                      .meta({
                        description:
                          "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                      })
                      .exactOptional(),
                  }),
                )
                .min(1)
                .meta({
                  description:
                    'HuggingFace Buckets or Repos to mount as volumes in the job container.',
                })
                .exactOptional(),
              expose: z
                .object({
                  ports: z.array(z.int().min(1).max(65535)).max(20),
                  portsPublic: z
                    .array(z.int().min(1).max(65535))
                    .max(20)
                    .meta({
                      description: 'Subset of `ports` reachable without any authentication.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
                })
                .exactOptional(),
              ssh: z
                .object({ enabled: z.boolean().default(false).exactOptional() })
                .meta({
                  description:
                    "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
                })
                .exactOptional(),
              network: z
                .object({
                  group: z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(46)
                    .meta({
                      description: "Group name, scoped to the job's owner and resource group.",
                    }),
                  aliases: z
                    .array(
                      z
                        .string()
                        .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                        .max(34),
                    )
                    .max(20)
                    .default([])
                    .meta({
                      description:
                        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
                })
                .exactOptional(),
              resourceGroupId: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24)
                .exactOptional(),
            }),
          ])
          .exactOptional(),
        jobSourceId: z.string().exactOptional(),
        secrets: z
          .record(z.string(), z.string())
          .refine((val) =>
            Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
          )
          .meta({
            description:
              "Secrets of the job started by the webhook, used together with `jobSourceId`: the source job's own secrets are never copied. On update, listed keys are replaced, an empty value removes a secret, and omitted keys keep their stored value.",
          })
          .exactOptional(),
        domains: z.array(z.enum(['repo', 'discussion'])).min(1),
        secret: z
          .string()
          .regex(/^[\x20-\x7F]*$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/settings/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/:action',
    sValidator('param', z.object({ webhookId: z.string(), action: z.enum(['enable', 'disable']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/webhooks/:webhookId/replay/:logId',
    sValidator('param', z.object({ webhookId: z.string(), logId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/papers/claim',
    sValidator(
      'json',
      z.object({
        paperId: z
          .string()
          .regex(/^\d{4}\.\d{4,5}$/)
          .meta({ description: 'ArXiv paper identifier being claimed.' }),
        claimAuthorId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'Author entry on the paper being claimed.' }),
        targetUserId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'HF user who should receive the claim.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/inference-providers',
    sValidator(
      'json',
      z
        .record(
          z.string(),
          z.object({ enabled: z.boolean(), position: z.int().min(0).max(9007199254740991) }),
        )
        .refine((val) =>
          Object.keys(val).every((key) =>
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
      z.object({
        provider: z.enum(['fal-ai', 'replicate', 'wavespeed']),
        apiKey: z.string().max(1024),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/default-billing-entity',
    sValidator(
      'json',
      z.object({
        orgId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/settings/inference-providers/usage-limits',
    sValidator('json', z.object({ spendingLimitCents: z.int().min(0).max(200000) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/repositories',
    sValidator(
      'query',
      z.object({
        search: z
          .string()
          .meta({ description: 'Filter repositories by name (case-insensitive substring match)' })
          .exactOptional(),
        type: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .meta({ description: 'Filter by repository type' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: 'Max number of repositories to return' })
          .exactOptional(),
        sort: z
          .enum(['storage', 'updatedAt'])
          .default('storage')
          .meta({ description: 'Sort field (default: storage)' })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction (default: desc)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'Pagination cursor from the `Link` header' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        q: z
          .string()
          .default('-status:revoked')
          .meta({
            description:
              'Filter on `owner:`, `role:`, `status:` and `token:` (last 4 characters), negatable with `-`. Pass `status:all` to include revoked tokens.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        enforceFineGrained: z.boolean(),
        requiresApproval: z.boolean().exactOptional(),
        requiresRepoScope: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/approve',
    sValidator('param', z.object({ name: z.string(), tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/deny',
    sValidator('param', z.object({ name: z.string(), tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/settings/tokens/:tokenId/revoke',
    sValidator('param', z.object({ name: z.string(), tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/repositories',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        search: z
          .string()
          .meta({ description: 'Filter repositories by name (case-insensitive substring match)' })
          .exactOptional(),
        type: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .meta({ description: 'Filter by repository type' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: 'Max number of repositories to return' })
          .exactOptional(),
        sort: z
          .enum(['storage', 'updatedAt'])
          .default('storage')
          .meta({ description: 'Sort field (default: storage)' })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction (default: desc)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/settings/sso/credentials',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.union([
        z
          .object({ clientSecret: z.string().min(1).max(1024) })
          .meta({ description: 'OIDC client secret' }),
        z
          .object({ x509Cert: z.string().min(1).max(10000) })
          .meta({ description: 'SAML IdP x509 certificate' }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/audit-log/export',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        q: z
          .string()
          .meta({ examples: ['author:huggingface', 'ip:127.0.0.0', 'type:repo.create'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(200).exactOptional(),
        description: z.string().max(500).exactOptional(),
        spendLimits: z
          .object({
            total: z.union([z.int().min(0).max(9007199254740991), z.null()]).exactOptional(),
            inferenceProviders: z
              .union([z.int().min(0).max(9007199254740991), z.null()])
              .exactOptional(),
            spaces: z.union([z.int().min(0).max(9007199254740991), z.null()]).exactOptional(),
            jobs: z.union([z.int().min(0).max(9007199254740991), z.null()]).exactOptional(),
            endpoints: z.union([z.int().min(0).max(9007199254740991), z.null()]).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        autoJoin: z
          .xor([
            z.object({
              enabled: z.union([z.literal(true), z.literal('true')]),
              role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              scope: z.enum(['all', 'read_plus']).exactOptional(),
            }),
            z.object({ enabled: z.union([z.literal(false), z.literal('false')]) }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        users: z
          .array(
            z.union([
              z.object({
                name: z.string(),
                role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              }),
              z.object({
                user: z.string(),
                role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              }),
            ]),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    sValidator(
      'json',
      z.object({
        username: z
          .string()
          .regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .min(2)
          .max(42)
          .meta({ description: 'Username of an existing Hugging Face user' }),
        role: z
          .enum(['read', 'write'])
          .meta({ description: 'Role the invitee gets inside the resource group' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    sValidator('param', z.object({ name: z.string(), resourceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    sValidator(
      'param',
      z.object({ name: z.string(), resourceGroupId: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    sValidator(
      'param',
      z.object({ name: z.string(), resourceGroupId: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator(
      'param',
      z.object({ name: z.string(), resourceGroupId: z.string(), username: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    sValidator(
      'param',
      z.object({ name: z.string(), resourceGroupId: z.string(), username: z.string() }),
    ),
    sValidator(
      'json',
      z.union([
        z.object({
          role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
        }),
        z
          .object({ resetToScimRole: z.literal(true) })
          .meta({ description: 'Reset the role to the one mapped from SCIM groups' }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(200),
        description: z.string().max(500).exactOptional(),
        users: z
          .array(
            z.object({
              user: z.string(),
              role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
            }),
          )
          .default([])
          .exactOptional(),
        repos: z.array(RepoIdSchema).default([]).exactOptional(),
        autoJoin: z
          .union([
            z.object({
              enabled: z.literal(true),
              role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
              scope: z.enum(['all', 'read_plus']).exactOptional(),
            }),
            z.object({ enabled: z.literal(false) }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/resource-groups/settings',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        minRoleToCreate: z
          .enum(['admin', 'write', 'contributor', 'read'])
          .meta({ description: 'Minimum organization role required to create a resource group' })
          .exactOptional(),
        allowExternalInvites: z
          .union([z.string(), z.boolean()])
          .meta({
            description:
              'Whether resource group admins may invite users from outside the organization',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/settings/network-security',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        enforceAuth: z.boolean().exactOptional(),
        enforceIpRestriction: z.boolean().exactOptional(),
        highRateLimits: z.boolean().exactOptional(),
        ipRanges: z
          .array(
            z.union([
              z
                .cidrv4()
                .regex(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
              z
                .cidrv6()
                .regex(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
            ]),
          )
          .exactOptional(),
        blockedContents: z
          .array(
            z.object({
              resource: z.union([
                z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
                z.literal('*'),
              ]),
              scope: z.string().min(1),
            }),
          )
          .exactOptional(),
        allowedContents: z
          .array(
            z.object({
              resource: z.union([
                z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
                z.literal('*'),
              ]),
              scope: z.string().min(1),
            }),
          )
          .exactOptional(),
        keepReposMetadataVisible: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Display name for the service account' }),
        description: z
          .string()
          .max(500)
          .meta({ description: 'Optional description of what this service account is used for' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', z.object({ name: z.string(), serviceAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId',
    sValidator('param', z.object({ name: z.string(), serviceAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    sValidator('param', z.object({ name: z.string(), serviceAccountId: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .min(1)
          .max(100)
          .default('API Token')
          .meta({ description: 'Display name for the token' })
          .exactOptional(),
        permissions: z
          .array(
            z.enum([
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
          )
          .default([])
          .meta({ description: 'Org-wide permissions for this token' })
          .exactOptional(),
        repoIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .meta({
            description:
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          })
          .exactOptional(),
        repoPermissions: z
          .array(z.enum(['repo.content.read', 'repo.write']))
          .default([])
          .meta({ description: 'Permissions granted on the selected `repoIds`.' })
          .exactOptional(),
        resourceGroupIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .meta({
            description:
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          })
          .exactOptional(),
        resourceGroupPermissions: z
          .array(z.enum(['repo.content.read', 'repo.write']))
          .default([])
          .meta({
            description:
              'Permissions granted on the repositories of the selected `resourceGroupIds`.',
          })
          .exactOptional(),
        userPermissions: z
          .array(z.literal('user.gated-repos-requests.write'))
          .default([])
          .meta({ description: 'Permissions on the service account itself.' })
          .exactOptional(),
        endpointPatterns: z
          .array(
            z
              .string()
              .regex(/^[^.?()\]\\[{}]+$/)
              .max(256),
          )
          .max(20)
          .default([])
          .meta({
            description:
              "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          })
          .exactOptional(),
        skipNetworkSecurity: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
          })
          .exactOptional(),
        canReadGatedRepos: z
          .boolean()
          .default(false)
          .meta({ description: 'Read contents of gated repos the service account has access to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      z.object({ name: z.string(), serviceAccountId: z.string(), tokenId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      z.object({ name: z.string(), serviceAccountId: z.string(), tokenId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'New display name for the token' })
          .exactOptional(),
        permissions: z
          .array(
            z.enum([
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
          )
          .meta({ description: 'Org-wide permissions for this token' })
          .exactOptional(),
        repoIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .meta({
            description:
              'Repositories to grant `repoPermissions` on. Can be repositories owned by the organization or any public repository. These override the org-wide and resource-group permissions.',
          })
          .exactOptional(),
        repoPermissions: z
          .array(z.enum(['repo.content.read', 'repo.write']))
          .meta({ description: 'Permissions granted on the selected `repoIds`.' })
          .exactOptional(),
        resourceGroupIds: z
          .array(
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          )
          .meta({
            description:
              'Resource groups of the organization to grant `resourceGroupPermissions` on. Applies to every repository currently or later in those resource groups, and overrides the org-wide permissions.',
          })
          .exactOptional(),
        resourceGroupPermissions: z
          .array(z.enum(['repo.content.read', 'repo.write']))
          .meta({
            description:
              'Permissions granted on the repositories of the selected `resourceGroupIds`.',
          })
          .exactOptional(),
        userPermissions: z
          .array(z.literal('user.gated-repos-requests.write'))
          .meta({ description: 'Permissions on the service account itself.' })
          .exactOptional(),
        endpointPatterns: z
          .array(
            z
              .string()
              .regex(/^[^.?()\]\\[{}]+$/)
              .max(256),
          )
          .max(20)
          .meta({
            description:
              "Inference endpoint name patterns (wildcards allowed, e.g. `gpt2-*`) restricting the token's org-wide Inference Endpoint permissions to matching endpoints. Empty means all endpoints.",
          })
          .exactOptional(),
        skipNetworkSecurity: z
          .boolean()
          .meta({
            description:
              "Exempt this token from the org's Network Security enforcement (IP allowlist and content access policy). Enterprise Plus only, and requires the `org.networkSecurity.write` permission.",
          })
          .exactOptional(),
        canReadGatedRepos: z
          .boolean()
          .meta({ description: 'Read contents of gated repos the service account has access to.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    sValidator(
      'param',
      z.object({ name: z.string(), serviceAccountId: z.string(), tokenId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', z.object({ name: z.string(), serviceAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    sValidator('param', z.object({ name: z.string(), serviceAccountId: z.string() })),
    sValidator(
      'json',
      z.object({
        issuerUrl: z
          .url()
          .meta({
            description:
              'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
          }),
        claims: z
          .record(
            z.string(),
            z
              .union([
                z.object({ kind: z.literal('eq'), value: z.string() }),
                z.object({ kind: z.literal('prefix'), value: z.string().min(1) }),
              ])
              .meta({
                description: 'The claim must equal `value` (`eq`) or start with it (`prefix`).',
              }),
          )
          .meta({
            description:
              'Claims the OIDC token must match, by claim name. At least one is required.',
          }),
        capabilities: z
          .array(z.enum(['inference-api', 'request-gated-repos']))
          .meta({
            description:
              'Scopes granted to matching tokens on top of `gated-repos` (read the gated repos the account has access to).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    sValidator(
      'param',
      z.object({ name: z.string(), serviceAccountId: z.string(), publisherId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/avatar',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        redirect: z
          .string()
          .meta({ description: 'Redirect to the avatar url instead of returning it' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/members',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        email: z
          .email()
          .regex(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(500)
          .exactOptional(),
        includeExternal: z
          .string()
          .meta({ description: 'Include external collaborators. Only honored for org admins.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/role',
    sValidator('param', z.object({ name: z.string(), username: z.string() })),
    sValidator(
      'json',
      z.object({
        role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access']),
        resourceGroups: z
          .array(
            z.object({
              id: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
              role: z.enum(['admin', 'write', 'contributor', 'read', 'no_access', 'inherit']),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/members/:username/account-type',
    sValidator('param', z.object({ name: z.string(), username: z.string() })),
    sValidator('json', z.object({ accountType: z.enum(['member', 'external']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ServiceProviderConfig',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/ResourceTypes',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Schemas/:schemaId',
    sValidator('param', z.object({ name: z.string(), schemaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        filter: z
          .string()
          .default('')
          .meta({
            description:
              'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Users',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.string())
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        userName: z
          .string()
          .regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .min(2)
          .max(42)
          .meta({
            description:
              'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          }),
        emails: z
          .array(
            z.object({
              value: z
                .email()
                .regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
            }),
          )
          .length(1),
        name: z.object({ givenName: z.string().min(1), familyName: z.string().min(1) }),
        active: z.boolean().default(true).exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'External ID for the user, it must be unique within the organization and is required for managed users',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.string())
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        userName: z
          .string()
          .regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .min(2)
          .max(42)
          .meta({
            description:
              'Username for the user, it should respect the hub rules: No consecutive dashes, No digit-only, Does not start or end with a dash, Only dashes, letters or numbers, Not 24 chars hex string',
          }),
        emails: z
          .array(
            z.object({
              value: z
                .email()
                .regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
            }),
          )
          .max(1),
        name: z.object({ givenName: z.string().min(1), familyName: z.string().min(1) }),
        active: z.boolean().default(true).exactOptional(),
        externalId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        Operations: z.array(
          z.object({
            op: z.string(),
            path: z
              .enum([
                'active',
                'externalId',
                'userName',
                'emails[type eq "work"].value',
                'name.givenName',
                'name.familyName',
              ])
              .exactOptional(),
            value: z.any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        filter: z.string().default('').exactOptional(),
        excludedAttributes: z.literal('members').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim/v2/Groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z.string(),
        externalId: z.string().exactOptional(),
        members: z
          .array(
            z.object({
              value: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
            }),
          )
          .meta({ description: 'Array of SCIM user ids' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator('query', z.object({ excludedAttributes: z.literal('members').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:schemas:core:2.0:Group'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
        displayName: z.string(),
        externalId: z.string().exactOptional(),
        members: z.array(
          z.object({
            value: z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        Operations: z.array(
          z.union([
            z.object({
              op: z.string(),
              path: z.string(),
              value: z.array(z.object({ value: z.string() })).exactOptional(),
            }),
            z.object({ op: z.string(), path: z.string().exactOptional(), value: z.any() }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        filter: z
          .string()
          .default('')
          .meta({
            description:
              'You can filter results using the equals operator (eq) to find items that match specific values like `id`, `userName`, `emails`, and `externalId`. For example, to find a user named Bob, use this search: `?filter=userName%20eq%20Bob`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Users',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.string())
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        userName: z
          .string()
          .meta({ description: 'IdP username. Ignored: the user is matched by confirmed email' }),
        emails: z
          .array(
            z.object({
              value: z
                .email()
                .regex(
                  /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
            }),
          )
          .length(1),
        active: z.boolean().default(true).exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'IdP SCIM identifier, used to look the user up. SSO login matches the SAML NameID or OIDC sub separately',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.string())
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:User']] }),
        active: z.boolean().default(true).exactOptional(),
        externalId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Users/:userId',
    sValidator('param', z.object({ name: z.string(), userId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        Operations: z.array(
          z.object({
            op: z
              .string()
              .meta({
                description: '`remove` operation is not supported for non-managed organizations',
              }),
            path: z
              .enum([
                'active',
                'externalId',
                'userName',
                'emails[type eq "work"].value',
                'name.givenName',
                'name.familyName',
              ])
              .exactOptional(),
            value: z.any(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        filter: z.string().default('').exactOptional(),
        excludedAttributes: z.literal('members').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/scim-provisioning/v2/Groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z.string(),
        externalId: z.string().exactOptional(),
        members: z
          .array(
            z.object({
              value: z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
            }),
          )
          .meta({ description: 'Array of SCIM user ids' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator('query', z.object({ excludedAttributes: z.literal('members').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:schemas:core:2.0:Group'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:schemas:core:2.0:Group']] }),
        displayName: z.string(),
        externalId: z.string().exactOptional(),
        members: z.array(
          z.object({
            value: z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    sValidator('param', z.object({ name: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        schemas: z
          .array(z.literal('urn:ietf:params:scim:api:messages:2.0:PatchOp'))
          .min(1)
          .meta({ examples: [['urn:ietf:params:scim:api:messages:2.0:PatchOp']] }),
        Operations: z.array(
          z.union([
            z.object({
              op: z.string(),
              path: z.string(),
              value: z.array(z.object({ value: z.string() })).exactOptional(),
            }),
            z.object({ op: z.string(), path: z.string().exactOptional(), value: z.any() }),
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
      z.object({
        service: z
          .string()
          .min(1)
          .meta({ description: 'Registry service identifier — placed in the JWT `aud` claim.' }),
        scope: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({
            description:
              'Docker Distribution scope(s), e.g. `repository:org/img:push,pull`. May be repeated.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reply',
    sValidator('param', z.object({ slug: z.string(), commentId: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/reaction',
    sValidator('param', z.object({ slug: z.string(), commentId: z.string() })),
    sValidator(
      'json',
      z.object({
        reaction: z.enum(['🔥', '🚀', '👀', '❤️', '🤗', '😎', '➕', '🧠', '👍', '🤝', '😔', '🤯']),
        action: z.enum(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/hide',
    sValidator('param', z.object({ slug: z.string(), commentId: z.string() })),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['Spam', 'Abuse', 'Graphic Content', 'Resolved', 'Off-Topic', 'Low Quality'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:slug/comment/:commentId/edit',
    sValidator('param', z.object({ slug: z.string(), commentId: z.string() })),
    sValidator('json', z.object({ content: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reply',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), commentId: z.string() }),
    ),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/reaction',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), commentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        reaction: z.enum(['🔥', '🚀', '👀', '❤️', '🤗', '😎', '➕', '🧠', '👍', '🤝', '😔', '🤯']),
        action: z.enum(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/hide',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), commentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['Spam', 'Abuse', 'Graphic Content', 'Resolved', 'Off-Topic', 'Low Quality'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/comment/:commentId/edit',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), commentId: z.string() }),
    ),
    sValidator('json', z.object({ content: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blog/:namespace/:slug/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the blog to. If null, the blog is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog/zh',
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        community_sort: z.enum(['trending', 'recent']).default('trending').exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/docs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/docs/search',
    sValidator(
      'query',
      z.object({
        q: z.string().max(250),
        product: z
          .enum([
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
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/docs/search/full-text',
    sValidator(
      'query',
      z.object({
        q: z.string().max(250),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(9)
          .exactOptional(),
        domain: z.string().max(100).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/whoami-v2', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:name/billing/usage-v2',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(9007199254740991),
        ),
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(9007199254740991),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-resource-group',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T00:00:00.000Z')
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T20:21:48.728Z')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage-by-inference-session',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T00:00:00.000Z')
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T20:21:48.729Z')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/inference',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        startDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T00:00:00.000Z')
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T20:21:48.729Z')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(31),
          )
          .default(7)
          .meta({ description: 'Number of daily periods per page' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/usage/live',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/billing/credits',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.object({ amountUsd: z.int().min(5).max(5000) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/credits', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/settings/billing/prepaid-credits/purchase-link',
    sValidator('json', z.object({ amountUsd: z.int().min(5).max(5000) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-v2',
    sValidator(
      'query',
      z.object({
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(9007199254740991),
        ),
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(9007199254740991),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/billing/usage-by-inference-session',
    sValidator(
      'query',
      z.object({
        startDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T00:00:00.000Z')
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .default('2026-12-01T20:21:48.729Z')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/settings/billing/usage/jobs', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/billing/usage/live', (c) => { throw new Error('Not implemented') })
  .get('/api/settings/metrics/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/users/:username/billing/usage/live',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/overview',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/socials',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/avatar',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        redirect: z
          .string()
          .meta({ description: 'Redirect to the avatar url instead of returning it' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/likes',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: 'Max number of likes to return' })
          .exactOptional(),
        cursor: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({
            description:
              'Cursor for pagination. Always check to see if more results, a page can be empty or not filled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/followers',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(500)
          .meta({ description: 'Max number of followers to return' })
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('followedAt')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:username/following/orgs',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({ description: 'Cursor for pagination' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:name/socials',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/avatars/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/auth-check/:perms',
    sValidator(
      'param',
      z.object({ namespace: z.string(), perms: z.enum(['read', 'write', 'infer']) }),
    ),
    sValidator(
      'query',
      z.object({
        own: z.string().exactOptional(),
        is_creator: z.string().exactOptional(),
        creator_id: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        incur_cost: z.string().exactOptional(),
        resource_group_id: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        repo_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        endpoint: z.string(),
        perms: z.enum(['read', 'write', 'infer']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        own: z.string().exactOptional(),
        is_creator: z.string().exactOptional(),
        creator_id: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        incur_cost: z.string().exactOptional(),
        resource_group_id: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        repo_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/auth-check/:perms',
    sValidator('param', z.object({ namespace: z.string(), perms: z.enum(['read', 'write']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/auth-check/:perms',
    sValidator(
      'param',
      z.object({ namespace: z.string(), jobId: z.string(), perms: z.enum(['read', 'write']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/likers',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('likedAt')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/likers',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('likedAt')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/likers',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('likedAt')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/likers',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('likedAt')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/treesize/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/safetensors-metadata/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/lfs-files',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.enum(['size', 'pushedAt']).default('size').exactOptional(),
        xet: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/lfs-files',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.enum(['size', 'pushedAt']).default('size').exactOptional(),
        xet: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/lfs-files',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        sort: z.enum(['size', 'pushedAt']).default('size').exactOptional(),
        xet: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        deletions: z.object({
          sha: z.array(z.string()).min(1).max(1000),
          rewriteHistory: z.boolean().default(true).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        deletions: z.object({
          sha: z.array(z.string()).min(1).max(1000),
          rewriteHistory: z.boolean().default(true).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        deletions: z.object({
          sha: z.array(z.string()).min(1).max(1000),
          rewriteHistory: z.boolean().default(true).exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/lfs-files/:sha',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), sha: z.string() })),
    sValidator('query', z.object({ rewriteHistory: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/lfs-files/:sha',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), sha: z.string() })),
    sValidator('query', z.object({ rewriteHistory: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/lfs-files/:sha',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), sha: z.string() })),
    sValidator('query', z.object({ rewriteHistory: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        target: z.object({
          type: z.enum(['model', 'space', 'dataset', 'kernel']),
          name: z.string().min(1),
        }),
        files: z
          .array(
            z.object({
              xetHash: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              sha256: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              filename: z.string().max(1000).exactOptional(),
            }),
          )
          .min(1)
          .max(1000),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        target: z.object({
          type: z.enum(['model', 'space', 'dataset', 'kernel']),
          name: z.string().min(1),
        }),
        files: z
          .array(
            z.object({
              xetHash: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              sha256: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              filename: z.string().max(1000).exactOptional(),
            }),
          )
          .min(1)
          .max(1000),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        target: z.object({
          type: z.enum(['model', 'space', 'dataset', 'kernel']),
          name: z.string().min(1),
        }),
        files: z
          .array(
            z.object({
              xetHash: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              sha256: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              filename: z.string().max(1000).exactOptional(),
            }),
          )
          .min(1)
          .max(1000),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        target: z.object({
          type: z.enum(['model', 'space', 'dataset', 'kernel']),
          name: z.string().min(1),
        }),
        files: z
          .array(
            z.object({
              xetHash: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              sha256: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              filename: z.string().max(1000).exactOptional(),
            }),
          )
          .min(1)
          .max(1000),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/lfs-files/duplicate',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        target: z.object({
          type: z.enum(['model', 'space', 'dataset', 'kernel']),
          name: z.string().min(1),
        }),
        files: z
          .array(
            z.object({
              xetHash: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              sha256: z
                .string()
                .regex(/^[0-9a-fA-F]{64}$/)
                .length(64),
              filename: z.string().max(1000).exactOptional(),
            }),
          )
          .min(1)
          .max(1000),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/commits/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-9007199254740991).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('formatted')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/commits/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-9007199254740991).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('formatted')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/commits/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-9007199254740991).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('formatted')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/refs',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('query', z.object({ include_prs: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/refs',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('query', z.object({ include_prs: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/refs',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('query', z.object({ include_prs: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/compare/:compare',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), compare: z.string() })),
    sValidator('query', z.object({ raw: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/compare/:compare',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), compare: z.string() })),
    sValidator('query', z.object({ raw: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/compare/:compare',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), compare: z.string() })),
    sValidator('query', z.object({ raw: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/paths-info/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        paths: z.union([z.array(z.string()).max(2000), z.string()]),
        expand: z
          .union([z.string(), z.boolean().default(false)])
          .meta({
            description: 'Expand the response with the last commit and security file status',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/paths-info/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        paths: z.union([z.array(z.string()).max(2000), z.string()]),
        expand: z
          .union([z.string(), z.boolean().default(false)])
          .meta({
            description: 'Expand the response with the last commit and security file status',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/paths-info/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        paths: z.union([z.array(z.string()).max(2000), z.string()]),
        expand: z
          .union([z.string(), z.boolean().default(false)])
          .meta({
            description: 'Expand the response with the last commit and security file status',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/preupload/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        files: z
          .array(z.object({ path: z.string(), size: z.number(), sample: z.string() }))
          .max(1000),
        gitAttributes: z
          .string()
          .meta({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          })
          .exactOptional(),
        gitIgnore: z
          .string()
          .meta({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/preupload/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        files: z
          .array(z.object({ path: z.string(), size: z.number(), sample: z.string() }))
          .max(1000),
        gitAttributes: z
          .string()
          .meta({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          })
          .exactOptional(),
        gitIgnore: z
          .string()
          .meta({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/preupload/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        files: z
          .array(z.object({ path: z.string(), size: z.number(), sample: z.string() }))
          .max(1000),
        gitAttributes: z
          .string()
          .meta({
            description:
              'Provide this parameter if you plan to modify `.gitattributes` yourself at the same time as uploading LFS files. Note that this is not needed if you solely rely on automatic LFS detection from HF: the commit endpoint will automatically edit the `.gitattributes` file to track the files passed to its `lfsFiles` param.',
          })
          .exactOptional(),
        gitIgnore: z
          .string()
          .meta({
            description:
              'Content of the .gitignore file for the revision. Optional, otherwise takes the existing content of `.gitignore` for the revision.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-write-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-write-token',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-write-token',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/xet-read-token/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/xet-read-token',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/xet-read-token',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/commit/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        create_pr: z
          .string()
          .meta({ description: 'Whether to create a pull request from the commit' })
          .exactOptional(),
        hot_reload: z
          .string()
          .meta({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z
          .enum(['application/json', 'application/x-ndjson'])
          .default('application/x-ndjson')
          .meta({ description: '`application/x-ndjson` if you to commit by json lines' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/commit/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        create_pr: z
          .string()
          .meta({ description: 'Whether to create a pull request from the commit' })
          .exactOptional(),
        hot_reload: z
          .string()
          .meta({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z
          .enum(['application/json', 'application/x-ndjson'])
          .default('application/x-ndjson')
          .meta({ description: '`application/x-ndjson` if you to commit by json lines' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/commit/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'query',
      z.object({
        create_pr: z
          .string()
          .meta({ description: 'Whether to create a pull request from the commit' })
          .exactOptional(),
        hot_reload: z
          .string()
          .meta({
            description:
              'For Spaces, whether to try to hot reload the commit (only for single python files updates)',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z
          .enum(['application/json', 'application/x-ndjson'])
          .default('application/x-ndjson')
          .meta({ description: '`application/x-ndjson` if you to commit by json lines' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ tag: z.string(), message: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ tag: z.string(), message: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ tag: z.string(), message: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/tag/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        startingPoint: z.string().meta({ description: 'The commit to start from' }).exactOptional(),
        emptyBranch: z
          .boolean()
          .default(false)
          .meta({ description: 'Create an empty branch' })
          .exactOptional(),
        overwrite: z
          .boolean()
          .default(false)
          .meta({ description: 'Overwrite the branch if it already exists' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/models/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        startingPoint: z.string().meta({ description: 'The commit to start from' }).exactOptional(),
        emptyBranch: z
          .boolean()
          .default(false)
          .meta({ description: 'Create an empty branch' })
          .exactOptional(),
        overwrite: z
          .boolean()
          .default(false)
          .meta({ description: 'Overwrite the branch if it already exists' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator(
      'json',
      z.object({
        startingPoint: z.string().meta({ description: 'The commit to start from' }).exactOptional(),
        emptyBranch: z
          .boolean()
          .default(false)
          .meta({ description: 'Create an empty branch' })
          .exactOptional(),
        overwrite: z
          .boolean()
          .default(false)
          .meta({ description: 'Overwrite the branch if it already exists' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/datasets/:namespace/:repo/branch/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/resource-group',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the repository to. If null, the repository is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/super-squash/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ message: z.string().max(500).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/super-squash/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ message: z.string().max(500).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/super-squash/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    sValidator('json', z.object({ message: z.string().max(500).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/models/:namespace/:repo/settings',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        private: z.boolean().exactOptional(),
        visibility: z
          .enum(['private', 'public', 'protected'])
          .meta({ description: 'Repository visibility. `protected` is only supported for Spaces.' })
          .exactOptional(),
        discussionsDisabled: z.boolean().exactOptional(),
        discussionsSorting: z.enum(['recently-created', 'trending', 'reactions']).exactOptional(),
        gated: z.union([z.literal(false), z.enum(['auto', 'manual'])]).exactOptional(),
        orgMembersGated: z
          .boolean()
          .meta({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          })
          .exactOptional(),
        gatedProfileSharing: z
          .union([
            z.object({ username: z.literal(true), email: z.boolean() }),
            z.object({ username: z.literal(false), email: z.literal(false) }),
          ])
          .meta({
            description:
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          })
          .exactOptional(),
        gatedNotificationsEmail: z
          .email()
          .regex(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .exactOptional(),
        gatedNotificationsMode: z.enum(['bulk', 'real-time']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/settings',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        private: z.boolean().exactOptional(),
        visibility: z
          .enum(['private', 'public', 'protected'])
          .meta({ description: 'Repository visibility. `protected` is only supported for Spaces.' })
          .exactOptional(),
        discussionsDisabled: z.boolean().exactOptional(),
        discussionsSorting: z.enum(['recently-created', 'trending', 'reactions']).exactOptional(),
        gated: z.union([z.literal(false), z.enum(['auto', 'manual'])]).exactOptional(),
        orgMembersGated: z
          .boolean()
          .meta({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          })
          .exactOptional(),
        gatedProfileSharing: z
          .union([
            z.object({ username: z.literal(true), email: z.boolean() }),
            z.object({ username: z.literal(false), email: z.literal(false) }),
          ])
          .meta({
            description:
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          })
          .exactOptional(),
        gatedNotificationsEmail: z
          .email()
          .regex(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .exactOptional(),
        gatedNotificationsMode: z.enum(['bulk', 'real-time']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/datasets/:namespace/:repo/settings',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        private: z.boolean().exactOptional(),
        visibility: z
          .enum(['private', 'public', 'protected'])
          .meta({ description: 'Repository visibility. `protected` is only supported for Spaces.' })
          .exactOptional(),
        discussionsDisabled: z.boolean().exactOptional(),
        discussionsSorting: z.enum(['recently-created', 'trending', 'reactions']).exactOptional(),
        gated: z.union([z.literal(false), z.enum(['auto', 'manual'])]).exactOptional(),
        orgMembersGated: z
          .boolean()
          .meta({
            description:
              'If true, members of the owning org (except admins) must also go through the gated access-request flow.',
          })
          .exactOptional(),
        gatedProfileSharing: z
          .union([
            z.object({ username: z.literal(true), email: z.boolean() }),
            z.object({ username: z.literal(false), email: z.literal(false) }),
          ])
          .meta({
            description:
              'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
          })
          .exactOptional(),
        gatedNotificationsEmail: z
          .email()
          .regex(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .exactOptional(),
        gatedNotificationsMode: z.enum(['bulk', 'real-time']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: z.string(),
        repo: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: z.string(),
        repo: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        issuerUrl: z
          .url()
          .meta({
            description:
              'URL of the OIDC issuer, e.g. `https://token.actions.githubusercontent.com`.',
          }),
        claims: z
          .record(
            z.string(),
            z
              .union([
                z.object({ kind: z.literal('eq'), value: z.string() }),
                z.object({ kind: z.literal('prefix'), value: z.string().min(1) }),
              ])
              .meta({
                description: 'The claim must equal `value` (`eq`) or start with it (`prefix`).',
              }),
          )
          .meta({
            description:
              'Claims the OIDC token must match, by claim name. At least one is required.',
          }),
        permissions: z
          .array(z.enum(['repo.content.read', 'repo.content.write']))
          .min(1)
          .meta({
            description:
              'Permissions granted on the repo to matching tokens. Defaults to `["repo.content.write"]`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels', 'buckets', 'containers']),
        namespace: z.string(),
        repo: z.string(),
        publisherId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          })
          .exactOptional(),
        recursive: z
          .string()
          .meta({ description: 'If true, returns the tree recursively.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: '1.000 by default, 100 by default for expand=true' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          })
          .exactOptional(),
        recursive: z
          .string()
          .meta({ description: 'If true, returns the tree recursively.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: '1.000 by default, 100 by default for expand=true' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/tree/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .string()
          .meta({
            description:
              'If true, returns returns associated commit data for each entry and security scanner metadata.',
          })
          .exactOptional(),
        recursive: z
          .string()
          .meta({ description: 'If true, returns the tree recursively.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9007199254740991),
          )
          .meta({ description: '1.000 by default, 100 by default for expand=true' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/notebook/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/scan',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/scan',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/scan',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/scan',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        type: z.enum(['all', 'discussion', 'pull_request']).default('all').exactOptional(),
        status: z.enum(['all', 'open', 'closed']).default('all').exactOptional(),
        author: z
          .string()
          .regex(/^\b(?!\d+$)(?![0-9a-fA-F]{24}$)([a-zA-Z0-9]|-(?!-))+\b$/)
          .min(2)
          .max(42)
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .enum(['recently-created', 'trending', 'reactions'])
          .default('recently-created')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        title: z.string().min(3).max(200),
        description: z.string().max(65536),
        pullRequest: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/status',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({ status: z.enum(['open', 'closed']), comment: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/title',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator('json', z.object({ title: z.string().min(3).max(200) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/pin',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator('json', z.object({ pinned: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/merge',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator('json', z.object({ comment: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/discussions/:num/ref',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/discussions/:num/storage',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/ignore',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
      }),
    ),
    sValidator('json', z.object({ action: z.enum(['add', 'remove']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
        commentId: z.string(),
      }),
    ),
    sValidator('json', z.object({ content: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
        commentId: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['Spam', 'Abuse', 'Graphic Content', 'Resolved', 'Off-Topic', 'Low Quality'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'spaces', 'datasets', 'kernels']),
        namespace: z.string(),
        repo: z.string(),
        num: z.string(),
        commentId: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reaction: z.enum(['🔥', '🚀', '👀', '❤️', '🤗', '😎', '➕', '🧠', '👍', '🤝', '😔', '🤯']),
        action: z.enum(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels',
    sValidator(
      'query',
      z.object({
        search: z.string().meta({ description: 'Filter by search term' }).exactOptional(),
        author: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({ description: 'Filter by author' })
          .exactOptional(),
        id: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({ description: 'Filter by ID' })
          .exactOptional(),
        arxivIds: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({ description: 'Filter by Arxiv ID' })
          .exactOptional(),
        filter: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .meta({ description: 'Filter by tags' })
          .exactOptional(),
        sort: z
          .enum(['downloads', 'likes', 'lastModified', 'trendingScore', 'likes30d', '_id', 'id'])
          .default('trendingScore')
          .meta({ description: 'Sort field (e.g. downloads, likes, lastModified, trendingScore)' })
          .exactOptional(),
        direction: z
          .enum(['1', '-1'])
          .default('-1')
          .meta({ description: 'Sort direction: 1 for ascending, -1 for descending' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .meta({ description: 'Maximum number of results to return' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from Link header' })
          .exactOptional(),
        full: z
          .stringbool()
          .meta({
            description:
              'Return full kernel info including author, sha, lastModified, files, gated',
          })
          .exactOptional(),
        gated: z.stringbool().meta({ description: 'Filter by gated' }).exactOptional(),
        expand: z
          .union([
            z.enum([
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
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
          ])
          .meta({ description: 'Display specific fields in the response' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kernels/:namespace/:repo/revision/:rev',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), rev: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kernels/access-request/approve',
    sValidator(
      'json',
      z.object({ namespace: z.string().min(1), sendEmail: z.boolean().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/leaderboard',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        task_id: z.string().exactOptional(),
        max_params: z.string().exactOptional(),
        base_model: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/jwt',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        write: z.string().exactOptional(),
        expiration: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          })
          .exactOptional(),
        expires_in: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(86400),
          )
          .meta({
            description:
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          })
          .exactOptional(),
        encrypted: z.string().exactOptional(),
        inference_api: z.string().exactOptional(),
        include_pro_status: z
          .string()
          .meta({ description: 'Use billing_details instead.', deprecated: true })
          .exactOptional(),
        billing_details: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/jwt',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        write: z.string().exactOptional(),
        expiration: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          })
          .exactOptional(),
        expires_in: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(86400),
          )
          .meta({
            description:
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          })
          .exactOptional(),
        encrypted: z.string().exactOptional(),
        inference_api: z.string().exactOptional(),
        include_pro_status: z
          .string()
          .meta({ description: 'Use billing_details instead.', deprecated: true })
          .exactOptional(),
        billing_details: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/jwt',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        write: z.string().exactOptional(),
        expiration: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({
            description:
              'Requested expiration datetime, capped at the default (10 minutes with write, 24 hours for spaces, 1 hour otherwise). Use expires_in instead.',
            deprecated: true,
          })
          .exactOptional(),
        expires_in: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(86400),
          )
          .meta({
            description:
              'Requested lifetime in seconds, capped at the default (600s with write, 86400s for spaces, 3600s otherwise)',
          })
          .exactOptional(),
        encrypted: z.string().exactOptional(),
        inference_api: z.string().exactOptional(),
        include_pro_status: z
          .string()
          .meta({ description: 'Use billing_details instead.', deprecated: true })
          .exactOptional(),
        billing_details: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/agent-harnesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/models-tags-by-type',
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets-tags-by-type',
    sValidator(
      'query',
      z.object({
        type: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trending',
    sValidator(
      'query',
      z.object({
        type: z.enum(['all', 'model', 'space', 'dataset']).default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quicksearch',
    sValidator(
      'query',
      z.object({
        q: z.string().default('').exactOptional(),
        limit: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(20),
            ),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(20),
            ),
          ])
          .exactOptional(),
        lang: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        library: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        type: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        orgsFilter: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['own', 'unwatched'])),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        reposFilter: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access'])),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        pipelines: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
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
            z.union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ]),
          ])
          .meta({ description: 'Comma-separated or array of pipeline types' })
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(
                  /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
                ),
            ),
          )
          .default([])
          .meta({
            description:
              'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          })
          .exactOptional(),
        namespace: z.string().meta({ description: 'Namespace to filter by' }).exactOptional(),
        includeInvitees: z.union([z.stringbool(), z.string()]).exactOptional(),
        repoName: z.string().exactOptional(),
        repoType: z
          .union([
            z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            z.string(),
          ])
          .exactOptional(),
        discussionId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        discussionCollectionName: z.string().exactOptional(),
        spacesTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quicksearch',
    sValidator(
      'query',
      z.object({
        q: z.string().default('').exactOptional(),
        limit: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(20),
            ),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(20),
            ),
          ])
          .exactOptional(),
        lang: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        library: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        type: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        orgsFilter: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['own', 'unwatched'])),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        reposFilter: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access'])),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        pipelines: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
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
            z.union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ]),
          ])
          .meta({ description: 'Comma-separated or array of pipeline types' })
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(
                  /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
                ),
            ),
          )
          .default([])
          .meta({
            description:
              'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          })
          .exactOptional(),
        namespace: z.string().meta({ description: 'Namespace to filter by' }).exactOptional(),
        includeInvitees: z.union([z.stringbool(), z.string()]).exactOptional(),
        repoName: z.string().exactOptional(),
        repoType: z
          .union([
            z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            z.string(),
          ])
          .exactOptional(),
        discussionId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        discussionCollectionName: z.string().exactOptional(),
        spacesTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        q: z.string().default('').exactOptional(),
        limit: z.union([z.int().min(1).max(20), z.int().min(1).max(20)]).exactOptional(),
        lang: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        library: z
          .union([
            z.enum([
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
            z.string(),
          ])
          .exactOptional(),
        type: z
          .union([
            z.array(
              z.enum([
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
            z.array(z.string()),
          ])
          .exactOptional(),
        orgsFilter: z
          .union([z.array(z.enum(['own', 'unwatched'])), z.array(z.string())])
          .exactOptional(),
        reposFilter: z
          .union([
            z.array(z.enum(['skip_disabled', 'skip_gated', 'own', 'own_orgs', 'granted_access'])),
            z.array(z.string()),
          ])
          .exactOptional(),
        pipelines: z
          .union([
            z.array(
              z.enum([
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
            z.union([z.string(), z.array(z.string())]),
          ])
          .meta({ description: 'Comma-separated or array of pipeline types' })
          .exactOptional(),
        exclude: z
          .array(
            z
              .string()
              .regex(
                /^(spaces|models|datasets|papers|collections|users|orgs|buckets|containers|kernels|blog)\/.*/,
              ),
          )
          .default([])
          .meta({
            description:
              'Array of excluded resources: spaces/repo, models/repo, datasets/repo, papers/paperId, collections/collectionId, users/username, orgs/orgName, buckets/bucketName, containers/containerName, kernels/repo, blog/blogSlug',
          })
          .exactOptional(),
        namespace: z.string().meta({ description: 'Namespace to filter by' }).exactOptional(),
        includeInvitees: z.union([z.boolean(), z.string()]).exactOptional(),
        repoName: z.string().exactOptional(),
        repoType: z
          .union([
            z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            z.string(),
          ])
          .exactOptional(),
        discussionId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .exactOptional(),
        discussionCollectionName: z.string().exactOptional(),
        spacesTags: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/search/full-text',
    sValidator(
      'query',
      z.object({
        q: z.string().max(250).default('').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(0)
          .exactOptional(),
        type: z
          .union([
            z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])),
            ),
          ])
          .exactOptional(),
        filter: z.string().max(600).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spaces/hardware', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/templates', (c) => { throw new Error('Not implemented') })
  .get('/api/spaces/zero-gpu/quota', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
        description: z.string().exactOptional(),
        value: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/secrets',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('json', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
        description: z.string().exactOptional(),
        value: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/variables',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('json', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/duplicate',
    sValidator(
      'param',
      z.object({ repoType: z.literal('spaces'), namespace: z.string(), repo: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        repository: z.string(),
        private: z.boolean().exactOptional(),
        visibility: z.enum(['private', 'public', 'protected']).exactOptional(),
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .exactOptional(),
        hardware: z
          .enum([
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
          ])
          .default('')
          .exactOptional(),
        sleepTimeSeconds: z
          .union([z.int().gt(0).max(9007199254740991), z.literal(-1)])
          .exactOptional(),
        secrets: z
          .array(
            z.object({
              key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
              description: z.string().exactOptional(),
              value: z.string(),
            }),
          )
          .default([])
          .exactOptional(),
        variables: z
          .array(
            z.object({
              key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
              description: z.string().exactOptional(),
              value: z.string(),
            }),
          )
          .default([])
          .exactOptional(),
        volumes: z
          .array(
            z.object({
              type: z.enum(['bucket', 'model', 'dataset', 'space']),
              source: z
                .string()
                .meta({
                  description:
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                }),
              mountPath: z
                .string()
                .regex(/^\/.*/)
                .meta({ description: "Mount path inside the container, e.g. '/data'" }),
              revision: z
                .string()
                .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                .exactOptional(),
              readOnly: z
                .boolean()
                .meta({
                  description: 'Read-only mount (true for repos, false default for buckets)',
                })
                .exactOptional(),
              path: z
                .string()
                .meta({
                  description:
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'HuggingFace Buckets or Repos to mount as volumes in the duplicated Space.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:repoType/:namespace/:repo/duplicate/status',
    sValidator(
      'param',
      z.object({
        repoType: z.enum(['models', 'datasets', 'spaces']),
        namespace: z.string(),
        repo: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/create',
    sValidator(
      'json',
      z.xor([
        z.object({
          name: z.string(),
          organization: z.string().nullable().exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the repository is hosted.' })
            .exactOptional(),
          license: z
            .enum([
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
            ])
            .meta({
              description:
                "The license of the repository. You can select 'Other' if your license is not in the list",
            })
            .exactOptional(),
          license_name: z
            .string()
            .regex(/^[a-z0-9-.]+$/)
            .exactOptional(),
          license_link: z
            .union([z.literal('LICENSE'), z.literal('LICENSE.md'), z.url()])
            .exactOptional(),
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public', 'protected'])
            .meta({
              description:
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
            })
            .exactOptional(),
          resourceGroupId: z
            .union([
              z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
              z.null(),
            ])
            .exactOptional(),
          files: z
            .array(
              z.object({
                content: z.string(),
                path: z.string(),
                encoding: z.enum(['utf-8', 'base64']).exactOptional(),
              }),
            )
            .exactOptional(),
          type: z.literal('dataset'),
        }),
        z.object({
          name: z.string(),
          organization: z.string().nullable().exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the repository is hosted.' })
            .exactOptional(),
          license: z
            .enum([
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
            ])
            .meta({
              description:
                "The license of the repository. You can select 'Other' if your license is not in the list",
            })
            .exactOptional(),
          license_name: z
            .string()
            .regex(/^[a-z0-9-.]+$/)
            .exactOptional(),
          license_link: z
            .union([z.literal('LICENSE'), z.literal('LICENSE.md'), z.url()])
            .exactOptional(),
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public', 'protected'])
            .meta({
              description:
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
            })
            .exactOptional(),
          resourceGroupId: z
            .union([
              z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
              z.null(),
            ])
            .exactOptional(),
          files: z
            .array(
              z.object({
                content: z.string(),
                path: z.string(),
                encoding: z.enum(['utf-8', 'base64']).exactOptional(),
              }),
            )
            .exactOptional(),
          type: z.literal('model').default('model').exactOptional(),
        }),
        z.object({
          name: z.string(),
          organization: z.string().nullable().exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the repository is hosted.' })
            .exactOptional(),
          license: z
            .enum([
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
            ])
            .meta({
              description:
                "The license of the repository. You can select 'Other' if your license is not in the list",
            })
            .exactOptional(),
          license_name: z
            .string()
            .regex(/^[a-z0-9-.]+$/)
            .exactOptional(),
          license_link: z
            .union([z.literal('LICENSE'), z.literal('LICENSE.md'), z.url()])
            .exactOptional(),
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public', 'protected'])
            .meta({
              description:
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
            })
            .exactOptional(),
          resourceGroupId: z
            .union([
              z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
              z.null(),
            ])
            .exactOptional(),
          files: z
            .array(
              z.object({
                content: z.string(),
                path: z.string(),
                encoding: z.enum(['utf-8', 'base64']).exactOptional(),
              }),
            )
            .exactOptional(),
          type: z.literal('kernel'),
        }),
        z.object({
          name: z.string(),
          organization: z.string().nullable().exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the repository is hosted.' })
            .exactOptional(),
          license: z
            .enum([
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
            ])
            .meta({
              description:
                "The license of the repository. You can select 'Other' if your license is not in the list",
            })
            .exactOptional(),
          license_name: z
            .string()
            .regex(/^[a-z0-9-.]+$/)
            .exactOptional(),
          license_link: z
            .union([z.literal('LICENSE'), z.literal('LICENSE.md'), z.url()])
            .exactOptional(),
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Repository visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public', 'protected'])
            .meta({
              description:
                'Repository visibility. `protected` is only supported for Spaces. Cannot be specified along with private.',
            })
            .exactOptional(),
          resourceGroupId: z
            .union([
              z
                .string()
                .regex(/^[0-9a-fA-F]{24}$/)
                .length(24),
              z.null(),
            ])
            .exactOptional(),
          files: z
            .array(
              z.object({
                content: z.string(),
                path: z.string(),
                encoding: z.enum(['utf-8', 'base64']).exactOptional(),
              }),
            )
            .exactOptional(),
          type: z.literal('space'),
          template: z.string().exactOptional(),
          short_description: z.string().max(60).exactOptional(),
          hardware: z
            .enum([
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
            ])
            .meta({
              description:
                "The hardware flavor of the space. If you select 'zero-a10g' or 'zerogpu', the SDK must be Gradio.",
            })
            .exactOptional(),
          secrets: z
            .array(
              z.object({
                key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
                description: z.string().exactOptional(),
                value: z.string(),
              }),
            )
            .default([])
            .exactOptional(),
          variables: z
            .array(
              z.object({
                key: z.string().regex(/^[a-zA-Z][_a-zA-Z0-9]*$/),
                description: z.string().exactOptional(),
                value: z.string(),
              }),
            )
            .default([])
            .exactOptional(),
          sleepTimeSeconds: z
            .union([z.int().gt(0).max(9007199254740991), z.literal(-1)])
            .exactOptional(),
          volumes: z
            .array(
              z.object({
                type: z.enum(['bucket', 'model', 'dataset', 'space']),
                source: z
                  .string()
                  .meta({
                    description:
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  }),
                mountPath: z
                  .string()
                  .regex(/^\/.*/)
                  .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                revision: z
                  .string()
                  .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                  .exactOptional(),
                readOnly: z
                  .boolean()
                  .meta({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'HuggingFace Buckets or Repos to mount as volumes in the Space container.',
            })
            .exactOptional(),
          sdk: z
            .enum(['gradio', 'docker', 'static'])
            .meta({
              description:
                'The Space SDK. `static` is free for everyone. `gradio` and `docker` run on compute: on the free `cpu-basic` flavor they require a subscription (PRO for users, Team/Enterprise for orgs), while paid hardware only requires billing (a payment method and prepaid credits).',
            }),
          sdkVersion: z.string().nullable().exactOptional(),
          devModeEnabled: z.boolean().exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/repos/move',
    sValidator(
      'json',
      z.object({
        fromRepo: z.string().meta({ examples: ['black-forest-labs/FLUX.1-dev'] }),
        toRepo: z.string(),
        type: z
          .enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'])
          .default('model')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      z.object({
        repoType: z.literal('datasets'),
        namespace: z.string(),
        repo: z.string(),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id',
    sValidator(
      'param',
      z.object({
        repoType: z.literal('datasets'),
        namespace: z.string(),
        repo: z.string(),
        id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        title: z.string().max(200).exactOptional(),
        private: z.boolean().exactOptional(),
        sql: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide',
    sValidator(
      'param',
      z.object({
        repoType: z.literal('datasets'),
        namespace: z.string(),
        repo: z.string(),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:repoType/:namespace/:repo/sql-console/embed',
    sValidator(
      'param',
      z.object({ repoType: z.literal('datasets'), namespace: z.string(), repo: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        sql: z.string(),
        title: z.string().max(200),
        private: z.boolean().exactOptional(),
        views: z
          .array(z.object({ key: z.string(), displayName: z.string(), viewName: z.string() }))
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/spaces/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        range: z
          .string()
          .meta({ description: 'The range in bytes of the file to download' })
          .exactOptional(),
        accept: z
          .literal('application/vnd.xet-fileinfo+json')
          .meta({
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/datasets/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        range: z
          .string()
          .meta({ description: 'The range in bytes of the file to download' })
          .exactOptional(),
        accept: z
          .literal('application/vnd.xet-fileinfo+json')
          .meta({
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resolve-cache/models/:namespace/:repo/:rev/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        rev: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        range: z
          .string()
          .meta({ description: 'The range in bytes of the file to download' })
          .exactOptional(),
        accept: z
          .literal('application/vnd.xet-fileinfo+json')
          .meta({
            description:
              'Returns json information about the XET file info - if the file is a xet file',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/cancel',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/cancel',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/models/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        status: z.enum(['pending', 'accepted', 'rejected', 'reset']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(1000),
          )
          .default(1000)
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        q: z
          .string()
          .max(250)
          .meta({
            description:
              'Search requests by requester username, fullname, email, email domain or verified organization',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/datasets/:namespace/:repo/user-access-request/:status',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        status: z.enum(['pending', 'accepted', 'rejected', 'reset']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(1000),
          )
          .default(1000)
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
        q: z
          .string()
          .max(250)
          .meta({
            description:
              'Search requests by requester username, fullname, email, email domain or verified organization',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/handle',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          requestId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .meta({
              description:
                "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
            }),
        }),
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          userId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24),
        }),
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          user: z.string(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/handle',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          requestId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .meta({
              description:
                "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
            }),
        }),
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          userId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24),
        }),
        z.object({
          status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
          rejectionReason: z.string().max(200).exactOptional(),
          resetReason: z.string().max(200).exactOptional(),
          user: z.string(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
        rejectionReason: z.string().max(200).exactOptional(),
        resetReason: z.string().max(200).exactOptional(),
        requests: z
          .array(
            z.xor([
              z.object({
                requestId: z
                  .string()
                  .regex(/^[0-9a-fA-F]{24}$/)
                  .length(24)
                  .meta({
                    description:
                      "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                  }),
              }),
              z.object({
                userId: z
                  .string()
                  .regex(/^[0-9a-fA-F]{24}$/)
                  .length(24),
              }),
              z.object({ user: z.string() }),
            ]),
          )
          .min(1)
          .max(100),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        status: z.enum(['accepted', 'rejected', 'pending', 'reset']),
        rejectionReason: z.string().max(200).exactOptional(),
        resetReason: z.string().max(200).exactOptional(),
        requests: z
          .array(
            z.xor([
              z.object({
                requestId: z
                  .string()
                  .regex(/^[0-9a-fA-F]{24}$/)
                  .length(24)
                  .meta({
                    description:
                      "Id of the request as returned by the listing endpoint; the only identifier when the requester's profile is not shared",
                  }),
              }),
              z.object({
                userId: z
                  .string()
                  .regex(/^[0-9a-fA-F]{24}$/)
                  .length(24),
              }),
              z.object({ user: z.string() }),
            ]),
          )
          .min(1)
          .max(100),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/models/:namespace/:repo/user-access-request/grant',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z
        .object({
          userId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
          user: z.string().exactOptional(),
        })
        .meta({ description: 'The user to grant access to either by userId or user' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/datasets/:namespace/:repo/user-access-request/grant',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z
        .object({
          userId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
          user: z.string().exactOptional(),
        })
        .meta({ description: 'The user to grant access to either by userId or user' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        volumes: z
          .array(
            z.object({
              type: z.enum(['bucket', 'model', 'dataset', 'space']),
              source: z
                .string()
                .meta({
                  description:
                    "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                }),
              mountPath: z
                .string()
                .regex(/^\/.*/)
                .meta({ description: "Mount path inside the container, e.g. '/data'" }),
              revision: z
                .string()
                .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                .exactOptional(),
              readOnly: z
                .boolean()
                .meta({
                  description: 'Read-only mount (true for repos, false default for buckets)',
                })
                .exactOptional(),
              path: z
                .string()
                .meta({
                  description:
                    "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                })
                .exactOptional(),
            }),
          )
          .min(1),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:namespace/:repo/volumes',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/hardware',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        flavor: z.enum([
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
        sleepTimeSeconds: z
          .union([z.int().gt(0).max(9007199254740991), z.literal(-1)])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/sleeptime',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({ seconds: z.union([z.int().gt(0).max(9007199254740991), z.literal(-1)]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/logs/:logType',
    sValidator(
      'param',
      z.object({ namespace: z.string(), repo: z.string(), logType: z.enum(['build', 'run']) }),
    ),
    sValidator(
      'query',
      z.object({
        tail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .meta({ description: 'Maximum number of lines to return from the logs.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/events',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('query', z.object({ session_uuid: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:namespace/:repo/metrics',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/dev-mode',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('json', z.object({ enabled: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:namespace/:repo/custom-domain',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({ domain: z.string().regex(/^([a-z0-9]+(-[a-z0-9_]+)*\.)+[a-z]{2,}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/semantic-search',
    sValidator(
      'query',
      z.object({
        q: z.string().max(250).exactOptional(),
        category: z
          .enum([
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
          ])
          .exactOptional(),
        includeNonRunning: z.stringbool().exactOptional(),
        sdk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['gradio', 'docker', 'static', 'streamlit'])),
          )
          .exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        agents: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/featured',
    sValidator('query', z.object({ date: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/daily_papers',
    sValidator(
      'query',
      z.object({
        p: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        date: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .exactOptional(),
        week: z
          .string()
          .regex(/^\d{4}-W(0[1-9]|[1-4][0-9]|5[0-2])$/)
          .exactOptional(),
        month: z
          .string()
          .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
          .exactOptional(),
        submitter: z.string().exactOptional(),
        sort: z.enum(['publishedAt', 'trending']).default('publishedAt').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'Pagination cursor' }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/search',
    sValidator(
      'query',
      z.object({
        q: z.string().max(250).default('').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(120),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/index',
    sValidator(
      'json',
      z.object({
        arxivId: z
          .string()
          .regex(/^\d{4}\.\d{4,5}$/)
          .meta({ description: 'The arXiv ID of the paper to index (e.g. 2301.00001)' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/papers/:paperId',
    sValidator('param', z.object({ paperId: z.string() })),
    sValidator(
      'query',
      z.object({
        field: z
          .union([
            z.enum(['submissionDeadline', 'comments']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['submissionDeadline', 'comments'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment',
    sValidator('param', z.object({ paperId: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reply',
    sValidator('param', z.object({ paperId: z.string(), commentId: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/edit',
    sValidator('param', z.object({ paperId: z.string(), commentId: z.string() })),
    sValidator('json', z.object({ content: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/hide',
    sValidator('param', z.object({ paperId: z.string(), commentId: z.string() })),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['Spam', 'Abuse', 'Graphic Content', 'Resolved', 'Off-Topic', 'Low Quality'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/comment/:commentId/reaction',
    sValidator('param', z.object({ paperId: z.string(), commentId: z.string() })),
    sValidator(
      'json',
      z.object({
        reaction: z.enum(['🔥', '🚀', '👀', '❤️', '🤗', '😎', '➕', '🧠', '👍', '🤝', '😔', '🤯']),
        action: z.enum(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/links',
    sValidator('param', z.object({ paperId: z.string() })),
    sValidator(
      'json',
      z.object({
        projectPage: z.union([z.url(), z.null()]).exactOptional(),
        githubRepo: z.union([z.url(), z.null()]).exactOptional(),
        organizationId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/papers/:paperId/media',
    sValidator('param', z.object({ paperId: z.string() })),
    sValidator(
      'json',
      z.object({
        mediaUrls: z
          .array(
            z
              .string()
              .regex(
                /(^https:\/\/s3\.amazonaws\.com\/hf-hub-cdn-uploads\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)|(^https:\/\/cdn-uploads\.huggingface\.co\/.*\.(gif|jpeg|jpg|mov|mp3|mp4|mpga|png|qt|wav|webm|webp)$)/,
              ),
          )
          .meta({ description: 'Media URLs, in display order' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/posts/:username/:postSlug',
    sValidator('param', z.object({ username: z.string(), postSlug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment',
    sValidator('param', z.object({ username: z.string(), postSlug: z.string() })),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reply',
    sValidator(
      'param',
      z.object({ username: z.string(), postSlug: z.string(), commentId: z.string() }),
    ),
    sValidator('json', z.object({ comment: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/reaction',
    sValidator(
      'param',
      z.object({ username: z.string(), postSlug: z.string(), commentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        reaction: z.enum(['🔥', '🚀', '👀', '❤️', '🤗', '😎', '➕', '🧠', '👍', '🤝', '😔', '🤯']),
        action: z.enum(['add', 'remove']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/hide',
    sValidator(
      'param',
      z.object({ username: z.string(), postSlug: z.string(), commentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['Spam', 'Abuse', 'Graphic Content', 'Resolved', 'Off-Topic', 'Low Quality'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/posts/:username/:postSlug/comment/:commentId/edit',
    sValidator(
      'param',
      z.object({ username: z.string(), postSlug: z.string(), commentId: z.string() }),
    ),
    sValidator('json', z.object({ content: z.string().min(1).max(65536) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        position: z.int().min(0).max(9007199254740991).exactOptional(),
        private: z.boolean().exactOptional(),
        theme: z.enum(['orange', 'blue', 'green', 'purple', 'pink', 'indigo']).exactOptional(),
        title: z.string().min(1).max(60).exactOptional(),
        description: z.string().max(150).exactOptional(),
        gating: z
          .union([
            z.literal(false),
            z.object({
              mode: z.literal('auto'),
              profileSharing: z
                .union([
                  z.object({ username: z.literal(true), email: z.boolean() }),
                  z.object({ username: z.literal(false), email: z.literal(false) }),
                ])
                .meta({
                  description:
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                })
                .exactOptional(),
            }),
            z.object({
              mode: z.literal('manual'),
              notifications: z.object({
                mode: z.enum(['bulk', 'real-time']),
                email: z.string().exactOptional(),
              }),
              profileSharing: z
                .union([
                  z.object({ username: z.literal(true), email: z.boolean() }),
                  z.object({ username: z.literal(false), email: z.literal(false) }),
                ])
                .meta({
                  description:
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                })
                .exactOptional(),
            }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.object({
        position: z.int().min(0).max(9007199254740991).exactOptional(),
        private: z.boolean().exactOptional(),
        theme: z.enum(['orange', 'blue', 'green', 'purple', 'pink', 'indigo']).exactOptional(),
        title: z.string().min(1).max(60).exactOptional(),
        description: z.string().max(150).exactOptional(),
        gating: z
          .union([
            z.literal(false),
            z.object({
              mode: z.literal('auto'),
              profileSharing: z
                .union([
                  z.object({ username: z.literal(true), email: z.boolean() }),
                  z.object({ username: z.literal(false), email: z.literal(false) }),
                ])
                .meta({
                  description:
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                })
                .exactOptional(),
            }),
            z.object({
              mode: z.literal('manual'),
              notifications: z.object({
                mode: z.enum(['bulk', 'real-time']),
                email: z.string().exactOptional(),
              }),
              profileSharing: z
                .union([
                  z.object({ username: z.literal(true), email: z.boolean() }),
                  z.object({ username: z.literal(false), email: z.literal(false) }),
                ])
                .meta({
                  description:
                    'What Hugging Face shares with the repo authors when a user requests access. Defaults to the username and email.',
                })
                .exactOptional(),
            }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        item: z.object({
          type: z.enum(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
          id: z.string(),
        }),
        note: z.string().max(500).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.object({
        item: z.object({
          type: z.enum(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
          id: z.string(),
        }),
        note: z.string().max(500).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/items/batch',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z.literal('update'),
          _id: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24),
          data: z.object({
            gallery: z.array(z.url()).exactOptional(),
            note: z.string().max(500).exactOptional(),
            position: z.int().min(0).max(9007199254740991).exactOptional(),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/items/batch',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.array(
        z.object({
          action: z.literal('update'),
          _id: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24),
          data: z.object({
            gallery: z.array(z.url()).exactOptional(),
            note: z.string().max(500).exactOptional(),
            position: z.int().min(0).max(9007199254740991).exactOptional(),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), id: z.string(), itemId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug-:id/items/:itemId',
    sValidator(
      'param',
      z.object({ namespace: z.string(), slug: z.string(), id: z.string(), itemId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        gallery: z.array(z.url()).exactOptional(),
        note: z.string().max(500).exactOptional(),
        position: z.int().min(0).max(9007199254740991).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/collections/:namespace/:slug/items/:slug',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.object({
        gallery: z.array(z.url()).exactOptional(),
        note: z.string().max(500).exactOptional(),
        position: z.int().min(0).max(9007199254740991).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections',
    sValidator(
      'query',
      z.object({
        item: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().regex(/^spaces|models|datasets|papers\/.*/)),
            ),
            z.string().regex(/^spaces|models|datasets|papers\/.*/),
          ])
          .exactOptional(),
        owner: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.string(),
            z.record(z.string(), z.string()),
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
        sort: z.enum(['upvotes', 'lastModified', 'trending']).default('trending').exactOptional(),
        cursor: z.string().exactOptional(),
        expand: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(10000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections',
    sValidator(
      'json',
      z.object({
        title: z.string().min(1).max(60),
        description: z.string().max(150).exactOptional(),
        namespace: z.string(),
        item: z
          .object({
            type: z.enum(['paper', 'collection', 'space', 'model', 'dataset', 'bucket']),
            id: z.string(),
          })
          .exactOptional(),
        private: z
          .boolean()
          .meta({
            description:
              "If not provided, the collection will be public. This field will respect the organization's visibility setting.",
          })
          .exactOptional(),
        resourceGroupId: z
          .string()
          .regex(/^[0-9a-fA-F]{24}$/)
          .length(24)
          .meta({
            description:
              'Assign the collection to a resource group of the owning organization. Only valid for organization-owned collections.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug-:id/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string(), id: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/collections/:namespace/:slug/resource-group',
    sValidator('param', z.object({ namespace: z.string(), slug: z.string() })),
    sValidator(
      'json',
      z.object({
        resourceGroupId: z
          .union([
            z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24),
            z.null(),
          ])
          .meta({
            description:
              'The resource group to assign the collection to. If null, the collection is removed from any resource group.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z
        .object({
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public'])
            .meta({ description: 'Bucket visibility. Cannot be specified along with private.' })
            .exactOptional(),
          resourceGroupId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
          cdn: z
            .array(z.object({ provider: z.enum(['gcp', 'aws']), region: z.enum(['us', 'eu']) }))
            .meta({ description: 'CDN pre-warming regions' })
            .exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the bucket is hosted.' })
            .exactOptional(),
          description: z
            .string()
            .max(500)
            .meta({ description: 'Free-text description.' })
            .exactOptional(),
        })
        .meta({ description: 'Bucket creation options' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/buckets/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z
        .object({
          private: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Bucket visibility. Defaults to public. Cannot be specified along with visibility.',
            })
            .exactOptional(),
          visibility: z
            .enum(['private', 'public'])
            .meta({ description: 'Bucket visibility. Cannot be specified along with private.' })
            .exactOptional(),
          resourceGroupId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
          cdn: z
            .array(z.object({ provider: z.enum(['gcp', 'aws']), region: z.enum(['us', 'eu']) }))
            .meta({ description: 'CDN pre-warming regions' })
            .exactOptional(),
          region: z
            .enum(['us', 'eu'])
            .meta({ description: 'The region where the bucket is hosted.' })
            .exactOptional(),
          description: z
            .string()
            .max(500)
            .meta({ description: 'Free-text description.' })
            .exactOptional(),
        })
        .meta({ description: 'Bucket creation options' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/buckets/:namespace/:repo/settings',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        private: z.union([z.boolean(), z.string()]).exactOptional(),
        cdnRegions: z
          .array(z.object({ provider: z.enum(['gcp', 'aws']), region: z.enum(['us', 'eu']) }))
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/containers/:namespace/:repo/settings',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'json',
      z.object({
        private: z.union([z.boolean(), z.string()]).exactOptional(),
        cdnRegions: z
          .array(z.object({ provider: z.enum(['gcp', 'aws']), region: z.enum(['us', 'eu']) }))
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/containers/:namespace/:repo/tags/:tag',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string(), tag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/batch',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().meta({ description: 'Pagination cursor' }).exactOptional(),
        startAfter: z
          .string()
          .meta({
            description:
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
          })
          .exactOptional(),
        recursive: z
          .string()
          .meta({
            description:
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
          })
          .exactOptional(),
        sort: z
          .enum(['path', 'uploadedAt'])
          .default('path')
          .meta({
            description:
              'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
          })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/containers/:namespace/:repo/tree/:path',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        repo: z.string(),
        path: z.string().meta({ description: 'Wildcard path parameter' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().meta({ description: 'Pagination cursor' }).exactOptional(),
        startAfter: z
          .string()
          .meta({
            description:
              'Start the listing right after this path, in the requested `sort` and `direction` (exclusive). With `sort=path` it does not need to exist; with `sort=uploadedAt` it must be an existing entry of the listed folder. Cannot be combined with `cursor`.',
          })
          .exactOptional(),
        recursive: z
          .string()
          .meta({
            description:
              "When false, returns collapsed directory entries instead of listing all files recursively. The number of entries returned can then be less than the limit, but there will always be a pagination link if there are more entries. Note: non-recursive listing hasn't a strong consistency guarantees.",
          })
          .exactOptional(),
        sort: z
          .enum(['path', 'uploadedAt'])
          .default('path')
          .meta({
            description:
              'Sort order. `path` (default) sorts lexicographically; `uploadedAt` sorts by most recent upload first. In recursive mode `uploadedAt` is only supported at the bucket root (no path prefix). In non-recursive mode, only supported at root or exact folder prefixes.',
          })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'Sort direction. Defaults to `asc` for `path` and `desc` for `uploadedAt`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/buckets/:namespace/:repo/events',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({
            description: 'Opaque cursor from a previous `ready`/`changes` event; resume after it',
          })
          .exactOptional(),
        since: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .meta({
            description:
              "Resume from this instant instead of a cursor (e.g. the bucket's `updatedAt` you last saw)",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/buckets/:namespace/:repo/paths-info',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('json', z.object({ paths: z.union([z.array(z.string()).max(2000), z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/containers/:namespace/:repo/paths-info',
    sValidator('param', z.object({ namespace: z.string(), repo: z.string() })),
    sValidator('json', z.object({ paths: z.union([z.array(z.string()).max(2000), z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jobs/hardware', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jobs/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        label: z
          .union([
            z
              .string()
              .regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
              .meta({
                description:
                  "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
                  .meta({
                    description:
                      "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production').",
                  }),
              ),
            ),
          ])
          .meta({
            description:
              "Filter jobs by label. Format: 'key=value' (e.g., 'environment=production'). Repeat the parameter to filter by several labels.",
          })
          .exactOptional(),
        stage: z
          .union([
            z.enum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
              ),
            ),
          ])
          .meta({
            description:
              'Filter jobs by status stage. Repeat the parameter to filter by several stages.',
          })
          .exactOptional(),
        cursor: z
          .string()
          .max(2048)
          .meta({
            description:
              'Pagination cursor obtained from the `rel="next"` link of a previous response\'s `Link` header.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          spaceId: z.intersection(z.string(), z.string().min(1)),
          dockerImage: z.string().exactOptional(),
          arguments: z.array(z.string()).exactOptional(),
          command: z.array(z.string().min(1)).min(1).exactOptional(),
          environment: z
            .record(z.string(), z.string())
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            )
            .default({})
            .exactOptional(),
          secrets: z
            .record(z.string(), z.string())
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            )
            .exactOptional(),
          flavor: z.enum([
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
          arch: z.enum(['amd64', 'arm64']).exactOptional(),
          timeoutSeconds: z
            .union([z.int().gt(0).max(9007199254740991), z.null()])
            .default(null)
            .exactOptional(),
          schedulingTimeoutSeconds: z
            .int()
            .min(5)
            .max(86400)
            .meta({
              description:
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            })
            .exactOptional(),
          attempts: z
            .int()
            .min(1)
            .max(9007199254740991)
            .default(1)
            .meta({
              description:
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            })
            .exactOptional(),
          labels: z
            .record(
              z.string(),
              z
                .string()
                .regex(/^[a-zA-Z0-9_-]*$/)
                .max(100),
            )
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            )
            .meta({
              description:
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
            })
            .exactOptional(),
          volumes: z
            .array(
              z.object({
                type: z.enum(['bucket', 'model', 'dataset', 'space']),
                source: z
                  .string()
                  .meta({
                    description:
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  }),
                mountPath: z
                  .string()
                  .regex(/^\/.*/)
                  .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                revision: z
                  .string()
                  .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                  .exactOptional(),
                readOnly: z
                  .boolean()
                  .meta({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .meta({
              description: 'HuggingFace Buckets or Repos to mount as volumes in the job container.',
            })
            .exactOptional(),
          expose: z
            .object({
              ports: z.array(z.int().min(1).max(65535)).max(20),
              portsPublic: z
                .array(z.int().min(1).max(65535))
                .max(20)
                .meta({ description: 'Subset of `ports` reachable without any authentication.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            })
            .exactOptional(),
          ssh: z
            .object({ enabled: z.boolean().default(false).exactOptional() })
            .meta({
              description:
                "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            })
            .exactOptional(),
          network: z
            .object({
              group: z
                .string()
                .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .max(46)
                .meta({ description: "Group name, scoped to the job's owner and resource group." }),
              aliases: z
                .array(
                  z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(34),
                )
                .max(20)
                .default([])
                .meta({
                  description:
                    'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            })
            .exactOptional(),
          resourceGroupId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
        }),
        z.object({
          spaceId: z.string().exactOptional(),
          dockerImage: z.intersection(z.string(), z.string().min(1)),
          arguments: z.array(z.string()).exactOptional(),
          command: z.array(z.string().min(1)).min(1).exactOptional(),
          environment: z
            .record(z.string(), z.string())
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
            )
            .default({})
            .exactOptional(),
          secrets: z
            .record(z.string(), z.string())
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
            )
            .exactOptional(),
          flavor: z.enum([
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
          arch: z.enum(['amd64', 'arm64']).exactOptional(),
          timeoutSeconds: z
            .union([z.int().gt(0).max(9007199254740991), z.null()])
            .default(null)
            .exactOptional(),
          schedulingTimeoutSeconds: z
            .int()
            .min(5)
            .max(86400)
            .meta({
              description:
                'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
            })
            .exactOptional(),
          attempts: z
            .int()
            .min(1)
            .max(9007199254740991)
            .default(1)
            .meta({
              description:
                'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
            })
            .exactOptional(),
          labels: z
            .record(
              z.string(),
              z
                .string()
                .regex(/^[a-zA-Z0-9_-]*$/)
                .max(100),
            )
            .refine((val) =>
              Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
            )
            .meta({
              description:
                'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
            })
            .exactOptional(),
          volumes: z
            .array(
              z.object({
                type: z.enum(['bucket', 'model', 'dataset', 'space']),
                source: z
                  .string()
                  .meta({
                    description:
                      "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                  }),
                mountPath: z
                  .string()
                  .regex(/^\/.*/)
                  .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                revision: z
                  .string()
                  .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                  .exactOptional(),
                readOnly: z
                  .boolean()
                  .meta({
                    description: 'Read-only mount (true for repos, false default for buckets)',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                  })
                  .exactOptional(),
              }),
            )
            .min(1)
            .meta({
              description: 'HuggingFace Buckets or Repos to mount as volumes in the job container.',
            })
            .exactOptional(),
          expose: z
            .object({
              ports: z.array(z.int().min(1).max(65535)).max(20),
              portsPublic: z
                .array(z.int().min(1).max(65535))
                .max(20)
                .meta({ description: 'Subset of `ports` reachable without any authentication.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
            })
            .exactOptional(),
          ssh: z
            .object({ enabled: z.boolean().default(false).exactOptional() })
            .meta({
              description:
                "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
            })
            .exactOptional(),
          network: z
            .object({
              group: z
                .string()
                .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                .max(46)
                .meta({ description: "Group name, scoped to the job's owner and resource group." }),
              aliases: z
                .array(
                  z
                    .string()
                    .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                    .max(34),
                )
                .max(20)
                .default([])
                .meta({
                  description:
                    'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
            })
            .exactOptional(),
          resourceGroupId: z
            .string()
            .regex(/^[0-9a-fA-F]{24}$/)
            .length(24)
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/count',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        stage: z
          .union([
            z.enum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
              ),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/logs',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator(
      'query',
      z.object({
        tail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .meta({ description: 'Maximum number of lines to return from the logs.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/metrics',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:namespace/:jobId/events',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/cancel',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:namespace/:jobId/duplicate',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/labels',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z.object({
        labels: z
          .record(
            z.string(),
            z
              .string()
              .regex(/^[a-zA-Z0-9_-]*$/)
              .max(100),
          )
          .refine((val) =>
            Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
          )
          .meta({ description: 'The new labels to set on the job. Replaces all existing labels.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:namespace/:jobId/expose',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z.object({
        ports: z.array(z.int().min(1).max(65535)).max(20),
        portsPublic: z
          .array(z.int().min(1).max(65535))
          .max(20)
          .meta({ description: 'Subset of `ports` reachable without any authentication.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        label: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+=[a-zA-Z0-9_-]*$/)
          .meta({
            description:
              "Filter scheduled jobs by label. Format: 'key=value' (e.g., 'environment=production').",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'json',
      z.object({
        jobSpec: z.xor([
          z.object({
            spaceId: z.intersection(z.string(), z.string().min(1)),
            dockerImage: z.string().exactOptional(),
            arguments: z.array(z.string()).exactOptional(),
            command: z.array(z.string().min(1)).min(1).exactOptional(),
            environment: z
              .record(z.string(), z.string())
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
              )
              .default({})
              .exactOptional(),
            secrets: z
              .record(z.string(), z.string())
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              )
              .exactOptional(),
            flavor: z.enum([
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
            arch: z.enum(['amd64', 'arm64']).exactOptional(),
            timeoutSeconds: z
              .union([z.int().gt(0).max(9007199254740991), z.null()])
              .default(null)
              .exactOptional(),
            schedulingTimeoutSeconds: z
              .int()
              .min(5)
              .max(86400)
              .meta({
                description:
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              })
              .exactOptional(),
            attempts: z
              .int()
              .min(1)
              .max(9007199254740991)
              .default(1)
              .meta({
                description:
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              })
              .exactOptional(),
            labels: z
              .record(
                z.string(),
                z
                  .string()
                  .regex(/^[a-zA-Z0-9_-]*$/)
                  .max(100),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .meta({
                description:
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              })
              .exactOptional(),
            volumes: z
              .array(
                z.object({
                  type: z.enum(['bucket', 'model', 'dataset', 'space']),
                  source: z
                    .string()
                    .meta({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                  mountPath: z
                    .string()
                    .regex(/^\/.*/)
                    .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                  revision: z
                    .string()
                    .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                    .exactOptional(),
                  readOnly: z
                    .boolean()
                    .meta({
                      description: 'Read-only mount (true for repos, false default for buckets)',
                    })
                    .exactOptional(),
                  path: z
                    .string()
                    .meta({
                      description:
                        "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              })
              .exactOptional(),
            expose: z
              .object({
                ports: z.array(z.int().min(1).max(65535)).max(20),
                portsPublic: z
                  .array(z.int().min(1).max(65535))
                  .max(20)
                  .meta({ description: 'Subset of `ports` reachable without any authentication.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              })
              .exactOptional(),
            ssh: z
              .object({ enabled: z.boolean().default(false).exactOptional() })
              .meta({
                description:
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              })
              .exactOptional(),
            network: z
              .object({
                group: z
                  .string()
                  .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                  .max(46)
                  .meta({
                    description: "Group name, scoped to the job's owner and resource group.",
                  }),
                aliases: z
                  .array(
                    z
                      .string()
                      .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                      .max(34),
                  )
                  .max(20)
                  .default([])
                  .meta({
                    description:
                      'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              })
              .exactOptional(),
            resourceGroupId: z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24)
              .exactOptional(),
          }),
          z.object({
            spaceId: z.string().exactOptional(),
            dockerImage: z.intersection(z.string(), z.string().min(1)),
            arguments: z.array(z.string()).exactOptional(),
            command: z.array(z.string().min(1)).min(1).exactOptional(),
            environment: z
              .record(z.string(), z.string())
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]+$').test(key)),
              )
              .default({})
              .exactOptional(),
            secrets: z
              .record(z.string(), z.string())
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z][_a-zA-Z0-9]*$').test(key)),
              )
              .exactOptional(),
            flavor: z.enum([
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
            arch: z.enum(['amd64', 'arm64']).exactOptional(),
            timeoutSeconds: z
              .union([z.int().gt(0).max(9007199254740991), z.null()])
              .default(null)
              .exactOptional(),
            schedulingTimeoutSeconds: z
              .int()
              .min(5)
              .max(86400)
              .meta({
                description:
                  'Seconds the job may wait for hardware to be scheduled before it fails. Defaults to 86400 (24 hours).',
              })
              .exactOptional(),
            attempts: z
              .int()
              .min(1)
              .max(9007199254740991)
              .default(1)
              .meta({
                description:
                  'Max number of attempts to make. For example, if you set this to 3, the job will be retried up to 2 times if it fails.',
              })
              .exactOptional(),
            labels: z
              .record(
                z.string(),
                z
                  .string()
                  .regex(/^[a-zA-Z0-9_-]*$/)
                  .max(100),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
              )
              .meta({
                description:
                  'Labels for the job as key-value pairs. Both keys and values must be max 100 characters and contain only alphanumeric characters, dashes, and underscores.',
              })
              .exactOptional(),
            volumes: z
              .array(
                z.object({
                  type: z.enum(['bucket', 'model', 'dataset', 'space']),
                  source: z
                    .string()
                    .meta({
                      description:
                        "Source identifier, e.g. 'username/my-bucket' or 'username/my-model'",
                    }),
                  mountPath: z
                    .string()
                    .regex(/^\/.*/)
                    .meta({ description: "Mount path inside the container, e.g. '/data'" }),
                  revision: z
                    .string()
                    .meta({ description: "Git revision (only for repos, defaults to 'main')" })
                    .exactOptional(),
                  readOnly: z
                    .boolean()
                    .meta({
                      description: 'Read-only mount (true for repos, false default for buckets)',
                    })
                    .exactOptional(),
                  path: z
                    .string()
                    .meta({
                      description:
                        "Subfolder prefix inside the bucket/repo to mount, e.g. 'path/to/dir'",
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description:
                  'HuggingFace Buckets or Repos to mount as volumes in the job container.',
              })
              .exactOptional(),
            expose: z
              .object({
                ports: z.array(z.int().min(1).max(65535)).max(20),
                portsPublic: z
                  .array(z.int().min(1).max(65535))
                  .max(20)
                  .meta({ description: 'Subset of `ports` reachable without any authentication.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Ports to expose publicly through the jobs proxy. Each port is reachable at `https://<job_id>--<port>.<jobs-public-domain>`. Access requires a HF token with read access to the job's namespace, except for ports also listed in `portsPublic`.",
              })
              .exactOptional(),
            ssh: z
              .object({ enabled: z.boolean().default(false).exactOptional() })
              .meta({
                description:
                  "When `enabled`, the job's container is reachable over SSH at `ssh <job_id>@ssh.hf.jobs`. Only the job's owner is allowed in, authenticated by an SSH public key registered on the Hub.",
              })
              .exactOptional(),
            network: z
              .object({
                group: z
                  .string()
                  .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                  .max(46)
                  .meta({
                    description: "Group name, scoped to the job's owner and resource group.",
                  }),
                aliases: z
                  .array(
                    z
                      .string()
                      .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
                      .max(34),
                  )
                  .max(20)
                  .default([])
                  .meta({
                    description:
                      'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Opt-in network group. Jobs of the same owner and resource group sharing a group are placed together and reach each other on every port. Two environment variables are set in the container: `HF_NETWORK_GROUP_HOSTNAME`, a hostname resolving to every member of the group, and `HF_NETWORK_GROUP_PREFIX`, to which an alias is appended to get that alias' hostname.",
              })
              .exactOptional(),
            resourceGroupId: z
              .string()
              .regex(/^[0-9a-fA-F]{24}$/)
              .length(24)
              .exactOptional(),
          }),
        ]),
        schedule: z
          .string()
          .regex(
            /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
          )
          .meta({
            description: "CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday).",
          }),
        suspend: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the scheduled job is suspended (paused)' })
          .exactOptional(),
        concurrency: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether multiple instances of this job can run concurrently' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scheduled-jobs/:namespace/:jobId',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/suspend',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/resume',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/run',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scheduled-jobs/:namespace/:jobId/schedule',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z.object({
        schedule: z
          .string()
          .regex(
            /^(?:(@(annually|yearly|monthly|weekly|daily|hourly))|((((\d+,)+\d+|((\*|\d+)(\/|-)\d+)|\d+|\*) ?){5,7}))$/,
          )
          .meta({
            description: "CRON schedule expression (e.g., '0 9 * * 1' for 9 AM every Monday).",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scheduled-jobs/:namespace/:jobId/labels',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator(
      'json',
      z.object({
        labels: z
          .record(
            z.string(),
            z
              .string()
              .regex(/^[a-zA-Z0-9_-]*$/)
              .max(100),
          )
          .refine((val) =>
            Object.keys(val).every((key) => new RegExp('^[a-zA-Z0-9_-]+$').test(key)),
          )
          .meta({ description: 'The new labels to set on the job. Replaces all existing labels.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/partners/:provider/models',
    sValidator(
      'param',
      z.object({
        provider: z.enum([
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
      z.union([
        z.object({
          type: z.literal('single-model').default('single-model').exactOptional(),
          hfModel: z.string().max(96),
          providerModel: z.string().max(128),
          status: z.enum(['live', 'staging', 'error']).default('staging').exactOptional(),
          task: z.enum([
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
        z.object({
          type: z.literal('tag-filter'),
          providerModel: z.string().max(128),
          status: z.enum(['live', 'staging', 'error']).default('staging').exactOptional(),
          task: z.enum([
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
          tags: z.array(z.string().max(128)).min(1).max(10),
          adapterType: z.literal('lora'),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/partners/:provider/models/:mappingId/status',
    sValidator(
      'param',
      z.object({
        provider: z.enum([
          'openrouter',
          'deepinfra',
          'hf-inference',
          'fal-ai',
          'replicate',
          'wavespeed',
        ]),
        mappingId: z.string(),
      }),
    ),
    sValidator('json', z.object({ status: z.enum(['live', 'staging', 'error']) })),
    (c) => { throw new Error('Not implemented') },
  )
