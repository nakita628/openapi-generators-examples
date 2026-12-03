import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAnAccountParametersSchema, UpdateAnAccountParametersSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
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
        entity_id: z
          .string()
          .meta({ description: 'Filter Accounts for those belonging to the specified Entity.' })
          .exactOptional(),
        status: z
          .enum(['open', 'closed'])
          .meta({ description: 'Filter Accounts for those with the specified status.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', CreateAnAccountParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to update.' }),
      }),
    ),
    sValidator('json', UpdateAnAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    sValidator(
      'param',
      z.object({
        account_id: z.string().meta({ description: 'The identifier of the Account to close.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
