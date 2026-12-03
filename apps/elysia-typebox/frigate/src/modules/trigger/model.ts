import { t, type UnwrapSchema } from 'elysia'

export const TriggerModel = {
  create_trigger_embedding_trigger_embedding_postQuery: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    name: t.String({ title: 'Name' }),
  }),
  create_trigger_embedding_trigger_embedding_postResponse200: t.Object(
    {},
    { title: 'Response Create Trigger Embedding Trigger Embedding Post' },
  ),
  update_trigger_embedding_trigger_embedding__camera_name___name__putParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    name: t.String({ title: 'Name' }),
  }),
  update_trigger_embedding_trigger_embedding__camera_name___name__putResponse200: t.Object(
    {},
    { title: 'Response Update Trigger Embedding Trigger Embedding Camera Name   Name  Put' },
  ),
  delete_trigger_embedding_trigger_embedding__camera_name___name__deleteParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    name: t.String({ title: 'Name' }),
  }),
  delete_trigger_embedding_trigger_embedding__camera_name___name__deleteResponse200: t.Object(
    {},
    { title: 'Response Delete Trigger Embedding Trigger Embedding Camera Name   Name  Delete' },
  ),
} as const

export type TriggerModel = {
  [k in keyof typeof TriggerModel]: UnwrapSchema<(typeof TriggerModel)[k]>
}
