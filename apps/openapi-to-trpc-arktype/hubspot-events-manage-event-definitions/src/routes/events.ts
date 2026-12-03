import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionSchema,
  OptionInputSchema,
  PropertyPatchSchema,
  PropertySchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents202609EventDefinitions: t.procedure
    .input(
      type({
        'after?': 'string',
        'includeProperties?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchString?': 'string',
        'sortOrder?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitions: t.procedure
    .input(ExternalBehavioralEventTypeDefinitionEggSchema)
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvents202609EventDefinitionsEventName: t.procedure
    .input(type({ eventName: 'string' }))
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventName: t.procedure
    .input(type({ eventName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventName: t.procedure
    .input(
      type({
        eventName: 'string',
        'description?': type('string').describe(
          'A string providing a description of the event type.',
        ),
        'detailTemplate?': type('string').describe(
          'A string specifying the template for the details of the event type.',
        ),
        'headerTemplate?': type('string').describe(
          'A string defining the template for the header of the event type.',
        ),
        'label?': type('string').describe('A string representing the label of the event type.'),
        propertyOrder: type(PropertyPatchSchema)
          .array()
          .describe(
            'An array of PropertyPatch objects that specifies the order of properties for the event type.',
          ),
      }),
    )
    .output(ExternalBehavioralEventTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609EventDefinitionsEventNameProperty: t.procedure
    .input(
      type({
        eventName: 'string',
        'description?': type('string').describe(
          'A string providing additional information about the property.',
        ),
        label: type('string').describe(
          'A string representing the display name of the property. This field is required.',
        ),
        'name?': type('string').describe('A string representing the unique name of the property.'),
        'options?': type(OptionInputSchema)
          .array()
          .describe(
            'An array of OptionInput objects that define the possible values for the property.',
          ),
        type: type('string').describe(
          'A string indicating the data type of the property. This field is required.',
        ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(type({ eventName: 'string', propertyName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvents202609EventDefinitionsEventNamePropertyPropertyName: t.procedure
    .input(
      type({
        eventName: 'string',
        propertyName: 'string',
        'description?': type('string').describe(
          'A string providing additional information about the event property.',
        ),
        'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hidden?': 'boolean',
        'label?': type('string').describe(
          'A string representing the display name of the event property.',
        ),
        'options?': type(OptionInputSchema)
          .array()
          .describe(
            'An array of OptionInput objects, each defining a selectable option for the event property.',
          ),
      }),
    )
    .output(PropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609SendBatch: t.procedure
    .input(BatchedBehavioralEventHttpCompletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
