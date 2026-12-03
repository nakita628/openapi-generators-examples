import { t, type UnwrapSchema } from 'elysia'

export const StoresModel = {
  getStoresQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    reference: t.Optional(t.String()),
    merchantId: t.Optional(t.String()),
  }),
  getStoresStoreIdParams: t.Object({ storeId: t.String() }),
  patchStoresStoreIdParams: t.Object({ storeId: t.String() }),
  getStoresStoreIdTerminalLogosParams: t.Object({ storeId: t.String() }),
  getStoresStoreIdTerminalLogosQuery: t.Object({ model: t.String() }),
  patchStoresStoreIdTerminalLogosParams: t.Object({ storeId: t.String() }),
  patchStoresStoreIdTerminalLogosQuery: t.Object({ model: t.String() }),
  getStoresStoreIdTerminalSettingsParams: t.Object({ storeId: t.String() }),
  patchStoresStoreIdTerminalSettingsParams: t.Object({ storeId: t.String() }),
  postStoresStoreIdTerminalThemesUnapplyParams: t.Object({ storeId: t.String() }),
  postStoresStoreIdTerminalThemesIdApplyParams: t.Object({ storeId: t.String(), id: t.String() }),
} as const

export type StoresModel = { [k in keyof typeof StoresModel]: UnwrapSchema<(typeof StoresModel)[k]> }
