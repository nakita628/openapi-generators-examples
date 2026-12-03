import { t, type UnwrapSchema } from 'elysia'

export const TerminalsModel = {
  getTerminalsQuery: t.Object({
    searchQuery: t.Optional(t.String()),
    otpQuery: t.Optional(t.String()),
    countries: t.Optional(t.String()),
    merchantIds: t.Optional(t.String()),
    storeIds: t.Optional(t.String()),
    brandModels: t.Optional(t.String()),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postTerminalsTerminalIdReassignParams: t.Object({ terminalId: t.String() }),
  getTerminalsTerminalIdTerminalLogosParams: t.Object({ terminalId: t.String() }),
  patchTerminalsTerminalIdTerminalLogosParams: t.Object({ terminalId: t.String() }),
  getTerminalsTerminalIdTerminalSettingsParams: t.Object({ terminalId: t.String() }),
  patchTerminalsTerminalIdTerminalSettingsParams: t.Object({ terminalId: t.String() }),
  postTerminalsTerminalIdTerminalThemesUnapplyParams: t.Object({ terminalId: t.String() }),
  postTerminalsTerminalIdTerminalThemesIdApplyParams: t.Object({
    terminalId: t.String(),
    id: t.String(),
  }),
} as const

export type TerminalsModel = {
  [k in keyof typeof TerminalsModel]: UnwrapSchema<(typeof TerminalsModel)[k]>
}
