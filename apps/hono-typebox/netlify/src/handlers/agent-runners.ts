import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AgentRunnerSessionSetupSchema, AgentRunnerSessionAnswerSchema } from '../components'

export const agentRunnersHandler = new Hono()
  .get(
    '/agent_runners',
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.String(),
        account_id: Type.String(),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
        branch: Type.Optional(Type.String()),
        result_branch: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners',
    tbValidator(
      'query',
      Type.Object({
        site_id: Type.String(),
        deploy_id: Type.Optional(Type.String()),
        branch: Type.Optional(Type.String()),
        prompt: Type.Optional(Type.String()),
        agent: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        parent_agent_runner_id: Type.Optional(Type.String()),
        dev_server_image: Type.Optional(Type.String()),
        file_keys: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/stop',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/diff',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        strip_binary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/archive',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.String()),
        from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions',
    tbValidator('param', Type.Object({ agent_runner_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        prompt: Type.Optional(Type.String()),
        agent: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        file_keys: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', AgentRunnerSessionSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    tbValidator(
      'param',
      Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    tbValidator(
      'param',
      Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    tbValidator(
      'param',
      Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        is_published: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    tbValidator(
      'param',
      Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    tbValidator(
      'param',
      Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
    ),
    tbValidator('json', AgentRunnerSessionAnswerSchema),
    (c) => { throw new Error('Not implemented') },
  )
