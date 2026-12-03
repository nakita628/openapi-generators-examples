import { t, type UnwrapSchema } from 'elysia'

export const TablesModel = {
  rowCreateParams: t.Object({ tableId: t.String() }),
  rowCreateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  rowGetByIdParams: t.Object({ tableId: t.String(), rowId: t.String() }),
  rowGetByIdHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  rowUpdateParams: t.Object({ tableId: t.String(), rowId: t.String() }),
  rowUpdateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  rowDestroyParams: t.Object({ tableId: t.String(), rowId: t.String() }),
  rowDestroyHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  rowSearchParams: t.Object({ tableId: t.String() }),
  rowSearchHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  tableCreateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  tableGetByIdParams: t.Object({ tableId: t.String() }),
  tableGetByIdHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  tableUpdateParams: t.Object({ tableId: t.String() }),
  tableUpdateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  tableDestroyParams: t.Object({ tableId: t.String() }),
  tableDestroyHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  tableSearchHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
} as const

export type TablesModel = { [k in keyof typeof TablesModel]: UnwrapSchema<(typeof TablesModel)[k]> }
