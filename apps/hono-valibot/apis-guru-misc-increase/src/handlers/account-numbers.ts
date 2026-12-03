import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAnAccountNumberParametersSchema,
  UpdateAnAccountNumberParametersSchema,
} from '../components'

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'disabled', 'canceled']),
            v.description('The status to retrieve Account Numbers for.'),
          ),
          account_id: v.pipe(
            v.string(),
            v.description('Filter Account Numbers to those belonging to the specified Account.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account_numbers', sValidator('json', CreateAnAccountNumberParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number to retrieve.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    sValidator(
      'param',
      v.object({
        account_number_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Number.'),
        ),
      }),
    ),
    sValidator('json', UpdateAnAccountNumberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
