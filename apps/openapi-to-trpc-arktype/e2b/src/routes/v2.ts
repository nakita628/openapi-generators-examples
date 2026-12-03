import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CPUCountSchema,
  FromImageRegistrySchema,
  ListedSandboxSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  MemoryMBSchema,
  NewSandboxV2Schema,
  OrderDirectionSchema,
  SandboxLogsV2ResponseSchema,
  SandboxSchema,
  SandboxStateSchema,
  TemplateSchema,
  TemplateStepSchema,
  TemplateUpdateResponseSchema,
  TemplateV2Schema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Sandboxes: t.procedure
    .input(
      type({
        'metadata?': 'string',
        'state?': type(SandboxStateSchema).array(),
        'order?': OrderDirectionSchema,
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'template?': 'string',
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(ListedSandboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sandboxes: t.procedure
    .input(NewSandboxV2Schema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SandboxesSandboxIDLogs: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'cursor?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
        'direction?': LogsDirectionSchema,
        'level?': LogLevelSchema,
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(SandboxLogsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SandboxesSandboxIDConnect: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe(
          'Timeout in seconds from the current time after which the sandbox should expire',
        ),
        'memory?': type('boolean').describe(
          'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
        ),
        'memoryMB?': MemoryMBSchema.describe(
          "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
        ),
        'cpuCount?': CPUCountSchema.describe(
          "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Templates: t.procedure
    .input(
      type({
        'teamID?': type('string').describe(
          'Identifier of the team, as its UUID or its public project ID (prj_)',
        ),
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(TemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TemplatesTemplateIDBuildsBuildID: t.procedure
    .input(
      type({
        templateID: 'string',
        buildID: 'string',
        'fromImage?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Image to use as a base for the template build'),
        'fromTemplate?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Template to use as a base for the template build'),
        'fromImageRegistry?': FromImageRegistrySchema,
        'force?': type('boolean').describe(
          'Whether the whole build should be forced to run regardless of the cache',
        ),
        'steps?': type(TemplateStepSchema)
          .array()
          .describe('List of steps to execute in the template build'),
        'startCmd?': type('string').describe(
          'Start command to execute in the template after the build',
        ),
        'readyCmd?': type('string').describe(
          'Ready check command to execute in the template after the build',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TemplatesTemplateID: t.procedure
    .input(type({ templateID: 'string' }))
    .output(TemplateV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2TemplatesTemplateID: t.procedure
    .input(
      type({
        templateID: 'string',
        'public?': type('boolean').describe(
          'Whether the template is public or only accessible by the team',
        ),
      }),
    )
    .output(TemplateUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
