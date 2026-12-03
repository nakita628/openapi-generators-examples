import { t } from 'elysia'

export const RepoIdSchema = t.Object(
  {
    name: t.String({ examples: ['deepseek-ai/DeepSeek-R1', 'black-forest-labs/FLUX.1-dev'] }),
    type: t.UnionEnum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container'], {
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const JobSchema = t.Object(
  {
    id: t.String(),
    createdAt: t.Date(),
    owner: t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
    spaceId: t.Optional(t.String()),
    dockerImage: t.Optional(t.String()),
    timeout: t.Optional(t.Number()),
    pendingTimeout: t.Optional(t.Number()),
    environment: t.Record(t.String(), t.String()),
    secrets: t.Optional(t.Record(t.String(), t.Null())),
    command: t.Optional(t.Array(t.String())),
    arguments: t.Optional(t.Array(t.String())),
    arch: t.Optional(t.UnionEnum(['amd64', 'arm64'], { default: undefined })),
    flavor: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    status: t.Object(
      {
        stage: t.UnionEnum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING'], {
          default: undefined,
        }),
        message: t.Union([t.String(), t.Null()]),
        cancelReason: t.Optional(
          t.Union([
            t.UnionEnum(['NO_CREDITS', 'NO_SUBSCRIPTION', 'RESOURCE_GROUP_LIMIT', 'SPEND_LIMIT'], {
              default: undefined,
            }),
            t.String(),
          ]),
        ),
        failureCount: t.Optional(t.Number()),
        exposeUrls: t.Optional(
          t.Array(t.String(), {
            description:
              'One reachable URL per port declared in `expose.ports`, in the same order (e.g. `https://<job_id>--8000.hf.jobs`). Absent when the job is not exposed.',
          }),
        ),
        sshUrl: t.Optional(
          t.String({
            description:
              'SSH endpoint for the job (e.g. `ssh://<job_id>@ssh.hf.jobs`). Only present when `ssh.enabled`.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    createdBy: t.Object({ id: t.String(), name: t.String() }, { additionalProperties: false }),
    tags: t.Optional(t.Array(t.String())),
    resourceGroupId: t.Optional(t.String()),
    retry: t.Optional(t.Number()),
    startedAt: t.Optional(t.Date()),
    finishedAt: t.Optional(t.Date()),
    durations: t.Optional(
      t.Object(
        {
          schedulingSecs: t.Optional(t.Number()),
          runningSecs: t.Optional(t.Number()),
          totalSecs: t.Optional(t.Number()),
        },
        { additionalProperties: false },
      ),
    ),
    volumes: t.Optional(
      t.Array(
        t.Object(
          {
            type: t.String(),
            source: t.String(),
            mountPath: t.String(),
            revision: t.Optional(t.String()),
            readOnly: t.Optional(t.Boolean()),
            path: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    expose: t.Optional(
      t.Object(
        {
          ports: t.Array(t.Integer({ minimum: 1, maximum: 65535 }), { maxItems: 20 }),
          portsPublic: t.Optional(
            t.Array(t.Integer({ minimum: 1, maximum: 65535 }), {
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
    network: t.Optional(
      t.Object(
        {
          group: t.String({
            pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$',
            maxLength: 46,
            description: "Group name, scoped to the job's owner and resource group.",
          }),
          aliases: t.Array(
            t.String({ pattern: '^[a-z0-9]([a-z0-9-]*[a-z0-9])?$', maxLength: 34 }),
            {
              maxItems: 20,
              description:
                'Roles this job answers to. An alias names a role, not a job: several members may claim the same alias, which then resolves to all of them, and a member may claim several. Peers get the hostname by appending the alias to the `HF_NETWORK_GROUP_PREFIX` environment variable, which already ends with a separator.',
              default: [],
            },
          ),
        },
        { additionalProperties: false, description: 'Network group the job belongs to.' },
      ),
    ),
  },
  { additionalProperties: false },
)
