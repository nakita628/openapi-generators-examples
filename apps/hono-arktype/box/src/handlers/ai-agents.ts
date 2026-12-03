import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAiAgentSchema } from '../components'

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    sValidator(
      'query',
      type({
        'mode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'agent_state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_box_default?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai_agents', sValidator('json', CreateAiAgentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai_agents/:agent_id',
    sValidator('param', type({ agent_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai_agents/:agent_id',
    sValidator('param', type({ agent_id: 'string' })),
    sValidator('json', CreateAiAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ai_agents/:agent_id', sValidator('param', type({ agent_id: 'string' })), (c) => { throw new Error('Not implemented') })
