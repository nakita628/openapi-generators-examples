import { t, type UnwrapSchema } from 'elysia'

export const AddonModel = {
  getAddonLinkersByLinker_keyParams: t.Object({ linker_key: t.String() }),
  getAddonLinkersByLinker_keyValuesParams: t.Object({ linker_key: t.String() }),
  putAddonLinkersByLinker_keyValuesParams: t.Object({ linker_key: t.String() }),
  postAddonLinkersByLinker_keyValuesParams: t.Object({ linker_key: t.String() }),
  deleteAddonLinkersByLinker_keyValuesParams: t.Object({ linker_key: t.String() }),
  getAddonLinkersByLinker_keyValuesByValue_idParams: t.Object({
    linker_key: t.String(),
    value_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAddonLinkersByLinker_keyValuesByValue_idParams: t.Object({
    linker_key: t.String(),
    value_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type AddonModel = { [k in keyof typeof AddonModel]: UnwrapSchema<(typeof AddonModel)[k]> }
