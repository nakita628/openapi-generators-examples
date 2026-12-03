import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { JsonObjectSchema, ScaffolderScaffoldOptionsSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), kind: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/tasks',
    tbValidator(
      'query',
      Type.Object({
        createdBy: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/tasks', tbValidator('json', ScaffolderScaffoldOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/tasks/:taskId', tbValidator('param', Type.Object({ taskId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tasks/:taskId/cancel',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ secrets: Type.Optional(Type.Record(Type.String(), Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(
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
    '/v2/dry-run',
    tbValidator(
      'json',
      Type.Object({
        template: Type.Object({}),
        values: JsonObjectSchema,
        secrets: Type.Optional(Type.Record(Type.String(), Type.String())),
        directoryContents: Type.Array(
          Type.Object({
            path: Type.Optional(Type.String()),
            base64Content: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    tbValidator('param', Type.Object({ provider: Type.String(), resource: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ context: Type.Record(Type.String(), Type.String()), token: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/templating-extensions', (c) => { throw new Error('Not implemented') })
