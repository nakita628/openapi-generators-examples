import { t, type UnwrapSchema } from 'elysia'

export const ViewsModel = {
  viewCreateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  viewGetByIdParams: t.Object({ viewId: t.String() }),
  viewGetByIdHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  viewUpdateParams: t.Object({ viewId: t.String() }),
  viewUpdateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  viewDestroyParams: t.Object({ viewId: t.String() }),
  viewDestroyHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  viewSearchHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  rowViewSearchParams: t.Object({ viewId: t.String() }),
  rowViewSearchHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
} as const

export type ViewsModel = { [k in keyof typeof ViewsModel]: UnwrapSchema<(typeof ViewsModel)[k]> }
