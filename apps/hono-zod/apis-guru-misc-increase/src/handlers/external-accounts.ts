import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateAnExternalAccountParametersSchema,
  UpdateAnExternalAccountParametersSchema,
} from '../components'

export const externalAccountsHandler = new Hono()
  .get(
    '/external_accounts',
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
        'status.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'archived'])),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external_accounts',
    sValidator('json', CreateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external_accounts/:external_account_id',
    sValidator(
      'param',
      z.object({
        external_account_id: z
          .string()
          .meta({ description: 'The identifier of the External Account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external_accounts/:external_account_id',
    sValidator(
      'param',
      z.object({
        external_account_id: z.string().meta({ description: 'The external account identifier.' }),
      }),
    ),
    sValidator('json', UpdateAnExternalAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
