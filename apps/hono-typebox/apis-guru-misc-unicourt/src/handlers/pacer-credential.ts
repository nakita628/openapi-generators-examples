import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PacerCredentialRequestSchema } from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/pacerCredential', tbValidator('json', PacerCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pacerCredential/:pacerUserId',
    tbValidator(
      'param',
      Type.Object({ pacerUserId: Type.String({ minLength: 6, maxLength: 40 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    tbValidator(
      'param',
      Type.Object({ pacerUserId: Type.String({ minLength: 6, maxLength: 40 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
