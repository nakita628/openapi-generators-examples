import { t, type UnwrapSchema } from 'elysia'
import { TrelloIDSchema, PosStringOrNumberSchema } from '../../components/schemas'

export const CustomfieldsModel = {
  postCustomfieldsBody: t.Object({
    idModel: TrelloIDSchema,
    modelType: t.Literal('board', {
      description:
        'The type of model that the Custom Field is being defined on. This should always be `board`.',
    }),
    name: t.String({ description: 'The name of the Custom Field' }),
    type: t.UnionEnum(['checkbox', 'list', 'number', 'text', 'date'], {
      description: 'The type of Custom Field to create.',
      default: undefined,
    }),
    options: t.Optional(t.String({ description: 'If the type is `checkbox` ' })),
    pos: PosStringOrNumberSchema,
    display_cardFront: t.Optional(
      t.Boolean({
        description: 'Whether this Custom Field should be shown on the front of Cards',
        default: true,
      }),
    ),
  }),
  getCustomfieldsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCustomfieldsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCustomfieldsIdBody: t.Object({
    name: t.Optional(t.String({ description: 'The name of the Custom Field' })),
    pos: t.Optional(PosStringOrNumberSchema),
    'display/cardFront': t.Optional(
      t.Boolean({ description: 'Whether to display this custom field on the front of cards' }),
    ),
  }),
  deleteCustomfieldsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCustomfieldsIdOptionsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCustomfieldsIdOptionsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCustomfieldsOptionsIdcustomfieldoptionParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCustomFieldOption: t.String({
      pattern: '^[0-9a-fA-F]{24}$',
      example: '5abbe4b7ddc1b351ef961414',
    }),
  }),
  deleteCustomfieldsOptionsIdcustomfieldoptionParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCustomFieldOption: t.String({
      pattern: '^[0-9a-fA-F]{24}$',
      example: '5abbe4b7ddc1b351ef961414',
    }),
  }),
} as const

export type CustomfieldsModel = {
  [k in keyof typeof CustomfieldsModel]: UnwrapSchema<(typeof CustomfieldsModel)[k]>
}
