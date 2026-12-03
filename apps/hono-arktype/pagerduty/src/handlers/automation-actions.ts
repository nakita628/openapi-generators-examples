import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  TeamReferenceSchema,
  ServiceReferenceSchema,
} from '../components'

export const automationActionsHandler = new Hono()
  .get(
    '/automation_actions/actions',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'name?': 'string',
        'runner_id?': 'string',
        'classification?': AutomationActionsActionClassificationEnumSchema,
        'team_id?': 'string',
        'service_id?': 'string',
        'action_type?': "'script' | 'process_automation'",
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        action: type(
          type(AutomationActionsScriptActionPostBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPostBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/actions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        action: type(
          type(AutomationActionsScriptActionPutBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPutBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/invocations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        invocation: type({ metadata: type({ incident_id: 'string', 'alert_id?': 'string' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ service: ServiceReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services/:service_id',
    sValidator('param', type({ id: 'string', service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/services/:service_id',
    sValidator('param', type({ id: 'string', service_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/teams',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams/:team_id',
    sValidator('param', type({ id: 'string', team_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/teams/:team_id',
    sValidator('param', type({ id: 'string', team_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations',
    sValidator(
      'query',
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
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'name?': 'string',
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'associated_actions'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/runners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners/:id/teams',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', type({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams/:team_id',
    sValidator('param', type({ id: 'string', team_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id/teams/:team_id',
    sValidator('param', type({ id: 'string', team_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
