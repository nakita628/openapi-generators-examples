import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', type({ custom_object_type_identifier: 'string' })),
    sValidator(
      'query',
      type({
        'references_contact_id?': 'string',
        'references_conversation_id?': 'string',
        'external_id?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 150'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', type({ custom_object_type_identifier: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateOrUpdateCustomObjectInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', type({ custom_object_type_identifier: 'string' })),
    sValidator(
      'query',
      type({
        external_id: type({ external_id: 'string' }).describe(
          'The unique identifier for the instance in the external system it originated from.',
        ),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      type({ custom_object_type_identifier: 'string', custom_object_instance_id: 'string' }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      type({ custom_object_type_identifier: 'string', custom_object_instance_id: 'string' }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
