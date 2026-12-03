import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const CamModel = {
  get_activity_collectionQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
  get_instance_objectParams: t.Object({ id: t.String() }),
  get_instance_objectQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
  get_instance_objectResponse200: t.Array(AssociationSchema),
  get_model_propertiesQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
  get_model_property_valuesQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
  get_model_queryQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
  get_model_objectParams: t.Object({ id: t.String() }),
  get_physical_interactionQuery: t.Object({
    title: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
  }),
} as const

export type CamModel = { [k in keyof typeof CamModel]: UnwrapSchema<(typeof CamModel)[k]> }
