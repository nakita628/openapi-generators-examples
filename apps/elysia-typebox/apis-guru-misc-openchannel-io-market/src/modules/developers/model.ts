import { t, type UnwrapSchema } from 'elysia'

export const DevelopersModel = {
  getDevelopersQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDevelopersByDeveloperIdParams: t.Object({ developerId: t.String() }),
  postDevelopersByDeveloperIdParams: t.Object({ developerId: t.String() }),
  postDevelopersByDeveloperIdQuery: t.Object({
    type: t.Optional(t.String()),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
  deleteDevelopersByDeveloperIdParams: t.Object({ developerId: t.String() }),
  patchDevelopersByDeveloperIdParams: t.Object({ developerId: t.String() }),
  patchDevelopersByDeveloperIdQuery: t.Object({
    type: t.Optional(t.String()),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
    name: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
} as const

export type DevelopersModel = {
  [k in keyof typeof DevelopersModel]: UnwrapSchema<(typeof DevelopersModel)[k]>
}
