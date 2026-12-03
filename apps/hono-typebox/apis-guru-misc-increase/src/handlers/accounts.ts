import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAnAccountParametersSchema, UpdateAnAccountParametersSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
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
        entity_id: Type.Optional(
          Type.String({
            description: 'Filter Accounts for those belonging to the specified Entity.',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('open'), Type.Literal('closed')], {
            description: 'Filter Accounts for those with the specified status.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', tbValidator('json', CreateAnAccountParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ description: 'The identifier of the Account to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ description: 'The identifier of the Account to update.' }),
      }),
    ),
    tbValidator('json', UpdateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ description: 'The identifier of the Account to close.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
