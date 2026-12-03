import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateAnAccountNumberParametersSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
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
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')], {
            description: 'The status to retrieve Account Numbers for.',
          }),
        ),
        account_id: Type.Optional(
          Type.String({
            description: 'Filter Account Numbers to those belonging to the specified Account.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account_numbers', tbValidator('json', CreateAnAccountNumberParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account_numbers/:account_number_id',
    tbValidator(
      'param',
      Type.Object({
        account_number_id: Type.String({
          description: 'The identifier of the Account Number to retrieve.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    tbValidator(
      'param',
      Type.Object({
        account_number_id: Type.String({ description: 'The identifier of the Account Number.' }),
      }),
    ),
    tbValidator('json', UpdateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
