import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateDataAttributeRequestSchema,
  IntercomVersionSchema,
  UpdateDataAttributeRequestSchema,
} from '../components'

export const dataAttributesHandler = new Hono()
  .get(
    '/data_attributes',
    sValidator(
      'query',
      type({
        'model?': "'contact' | 'company'",
        'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_attributes',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_attributes/:data_attribute_id',
    sValidator(
      'param',
      type({
        data_attribute_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
