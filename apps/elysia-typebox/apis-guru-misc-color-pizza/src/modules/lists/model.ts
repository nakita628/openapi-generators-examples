import { t, type UnwrapSchema } from 'elysia'
import { ListDescriptionSchema } from '../../components/schemas'

export const ListsModel = {
  getListsResponse200: t.Object({
    listDescriptions: t.Optional(
      t.Object({
        basic: t.Optional(ListDescriptionSchema),
        bestOf: t.Optional(ListDescriptionSchema),
        chineseTraditional: t.Optional(ListDescriptionSchema),
        default: t.Optional(ListDescriptionSchema),
        french: t.Optional(ListDescriptionSchema),
        html: t.Optional(ListDescriptionSchema),
        japaneseTraditional: t.Optional(ListDescriptionSchema),
        leCorbusier: t.Optional(ListDescriptionSchema),
        nbsIscc: t.Optional(ListDescriptionSchema),
        ntc: t.Optional(ListDescriptionSchema),
        osxcrayons: t.Optional(ListDescriptionSchema),
        ral: t.Optional(ListDescriptionSchema),
        ridgway: t.Optional(ListDescriptionSchema),
        risograph: t.Optional(ListDescriptionSchema),
        sanzoWadaI: t.Optional(ListDescriptionSchema),
        thesaurus: t.Optional(ListDescriptionSchema),
        werner: t.Optional(ListDescriptionSchema),
        wikipedia: t.Optional(ListDescriptionSchema),
        windows: t.Optional(ListDescriptionSchema),
        x11: t.Optional(ListDescriptionSchema),
        xkcd: t.Optional(ListDescriptionSchema),
      }),
    ),
    localAvailableColorNameLists: t.Optional(t.Array(t.String())),
  }),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
