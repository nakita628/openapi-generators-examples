import { t, type UnwrapSchema } from 'elysia'
import {
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
} from '../../components/schemas'

export const ComponentsModel = {
  getByRealmComponentsParams: t.Object({ realm: t.String() }),
  getByRealmComponentsQuery: t.Object({
    name: t.Optional(t.String()),
    parent: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  getByRealmComponentsResponse2XX: t.Array(ComponentRepresentationSchema),
  postByRealmComponentsParams: t.Object({ realm: t.String() }),
  getByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  putByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteByRealmComponentsByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmComponentsByIdSubComponentTypesParams: t.Object({ realm: t.String(), id: t.String() }),
  getByRealmComponentsByIdSubComponentTypesQuery: t.Object({ type: t.Optional(t.String()) }),
  getByRealmComponentsByIdSubComponentTypesResponse2XX: t.Array(ComponentTypeRepresentationSchema),
} as const

export type ComponentsModel = {
  [k in keyof typeof ComponentsModel]: UnwrapSchema<(typeof ComponentsModel)[k]>
}
