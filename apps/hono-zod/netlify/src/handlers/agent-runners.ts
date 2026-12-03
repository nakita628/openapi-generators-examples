import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AgentRunnerSessionSetupSchema, AgentRunnerSessionAnswerSchema } from '../components'

export const agentRunnersHandler = new Hono()
  .get(
    '/agent_runners',
    sValidator(
      'query',
      z.object({
        site_id: z.string(),
        account_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        result_branch: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners',
    sValidator(
      'query',
      z.object({
        site_id: z.string(),
        deploy_id: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        parent_agent_runner_id: z.string().exactOptional(),
        dev_server_image: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/stop',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/diff',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        strip_binary: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/archive',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions',
    sValidator('param', z.object({ agent_runner_id: z.string() })),
    sValidator(
      'query',
      z.object({
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', AgentRunnerSessionSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    sValidator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    sValidator('query', z.object({ is_published: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    sValidator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    sValidator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    sValidator('json', AgentRunnerSessionAnswerSchema),
    (c) => { throw new Error('Not implemented') },
  )
