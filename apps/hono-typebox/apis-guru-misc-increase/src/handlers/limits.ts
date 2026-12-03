import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateALimitParametersSchema, UpdateALimitParametersSchema } from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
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
        model_id: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The model to retrieve limits for.',
          }),
        ),
        status: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 200,
            description: 'The status to retrieve limits for.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/limits', tbValidator('json', CreateALimitParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/limits/:limit_id',
    tbValidator(
      'param',
      Type.Object({
        limit_id: Type.String({ description: 'The identifier of the Limit to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    tbValidator(
      'param',
      Type.Object({ limit_id: Type.String({ description: 'The limit to update.' }) }),
    ),
    tbValidator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
