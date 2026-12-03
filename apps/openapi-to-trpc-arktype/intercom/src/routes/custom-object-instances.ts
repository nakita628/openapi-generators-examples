import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstancesPaginatedListSchema,
} from '../components'

const t = initTRPC.create()

export const customObjectInstancesRouter = t.router({
  getCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      type({
        custom_object_type_identifier: 'string',
        'references_contact_id?': 'string',
        'references_conversation_id?': 'string',
        'external_id?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 150',
      }),
    )
    .output(
      type(type(CustomObjectInstancesPaginatedListSchema).or(CustomObjectInstanceSchema)).or(
        CustomObjectInstanceNotFoundSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      type({
        custom_object_type_identifier: 'string',
        'external_id?': type('string').describe(
          'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
        ),
        'external_created_at?': type('number.integer | null').describe(
          'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        ),
        'external_updated_at?': type('number.integer | null').describe(
          'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        ),
        'custom_attributes?': type(
          type({ '[string]': 'string | null | number.integer | number | boolean | string[]' }),
        )
          .or('null')
          .describe(
            'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
          ),
      }),
    )
    .output(CustomObjectInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifier: t.procedure
    .input(
      type({
        custom_object_type_identifier: 'string',
        external_id: type({ external_id: 'string' }).describe(
          'The unique identifier for the instance in the external system it originated from.',
        ),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(type({ custom_object_type_identifier: 'string', custom_object_instance_id: 'string' }))
    .output(type(CustomObjectInstanceSchema).or(CustomObjectInstanceNotFoundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: t.procedure
    .input(type({ custom_object_type_identifier: 'string', custom_object_instance_id: 'string' }))
    .output(CustomObjectInstanceDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
