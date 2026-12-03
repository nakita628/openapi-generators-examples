import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AgentRunnerSessionSetupSchema, AgentRunnerSessionAnswerSchema } from '../components'

export const agentRunnersHandler = new Hono()
  .get(
    '/agent_runners',
    sValidator(
      'query',
      v.object({
        site_id: v.string(),
        account_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        state: v.optional(v.string()),
        title: v.optional(v.string()),
        branch: v.optional(v.string()),
        result_branch: v.optional(v.string()),
        user_id: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners',
    sValidator(
      'query',
      v.object({
        site_id: v.string(),
        deploy_id: v.optional(v.string()),
        branch: v.optional(v.string()),
        prompt: v.optional(v.string()),
        agent: v.optional(v.string()),
        model: v.optional(v.string()),
        parent_agent_runner_id: v.optional(v.string()),
        dev_server_image: v.optional(v.string()),
        file_keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/stop',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/diff',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          strip_binary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/archive',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          state: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          order_by: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions',
    sValidator('param', v.object({ agent_runner_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          prompt: v.string(),
          agent: v.string(),
          model: v.string(),
          file_keys: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('json', AgentRunnerSessionSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          is_published: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    sValidator(
      'param',
      v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    sValidator(
      'param',
      v.object({ agent_runner_id: v.string(), agent_runner_session_id: v.string() }),
    ),
    sValidator('json', AgentRunnerSessionAnswerSchema),
    (c) => { throw new Error('Not implemented') },
  )
