import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomFieldSchema, PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      type({
        idModel: TrelloIDSchema.describe(
          'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
        ),
        modelType: type("'board'").describe(
          'The type of model that the Custom Field is being defined on. This should always be `board`.',
        ),
        name: type('string').describe('The name of the Custom Field'),
        type: type("'checkbox' | 'list' | 'number' | 'text' | 'date'").describe(
          'The type of Custom Field to create.',
        ),
        'options?': type('string').describe('If the type is `checkbox` '),
        pos: PosStringOrNumberSchema.describe(''),
        'display_cardFront?': type('boolean').describe(
          'Whether this Custom Field should be shown on the front of Cards',
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsId: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': type('string').describe('The name of the Custom Field'),
        'pos?': PosStringOrNumberSchema,
        'display/cardFront?': type('boolean').describe(
          'Whether to display this custom field on the front of cards',
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptions: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomFieldsIdOptions: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsIdOptionsIdCustomFieldOption: t.procedure
    .input(type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
