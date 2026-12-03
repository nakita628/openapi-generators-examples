import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  customGetParams: t.Object({ path: t.String({ example: '/keys' }) }),
  customGetQuery: t.Object({ parameters: t.Optional(t.ObjectString({})) }),
  customGetResponse200: t.Object({}),
  customPutParams: t.Object({ path: t.String({ example: '/keys' }) }),
  customPutQuery: t.Object({ parameters: t.Optional(t.ObjectString({})) }),
  customPutBody: t.Object({}),
  customPutResponse200: t.Object({}),
  customPostParams: t.Object({ path: t.String({ example: '/keys' }) }),
  customPostQuery: t.Object({ parameters: t.Optional(t.ObjectString({})) }),
  customPostBody: t.Object({}),
  customPostResponse200: t.Object({}),
  customDeleteParams: t.Object({ path: t.String({ example: '/keys' }) }),
  customDeleteQuery: t.Object({ parameters: t.Optional(t.ObjectString({})) }),
  customDeleteResponse200: t.Object({}),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
