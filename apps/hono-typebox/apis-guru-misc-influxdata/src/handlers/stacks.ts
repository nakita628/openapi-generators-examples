import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    tbValidator(
      'query',
      Type.Object({
        orgID: Type.String(),
        name: Type.Optional(Type.String()),
        stackID: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        orgID: Type.Optional(Type.String()),
        urls: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:stack_id',
    tbValidator('param', Type.Object({ stack_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    tbValidator('param', Type.Object({ stack_id: Type.String() })),
    tbValidator('query', Type.Object({ orgID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    tbValidator('param', Type.Object({ stack_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        additionalResources: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.String(),
              resourceID: Type.String(),
              templateMetaName: Type.Optional(Type.String()),
            }),
          ),
        ),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        templateURLs: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    tbValidator('param', Type.Object({ stack_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
