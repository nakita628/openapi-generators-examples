import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          model: v.picklist(['contact', 'company']),
          include_archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data_attributes',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data_attributes/:data_attribute_id',
    sValidator(
      'param',
      v.object({
        data_attribute_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateDataAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
