import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RepoIdSchema = type({
  name: 'string',
  type: "'dataset' | 'model' | 'space' | 'bucket' | 'kernel' | 'container'",
  '+': 'reject',
}).configure({ ref: 'RepoId' })

export type RepoId = typeof RepoIdSchema.infer

export const JobSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
  ),
  owner: type({ id: 'string', name: 'string', '+': 'reject' }),
  'spaceId?': 'string',
  'dockerImage?': 'string',
  'timeout?': 'number',
  'pendingTimeout?': 'number',
  environment: type({ '[string]': 'string' }),
  'secrets?': type({ '[string]': 'null' }),
  'command?': 'string[]',
  'arguments?': 'string[]',
  'arch?': "'amd64' | 'arm64'",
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
  status: type({
    stage: "'COMPLETED' | 'CANCELED' | 'ERROR' | 'DELETED' | 'RUNNING' | 'SCHEDULING'",
    message: 'string | null',
    'cancelReason?':
      "'NO_CREDITS' | 'NO_SUBSCRIPTION' | 'RESOURCE_GROUP_LIMIT' | 'SPEND_LIMIT' | string",
    'failureCount?': 'number',
    'exposeUrls?': type('string[]').describe(
      'One reachable URL per port declared in `expose.ports`, in the same order (e.g. `https://<job_id>--8000.hf.jobs`). Absent when the job is not exposed.',
    ),
    'sshUrl?': type('string').describe(
      'SSH endpoint for the job (e.g. `ssh://<job_id>@ssh.hf.jobs`). Only present when `ssh.enabled`.',
    ),
    '+': 'reject',
  }),
  createdBy: type({ id: 'string', name: 'string', '+': 'reject' }),
  'tags?': 'string[]',
  'resourceGroupId?': 'string',
  'retry?': 'number',
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
  ),
  'durations?': type({
    'schedulingSecs?': 'number',
    'runningSecs?': 'number',
    'totalSecs?': 'number',
    '+': 'reject',
  }),
  'volumes?': type(
    type({
      type: 'string',
      source: 'string',
      mountPath: 'string',
      'revision?': 'string',
      'readOnly?': 'boolean',
      'path?': 'string',
      '+': 'reject',
    }),
  ).array(),
  'expose?': type({
    ports: type(type('number.integer >= 1 & number.integer <= 65535').array()).and(
      type('unknown[] <= 20'),
    ),
    'portsPublic?': type(type('number.integer >= 1 & number.integer <= 65535').array())
      .and(type('unknown[] <= 20'))
      .describe('Subset of `ports` reachable without any authentication.'),
    '+': 'reject',
  }).describe(
    'Ports exposed through the jobs proxy (see `status.exposeUrls` for the reachable URLs).',
  ),
  'network?': type({
    group: type('string')
      .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
      .narrow((data, ctx) => [...data].length <= 46 || ctx.mustBe('at most 46 characters'))
      .describe("Group name, scoped to the job's owner and resource group."),
    aliases: type(
      type(
        type('string')
          .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
          .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
      ).array(),
    )
      .and(type('unknown[] <= 20'))
      .describe(
        'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
      ),
    '+': 'reject',
  }).describe('Network group the job belongs to.'),
  '+': 'reject',
}).configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
