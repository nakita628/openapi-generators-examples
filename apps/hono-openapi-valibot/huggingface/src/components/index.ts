import * as v from 'valibot'

export const RepoIdSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['deepseek-ai/DeepSeek-R1', 'black-forest-labs/FLUX.1-dev'] }),
    ),
    type: v.picklist(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
  }),
  v.metadata({ ref: 'RepoId' }),
)

export type RepoId = v.InferOutput<typeof RepoIdSchema>

export const JobSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
    ),
    owner: v.strictObject({ id: v.string(), name: v.string() }),
    spaceId: v.optional(v.string()),
    dockerImage: v.optional(v.string()),
    timeout: v.optional(v.number()),
    pendingTimeout: v.optional(v.number()),
    environment: v.record(v.string(), v.string()),
    secrets: v.optional(v.record(v.string(), v.null())),
    command: v.optional(v.array(v.string())),
    arguments: v.optional(v.array(v.string())),
    arch: v.optional(v.picklist(['amd64', 'arm64'])),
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
    status: v.strictObject({
      stage: v.picklist(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
      message: v.nullable(v.string()),
      cancelReason: v.optional(
        v.union([
          v.picklist(['NO_CREDITS', 'NO_SUBSCRIPTION', 'RESOURCE_GROUP_LIMIT', 'SPEND_LIMIT']),
          v.string(),
        ]),
      ),
      failureCount: v.optional(v.number()),
      exposeUrls: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'One reachable URL per port declared in `expose.ports`, in the same order (e.g. `https://<job_id>--8000.hf.jobs`). Absent when the job is not exposed.',
          ),
        ),
      ),
      sshUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'SSH endpoint for the job (e.g. `ssh://<job_id>@ssh.hf.jobs`). Only present when `ssh.enabled`.',
          ),
        ),
      ),
    }),
    createdBy: v.strictObject({ id: v.string(), name: v.string() }),
    tags: v.optional(v.array(v.string())),
    resourceGroupId: v.optional(v.string()),
    retry: v.optional(v.number()),
    startedAt: v.optional(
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
    finishedAt: v.optional(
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
    durations: v.optional(
      v.partial(
        v.strictObject({
          schedulingSecs: v.number(),
          runningSecs: v.number(),
          totalSecs: v.number(),
        }),
      ),
    ),
    volumes: v.optional(
      v.array(
        v.strictObject({
          type: v.string(),
          source: v.string(),
          mountPath: v.string(),
          revision: v.optional(v.string()),
          readOnly: v.optional(v.boolean()),
          path: v.optional(v.string()),
        }),
      ),
    ),
    expose: v.optional(
      v.pipe(
        v.strictObject({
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
          'Ports exposed through the jobs proxy (see `status.exposeUrls` for the reachable URLs).',
        ),
      ),
    ),
    network: v.optional(
      v.pipe(
        v.strictObject({
          group: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/), v.maxCodePoints(46)),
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
        v.description('Network group the job belongs to.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
