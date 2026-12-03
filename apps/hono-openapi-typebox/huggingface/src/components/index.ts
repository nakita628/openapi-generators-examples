import { Type, type Static } from 'typebox'

export const RepoIdSchema = Type.Object(
  {
    name: Type.String({ examples: ['deepseek-ai/DeepSeek-R1', 'black-forest-labs/FLUX.1-dev'] }),
    type: Type.Union([
      Type.Literal('dataset'),
      Type.Literal('model'),
      Type.Literal('space'),
      Type.Literal('bucket'),
      Type.Literal('kernel'),
      Type.Literal('container'),
    ]),
  },
  { ref: 'RepoId', additionalProperties: false },
)

export type RepoId = Static<typeof RepoIdSchema>

export const JobSchema = Type.Object(
  {
    id: Type.String(),
    createdAt: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
    }),
    owner: Type.Object({ id: Type.String(), name: Type.String() }, { additionalProperties: false }),
    spaceId: Type.Optional(Type.String()),
    dockerImage: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Number()),
    pendingTimeout: Type.Optional(Type.Number()),
    environment: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    secrets: Type.Optional(
      Type.Record(Type.String(), Type.Null(), { propertyNames: Type.String() }),
    ),
    command: Type.Optional(Type.Array(Type.String())),
    arguments: Type.Optional(Type.Array(Type.String())),
    arch: Type.Optional(Type.Union([Type.Literal('amd64'), Type.Literal('arm64')])),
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
    status: Type.Object(
      {
        stage: Type.Union([
          Type.Literal('COMPLETED'),
          Type.Literal('CANCELED'),
          Type.Literal('ERROR'),
          Type.Literal('DELETED'),
          Type.Literal('RUNNING'),
          Type.Literal('SCHEDULING'),
        ]),
        message: Type.Union([Type.String(), Type.Null()]),
        cancelReason: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('NO_CREDITS'),
              Type.Literal('NO_SUBSCRIPTION'),
              Type.Literal('RESOURCE_GROUP_LIMIT'),
              Type.Literal('SPEND_LIMIT'),
            ]),
            Type.String(),
          ]),
        ),
        failureCount: Type.Optional(Type.Number()),
        exposeUrls: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'One reachable URL per port declared in `expose.ports`, in the same order (e.g. `https://<job_id>--8000.hf.jobs`). Absent when the job is not exposed.',
          }),
        ),
        sshUrl: Type.Optional(
          Type.String({
            description:
              'SSH endpoint for the job (e.g. `ssh://<job_id>@ssh.hf.jobs`). Only present when `ssh.enabled`.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    createdBy: Type.Object(
      { id: Type.String(), name: Type.String() },
      { additionalProperties: false },
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    resourceGroupId: Type.Optional(Type.String()),
    retry: Type.Optional(Type.Number()),
    startedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
      }),
    ),
    finishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
      }),
    ),
    durations: Type.Optional(
      Type.Object(
        {
          schedulingSecs: Type.Optional(Type.Number()),
          runningSecs: Type.Optional(Type.Number()),
          totalSecs: Type.Optional(Type.Number()),
        },
        { additionalProperties: false },
      ),
    ),
    volumes: Type.Optional(
      Type.Array(
        Type.Object(
          {
            type: Type.String(),
            source: Type.String(),
            mountPath: Type.String(),
            revision: Type.Optional(Type.String()),
            readOnly: Type.Optional(Type.Boolean()),
            path: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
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
          additionalProperties: false,
          description:
            'Ports exposed through the jobs proxy (see `status.exposeUrls` for the reachable URLs).',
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
            Type.Array(Type.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }), {
              maxItems: 20,
              description:
                'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
              default: [],
            }),
          ),
        },
        { additionalProperties: false, description: 'Network group the job belongs to.' },
      ),
    ),
  },
  { ref: 'Job', additionalProperties: false },
)

export type Job = Static<typeof JobSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
