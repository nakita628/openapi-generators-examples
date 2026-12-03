import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PamMessageSchema } from '../components'

export const pamHandler = new Hono()
  .post('/pam/chat', tbValidator('json', PamMessageSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pam/profiles/client/:clientId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    tbValidator(
      'param',
      Type.Object({
        projectId: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
