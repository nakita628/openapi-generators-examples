import * as z from 'zod'

export const RepoIdSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ examples: ['deepseek-ai/DeepSeek-R1', 'black-forest-labs/FLUX.1-dev'] }),
    type: z.enum(['dataset', 'model', 'space', 'bucket', 'kernel', 'container']),
  })
  .meta({ ref: 'RepoId' })

export type RepoId = z.infer<typeof RepoIdSchema>

export const JobSchema = z
  .strictObject({
    id: z.string(),
    createdAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
    owner: z.strictObject({ id: z.string(), name: z.string() }),
    spaceId: z.string().exactOptional(),
    dockerImage: z.string().exactOptional(),
    timeout: z.number().exactOptional(),
    pendingTimeout: z.number().exactOptional(),
    environment: z.record(z.string(), z.string()),
    secrets: z.record(z.string(), z.null()).exactOptional(),
    command: z.array(z.string()).exactOptional(),
    arguments: z.array(z.string()).exactOptional(),
    arch: z.enum(['amd64', 'arm64']).exactOptional(),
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
    status: z.strictObject({
      stage: z.enum(['COMPLETED', 'CANCELED', 'ERROR', 'DELETED', 'RUNNING', 'SCHEDULING']),
      message: z.string().nullable(),
      cancelReason: z
        .union([
          z.enum(['NO_CREDITS', 'NO_SUBSCRIPTION', 'RESOURCE_GROUP_LIMIT', 'SPEND_LIMIT']),
          z.string(),
        ])
        .exactOptional(),
      failureCount: z.number().exactOptional(),
      exposeUrls: z
        .array(z.string())
        .meta({
          description:
            'One reachable URL per port declared in `expose.ports`, in the same order (e.g. `https://<job_id>--8000.hf.jobs`). Absent when the job is not exposed.',
        })
        .exactOptional(),
      sshUrl: z
        .string()
        .meta({
          description:
            'SSH endpoint for the job (e.g. `ssh://<job_id>@ssh.hf.jobs`). Only present when `ssh.enabled`.',
        })
        .exactOptional(),
    }),
    createdBy: z.strictObject({ id: z.string(), name: z.string() }),
    tags: z.array(z.string()).exactOptional(),
    resourceGroupId: z.string().exactOptional(),
    retry: z.number().exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      )
      .exactOptional(),
    finishedAt: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      )
      .exactOptional(),
    durations: z
      .strictObject({
        schedulingSecs: z.number().exactOptional(),
        runningSecs: z.number().exactOptional(),
        totalSecs: z.number().exactOptional(),
      })
      .exactOptional(),
    volumes: z
      .array(
        z.strictObject({
          type: z.string(),
          source: z.string(),
          mountPath: z.string(),
          revision: z.string().exactOptional(),
          readOnly: z.boolean().exactOptional(),
          path: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    expose: z
      .strictObject({
        ports: z.array(z.int().min(1).max(65535)).max(20),
        portsPublic: z
          .array(z.int().min(1).max(65535))
          .max(20)
          .meta({ description: 'Subset of `ports` reachable without any authentication.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Ports exposed through the jobs proxy (see `status.exposeUrls` for the reachable URLs).',
      })
      .exactOptional(),
    network: z
      .strictObject({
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
          }),
      })
      .meta({ description: 'Network group the job belongs to.' })
      .exactOptional(),
  })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
