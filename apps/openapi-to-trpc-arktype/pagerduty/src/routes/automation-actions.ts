import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsInvocationSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsProcessAutomationJobActionSchema,
  AutomationActionsProcessAutomationJobActionWithTeamsSchema,
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  AutomationActionsScriptActionSchema,
  AutomationActionsScriptActionWithTeamsSchema,
  AutomationActionsUserPermissionsSchema,
  CursorPaginationSchema,
  ServiceReferenceSchema,
  TeamReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const automationActionsRouter = t.router({
  getAutomationActionsActions: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'cursor?': 'string',
        'name?': 'string',
        'runner_id?': 'string',
        'classification?': AutomationActionsActionClassificationEnumSchema,
        'team_id?': 'string',
        'service_id?': 'string',
        'action_type?': "'script' | 'process_automation'",
      }),
    )
    .output(
      type(
        type(
          type({
            actions: type(
              type(type(AutomationActionsScriptActionSchema).and({ action_type: "'script'" })).or(
                type(AutomationActionsProcessAutomationJobActionSchema).and({
                  action_type: "'process_automation'",
                }),
              ),
            ).array(),
          }),
        ).and(type({ 'privileges?': AutomationActionsUserPermissionsSchema })),
      ).and(CursorPaginationSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActions: t.procedure
    .input(
      type({
        action: type(
          type(AutomationActionsScriptActionPostBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPostBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsActionsId: t.procedure
    .input(
      type({
        id: 'string',
        action: type(
          type(AutomationActionsScriptActionPutBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPutBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationActionsActionsIdInvocations: t.procedure
    .input(
      type({
        id: 'string',
        invocation: type({ metadata: type({ incident_id: 'string', 'alert_id?': 'string' }) }),
      }),
    )
    .output(type({ invocation: type(AutomationActionsInvocationSchema).and(type({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServices: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'services?': type(ServiceReferenceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdServices: t.procedure
    .input(type({ id: 'string', service: ServiceReferenceSchema }))
    .output(type({ service: ServiceReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(type({ id: 'string', service_id: 'string' }))
    .output(type({ 'service?': ServiceReferenceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(type({ id: 'string', service_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeams: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'teams?': type(TeamReferenceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdTeams: t.procedure
    .input(type({ id: 'string', team: TeamReferenceSchema }))
    .output(type({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(type({ id: 'string', team_id: 'string' }))
    .output(type({ 'team?': TeamReferenceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(type({ id: 'string', team_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocations: t.procedure
    .input(
      type({
        'invocation_state?': type(
          "'prepared' | 'created' | 'sent' | 'queued' | 'running' | 'aborted' | 'completed' | 'error' | 'unknown'",
        ).describe(
          'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
        ),
        'not_invocation_state?': AutomationActionsInvocationStateSchemaParamsSchema,
        'incident_id?': 'string',
        'action_id?': 'string',
      }),
    )
    .output(
      type({
        invocations: type(AutomationActionsInvocationSchema)
          .array()
          .describe(
            'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ invocation: AutomationActionsInvocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunners: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'cursor?': 'string',
        'name?': 'string',
        'include[]?': type("'associated_actions'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(
      type(
        type(type({ 'runners?': type(AutomationActionsRunnerSchema).array() })).and(
          type({ 'privileges?': AutomationActionsUserPermissionsSchema }),
        ),
      ).and(CursorPaginationSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunners: t.procedure
    .input(
      type({
        runner: type(
          type(AutomationActionsRunnerSidecarPostBodySchema).and({
            runner_type: "'AutomationActionsRunnerSidecarPostBody'",
          }),
        ).or(
          type(AutomationActionsRunnerRunbookPostBodySchema).and({
            runner_type: "'AutomationActionsRunnerRunbookPostBody'",
          }),
        ),
      }),
    )
    .output(
      type({
        runner: type(AutomationActionsRunnerSchema).and(
          type({
            'secret?': type('string').describe(
              'Secret used for authentication of sidecar runner_types',
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ runner: AutomationActionsRunnerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsRunnersId: t.procedure
    .input(
      type({
        id: 'string',
        runner: type(
          type(AutomationActionsRunnerSidecarBodySchema).and({
            runner_type: "'AutomationActionsRunnerSidecarBody'",
          }),
        ).or(
          type(AutomationActionsRunnerRunbookBodySchema).and({
            runner_type: "'AutomationActionsRunnerRunbookBody'",
          }),
        ),
      }),
    )
    .output(type({ runner: AutomationActionsRunnerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAutomationActionsRunnersIdTeams: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'teams?': type(TeamReferenceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunnersIdTeams: t.procedure
    .input(type({ id: 'string', team: TeamReferenceSchema }))
    .output(type({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(type({ id: 'string', team_id: 'string' }))
    .output(type({ 'team?': TeamReferenceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(type({ id: 'string', team_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
