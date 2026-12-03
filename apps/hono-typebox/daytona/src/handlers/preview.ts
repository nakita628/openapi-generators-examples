import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), authToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/access',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    tbValidator(
      'param',
      Type.Object({
        signedPreviewToken: Type.String(),
        port: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
