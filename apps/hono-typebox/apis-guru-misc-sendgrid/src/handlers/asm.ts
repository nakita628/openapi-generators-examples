import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SuppressionGroupRequestBaseSchema, SuppressionsRequestSchema } from '../components'

export const asmHandler = new Hono()
  .get(
    '/asm/groups',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', SuppressionGroupRequestBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/asm/groups/:group_id',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', SuppressionGroupRequestBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/groups/:group_id/suppressions',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/groups/:group_id/suppressions/search',
    tbValidator('param', Type.Object({ group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/groups/:group_id/suppressions/:email',
    tbValidator('param', Type.Object({ group_id: Type.String(), email: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/asm/suppressions/global',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', SuppressionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/global/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/asm/suppressions/global/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/asm/suppressions/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
