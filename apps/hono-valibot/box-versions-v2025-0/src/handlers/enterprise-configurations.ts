import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const enterpriseConfigurationsHandler = new Hono().get(
  '/enterprise_configurations/:enterprise_id',
  sValidator('param', v.object({ enterprise_id: v.string() })),
  sValidator(
    'query',
    v.object({
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
