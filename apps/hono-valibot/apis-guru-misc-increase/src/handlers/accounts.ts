import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAnAccountParametersSchema, UpdateAnAccountParametersSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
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
          entity_id: v.pipe(
            v.string(),
            v.description('Filter Accounts for those belonging to the specified Entity.'),
          ),
          status: v.pipe(
            v.picklist(['open', 'closed']),
            v.description('Filter Accounts for those with the specified status.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', CreateAnAccountParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to retrieve.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to update.')),
      }),
    ),
    sValidator('json', UpdateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    sValidator(
      'param',
      v.object({
        account_id: v.pipe(v.string(), v.description('The identifier of the Account to close.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
