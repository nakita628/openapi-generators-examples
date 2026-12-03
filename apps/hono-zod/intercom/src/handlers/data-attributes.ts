import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        model: z.enum(['contact', 'company']).exactOptional(),
        include_archived: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_attributes',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_attributes/:data_attribute_id',
    sValidator(
      'param',
      z.object({
        data_attribute_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
