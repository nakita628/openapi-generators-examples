import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    tbValidator(
      'query',
      Type.Object({
        test: Type.Optional(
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
  .get('/scope/:job', tbValidator('param', Type.Object({ job: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put('/scope/:job', tbValidator('param', Type.Object({ job: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/scope/:job', tbValidator('param', Type.Object({ job: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/scope/:job', tbValidator('param', Type.Object({ job: Type.String() })), (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/scope/:job', tbValidator('param', Type.Object({ job: Type.String() })), (c) => { throw new Error('Not implemented') })
