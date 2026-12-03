import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAiAgentSchema } from '../components'

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(Type.Array(Type.String())),
        fields: Type.Optional(Type.Array(Type.String())),
        agent_state: Type.Optional(Type.Array(Type.String())),
        include_box_default: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai_agents', tbValidator('json', CreateAiAgentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai_agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai_agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    tbValidator('json', CreateAiAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_agents/:agent_id',
    tbValidator('param', Type.Object({ agent_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
