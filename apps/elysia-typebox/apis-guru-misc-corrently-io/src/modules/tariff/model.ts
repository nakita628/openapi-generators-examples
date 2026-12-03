import { t, type UnwrapSchema } from 'elysia'
import { Tariffh0Schema } from '../../components/schemas'

export const TariffModel = {
  tariffcomponentsQuery: t.Object({
    zipcode: t.Optional(t.String()),
    email: t.Optional(t.String()),
    kwha: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    milliseconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    wh: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  tariffSLPH0Query: t.Object({ zipcode: t.Optional(t.String()) }),
  tariffSLPH0Response200: t.Array(Tariffh0Schema),
} as const

export type TariffModel = { [k in keyof typeof TariffModel]: UnwrapSchema<(typeof TariffModel)[k]> }
