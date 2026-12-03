import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateOrUpdateCustomObjectInstanceRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const customObjectInstancesHandler = new Hono()
  .get(
    '/custom_object_instances/:custom_object_type_identifier',
    tbValidator('param', Type.Object({ custom_object_type_identifier: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        references_contact_id: Type.Optional(Type.String()),
        references_conversation_id: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_object_instances/:custom_object_type_identifier',
    tbValidator('param', Type.Object({ custom_object_type_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateOrUpdateCustomObjectInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier',
    tbValidator('param', Type.Object({ custom_object_type_identifier: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        external_id: Type.Object(
          { external_id: Type.String() },
          {
            description:
              'The unique identifier for the instance in the external system it originated from.',
          },
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_type_identifier: Type.String(),
        custom_object_instance_id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_object_instances/:custom_object_type_identifier/:custom_object_instance_id',
    tbValidator(
      'param',
      Type.Object({
        custom_object_type_identifier: Type.String(),
        custom_object_instance_id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
