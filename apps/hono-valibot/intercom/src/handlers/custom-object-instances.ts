import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', v.object({ custom_object_type_identifier: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          references_contact_id: v.string(),
          references_conversation_id: v.string(),
          external_id: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 150 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(150),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', v.object({ custom_object_type_identifier: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateOrUpdateCustomObjectInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', v.object({ custom_object_type_identifier: v.string() })),
    sValidator(
      'query',
      v.object({
        external_id: v.pipe(
          v.object({ external_id: v.string() }),
          v.description(
            'The unique identifier for the instance in the external system it originated from.',
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
