import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.string(),
          runner_id: v.string(),
          classification: AutomationActionsActionClassificationEnumSchema,
          team_id: v.string(),
          service_id: v.string(),
          action_type: v.pipe(
            v.picklist(['script', 'process_automation']),
            v.metadata({ examples: ['process_automation'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPostBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/actions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPutBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/invocations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        invocation: v.object({
          metadata: v.object({ incident_id: v.string(), alert_id: v.optional(v.string()) }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ service: ServiceReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/services/:service_id',
    sValidator('param', v.object({ id: v.string(), service_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/services/:service_id',
    sValidator('param', v.object({ id: v.string(), service_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/actions/:id/teams',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/actions/:id/teams/:team_id',
    sValidator('param', v.object({ id: v.string(), team_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/actions/:id/teams/:team_id',
    sValidator('param', v.object({ id: v.string(), team_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations',
    sValidator(
      'query',
      v.partial(
        v.object({
          invocation_state: v.pipe(
            v.picklist([
              'prepared',
              'created',
              'sent',
              'queued',
              'running',
              'aborted',
              'completed',
              'error',
              'unknown',
            ]),
            v.description(
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            ),
            v.metadata({ examples: ['sent'] }),
          ),
          not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema,
          incident_id: v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
          action_id: v.pipe(v.string(), v.metadata({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/invocations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.string(),
          'include[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.literal('associated_actions'),
                v.metadata({ examples: ['associated_actions'] }),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarPostBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookPostBody') }),
          ]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation_actions/runners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookBody') }),
          ]),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation_actions/runners/:id/teams',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ team: TeamReferenceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation_actions/runners/:id/teams/:team_id',
    sValidator('param', v.object({ id: v.string(), team_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation_actions/runners/:id/teams/:team_id',
    sValidator('param', v.object({ id: v.string(), team_id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
