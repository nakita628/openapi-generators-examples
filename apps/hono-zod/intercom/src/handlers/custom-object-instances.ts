import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', z.object({ custom_object_type_identifier: z.string() })),
    sValidator(
      'query',
      z.object({
        references_contact_id: z.string().exactOptional(),
        references_conversation_id: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(150),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', z.object({ custom_object_type_identifier: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateOrUpdateCustomObjectInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    sValidator('param', z.object({ custom_object_type_identifier: z.string() })),
    sValidator(
      'query',
      z.object({
        external_id: z
          .object({ external_id: z.string() })
          .meta({
            description:
              'The unique identifier for the instance in the external system it originated from.',
          }),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      z.object({
        custom_object_type_identifier: z.string(),
        custom_object_instance_id: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    sValidator(
      'param',
      z.object({
        custom_object_type_identifier: z.string(),
        custom_object_instance_id: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
