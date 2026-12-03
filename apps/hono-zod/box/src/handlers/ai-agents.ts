import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAiAgentSchema } from '../components'

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    sValidator(
      'query',
      z.object({
        mode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        agent_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_box_default: z.stringbool().default(false).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai_agents', sValidator('json', CreateAiAgentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai_agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai_agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    sValidator('json', CreateAiAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_agents/:agent_id',
    sValidator('param', z.object({ agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
