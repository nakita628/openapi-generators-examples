import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateAnAccountNumberParametersSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    sValidator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'disabled', 'canceled'])
          .meta({ description: 'The status to retrieve Account Numbers for.' })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter Account Numbers to those belonging to the specified Account.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account_numbers', sValidator('json', CreateAnAccountNumberParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      z.object({
        account_number_id: z
          .string()
          .meta({ description: 'The identifier of the Account Number to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      z.object({
        account_number_id: z
          .string()
          .meta({ description: 'The identifier of the Account Number.' }),
      }),
    ),
    sValidator('json', UpdateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
