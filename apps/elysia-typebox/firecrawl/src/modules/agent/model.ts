import { t, type UnwrapSchema } from 'elysia'
import {
  AgentExchangeSummarySchema,
  AgentPendingApprovalSchema,
  AgentTraceEventSchema,
  AuditMetadataSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'

export const AgentModel = {
  listAgentsQuery: t.Object({
    before: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  listAgentsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    agents: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ format: 'uuid' })),
          createdAt: t.Optional(t.Date()),
          targetHint: t.Optional(
            t.String({
              description: "Short hint describing the run's target (first URL or prompt)",
            }),
          ),
          origin: t.Optional(t.String({ description: 'Origin of the run (e.g. "api")' })),
          integration: t.Optional(
            t.String({ description: 'Integration identifier, if the run was started with one' }),
          ),
          settings: t.Optional(
            t.Object({
              hidden: t.Optional(t.Boolean()),
              starred: t.Optional(t.Boolean()),
              label: t.Optional(t.String()),
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['processing', 'completed', 'failed'], { default: undefined }),
          ),
          options: t.Optional(
            t.Object(
              {
                urls: t.Optional(t.Array(t.String({ format: 'uri' }))),
                prompt: t.Optional(t.String()),
                schema: t.Optional(t.Object({})),
                model: t.Optional(
                  t.UnionEnum(['spark-2', 'spark-1-pro', 'spark-1-mini'], {
                    description:
                      'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                    default: undefined,
                  }),
                ),
                effort: t.Optional(
                  t.UnionEnum(['low', 'medium', 'high'], {
                    description:
                      'Reasoning budget used for the agent run (only present for runs that set effort)',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Options the run was started with' },
            ),
          ),
        }),
      ),
    ),
    next: t.Optional(
      t.String({
        description: 'Absolute URL of the next page. Only present when more pages exist.',
      }),
    ),
  }),
  listAgentsResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Invalid before timestamp.' })),
  }),
  startAgentBody: t.Object({
    urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        description: 'Optional list of URLs to constrain the agent to',
      }),
    ),
    prompt: t.String({
      maxLength: 10000,
      description: 'The prompt describing what data to extract',
    }),
    schema: t.Optional(
      t.Object({}, { description: 'Optional JSON schema to structure the extracted data' }),
    ),
    maxCredits: t.Optional(
      t.Number({
        description:
          'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
      }),
    ),
    strictConstrainToURLs: t.Optional(
      t.Boolean({ description: 'If true, agent will only visit URLs provided in the urls array' }),
    ),
    model: t.Optional(
      t.UnionEnum(['spark-2', 'spark-1-mini', 'spark-1-pro'], {
        description:
          'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
        default: 'spark-2',
      }),
    ),
    effort: t.Optional(
      t.UnionEnum(['low', 'medium', 'high'], {
        description:
          'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
        default: undefined,
      }),
    ),
    webhook: t.Optional(
      t.Object(
        {
          url: t.String({ format: 'uri', description: 'The URL to send webhook events to.' }),
          headers: t.Optional(
            t.Record(t.String(), t.String(), {
              description: 'Headers to send to the webhook URL.',
            }),
          ),
          metadata: t.Optional(
            t.Record(t.String(), t.String(), {
              description:
                'Custom metadata that will be included in all webhook payloads for this agent job.',
            }),
          ),
          events: t.Optional(
            t.Array(
              t.UnionEnum(['started', 'action', 'completed', 'failed', 'cancelled'], {
                default: undefined,
              }),
              {
                description: 'The events to send to the webhook URL. Defaults to all events.',
                default: ['started', 'action', 'completed', 'failed', 'cancelled'],
              },
            ),
          ),
        },
        {
          description:
            'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
        },
      ),
    ),
    auditMetadata: t.Optional(AuditMetadataSchema),
    threatProtection: t.Optional(ThreatProtectionOverrideSchema),
    threadId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['extract', 'chat'], {
        description:
          "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
        default: 'extract',
      }),
    ),
    exchange: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
              default: true,
            }),
          ),
          toolkits: t.Optional(
            t.Array(t.String(), {
              maxItems: 5,
              description:
                'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
            }),
          ),
          maxCalls: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 30,
              description: 'Most provider calls the agent may make in this turn.',
              default: 16,
            }),
          ),
          requireApproval: t.Optional(
            t.Boolean({
              description:
                'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
              default: false,
            }),
          ),
          approve: t.Optional(
            t.Object(
              {
                approvalId: t.String({
                  format: 'uuid',
                  description: 'The `pendingApproval.id` to answer.',
                }),
                callIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                  }),
                ),
                always: t.Optional(
                  t.Boolean({
                    description:
                      'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                    default: false,
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
              },
            ),
          ),
          decline: t.Optional(
            t.Object(
              {
                approvalId: t.String({
                  format: 'uuid',
                  description: 'The `pendingApproval.id` to answer.',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
              },
            ),
          ),
          onTermsRequired: t.Optional(
            t.UnionEnum(['skip', 'ask'], {
              description:
                "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
              default: 'skip',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
        },
      ),
    ),
  }),
  startAgentResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    threadId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
      }),
    ),
    threadTurn: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "This run's turn in the thread, starting at 1.",
      }),
    ),
  }),
  startAgentResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Invalid JSON schema: ...' })),
  }),
  startAgentResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  startAgentResponse403: t.Object({
    error: t.Optional(
      t.String({
        example:
          "This URL (https://example.com) is blocked by your organization's threat protection policy (rule: blocklist). If you believe this is a mistake, contact your organization administrator to adjust the policy (e.g. whitelist the domain).",
      }),
    ),
  }),
  startAgentResponse429: t.Object({
    error: t.Optional(t.String({ example: 'Rate limit exceeded.' })),
  }),
  startAgentResponse500: t.Object({
    error: t.Optional(t.String({ example: 'Failed to passthrough agent request.' })),
  }),
  getAgentStatusParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  getAgentStatusResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    status: t.Optional(t.UnionEnum(['processing', 'completed', 'failed'], { default: undefined })),
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
        },
      ),
    ),
    partial: t.Optional(t.Unknown()),
    partialSchemaValid: t.Optional(
      t.Boolean({
        description:
          "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
      }),
    ),
    stopReason: t.Optional(
      t.Literal('credit_limit_reached', {
        description:
          'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
      }),
    ),
    model: t.Optional(
      t.UnionEnum(['spark-2', 'spark-1-pro', 'spark-1-mini'], {
        description:
          'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
        default: 'spark-2',
      }),
    ),
    effort: t.Optional(
      t.UnionEnum(['low', 'medium', 'high'], {
        description:
          'Reasoning budget used for the agent run (only present for runs that set effort)',
        default: undefined,
      }),
    ),
    error: t.Optional(
      t.String({ description: 'Error message (only present when status is failed)' }),
    ),
    expiresAt: t.Optional(t.Date()),
    creditsUsed: t.Optional(t.Number()),
    threadId: t.Optional(
      t.String({ format: 'uuid', description: 'The thread this run belongs to.' }),
    ),
    threadTurn: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "This run's turn in the thread, starting at 1.",
      }),
    ),
    mode: t.Optional(t.UnionEnum(['extract', 'chat'], { default: undefined })),
    suggestions: t.Optional(
      t.Array(t.Object({ label: t.Optional(t.String()), prompt: t.Optional(t.String()) }), {
        description: 'Follow-ups the agent offers for the next turn of the thread.',
      }),
    ),
    pendingApproval: t.Optional(AgentPendingApprovalSchema),
    exchange: t.Optional(AgentExchangeSummarySchema),
  }),
  getAgentStatusResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Invalid job ID format. Job ID must be a valid UUID.' })),
  }),
  getAgentStatusResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Agent job not found' })),
  }),
  cancelAgentParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  cancelAgentResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  cancelAgentResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Invalid job ID format. Job ID must be a valid UUID.' })),
  }),
  cancelAgentResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Agent job not found' })),
  }),
  cancelAgentResponse409: t.Object({
    error: t.Optional(t.String({ example: 'Agent already finished' })),
  }),
  getAgentTraceParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  getAgentTraceQuery: t.Object({
    liveView: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
  }),
  getAgentTraceResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    events: t.Optional(
      t.Array(AgentTraceEventSchema, {
        description:
          'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
      }),
    ),
    creditsUsed: t.Optional(
      t.Number({ description: 'Credits consumed so far, capped at maxCredits if one was set.' }),
    ),
    activeBrowserSessions: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          liveViewUrl: t.Optional(t.String()),
          viewport: t.Optional(
            t.Object({ width: t.Optional(t.Number()), height: t.Optional(t.Number()) }),
          ),
        }),
        { description: 'Currently active browser sessions (only present when liveView=true).' },
      ),
    ),
  }),
  getAgentTraceResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Trace is only available for Spark 2 extracts' })),
  }),
  getAgentTraceResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Agent job not found' })),
  }),
  getAgentSnapshotParams: t.Object({
    jobId: t.String({ format: 'uuid' }),
    snapshotId: t.String({ format: 'uuid' }),
  }),
  getAgentSnapshotResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    snapshotId: t.Optional(t.String({ format: 'uuid' })),
    snapshot: t.Optional(
      t.String({
        description:
          "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
      }),
    ),
  }),
  getAgentSnapshotResponse400: t.Object({
    error: t.Optional(t.String({ example: 'Snapshots are only available for Spark 2 extracts' })),
  }),
  getAgentSnapshotResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Agent job not found' })),
  }),
} as const

export type AgentModel = { [k in keyof typeof AgentModel]: UnwrapSchema<(typeof AgentModel)[k]> }
