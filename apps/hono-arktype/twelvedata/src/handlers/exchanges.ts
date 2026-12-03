import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypeEnumSchema, FormatEnumSchema } from '../components'

export const exchangesHandler = new Hono().get(
  '/exchanges',
  sValidator(
    'query',
    type({
      'type?': TypeEnumSchema,
      'name?': 'string',
      'code?': 'string',
      'country?': 'string',
      'format?': FormatEnumSchema,
      'delimiter?': 'string',
      'show_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
