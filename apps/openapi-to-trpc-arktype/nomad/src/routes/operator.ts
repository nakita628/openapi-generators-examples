import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutopilotConfigurationSchema,
  OperatorHealthReplySchema,
  PreemptionConfigSchema,
  RaftConfigurationSchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const operatorRouter = t.router({
  getOperatorAutopilotConfiguration: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(AutopilotConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOperatorAutopilotConfiguration: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'CleanupDeadServers?': 'boolean',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'DisableUpgradeMigration?': 'boolean',
        'EnableCustomUpgrades?': 'boolean',
        'EnableRedundancyZones?': 'boolean',
        'LastContactThreshold?': 'string',
        'MaxTrailingLogs?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'MinQuorum?': 'number.integer >= 0',
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'ServerStabilizationTime?': 'string',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorAutopilotHealth: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(OperatorHealthReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorRaftConfiguration: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(RaftConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOperatorRaftPeer: t.procedure
    .input(type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperatorSchedulerConfiguration: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(SchedulerConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperatorSchedulerConfiguration: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'MemoryOversubscriptionEnabled?': 'boolean',
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'PauseEvalBroker?': 'boolean',
        'PreemptionConfig?': PreemptionConfigSchema,
        'RejectJobRegistration?': 'boolean',
        'SchedulerAlgorithm?': 'string',
      }),
    )
    .output(SchedulerSetConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
