import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    tbValidator(
      'query',
      Type.Object({
        callout_trigger: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        interval: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        ondemand_trigger: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        scheduled_trigger: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/import',
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/metrics.json',
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.String({ format: 'date' }),
        endDate: Type.String({ format: 'date' }),
        metrics: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        instance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        action_type: Type.Optional(Type.String()),
        object: Type.Optional(Type.String()),
        object_id: Type.Optional(Type.String()),
        call_type: Type.Optional(Type.String()),
        workflow_id: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/tasks/batch_update',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/tasks/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/tasks/:task_id/rerun',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/:workflow_id',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:workflow_id/export',
    tbValidator(
      'param',
      Type.Object({
        workflow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/run',
    tbValidator(
      'param',
      Type.Object({
        workflow_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
