import { t, type UnwrapSchema } from 'elysia'
import { PermissionTypeSchema, StoryCollaboratorSchema } from '../../components/schemas'

export const CollaboratorsModel = {
  collaborators_postResponse200: t.Array(PermissionTypeSchema, {
    title: 'List of Permission Types',
  }),
  story_id_collaborators_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_collaborators_getResponse200: t.Array(StoryCollaboratorSchema),
  story_id_collaborators_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_collaborators_userid_permissiontype_getParams: t.Object({
    id: t.String({ format: 'uuid' }),
    story_collaborator_userid: t.String({ format: 'uuid' }),
    permissiontype: t.String(),
  }),
  story_id_collaborators_inactive_postParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_collaborators_userid_getParams: t.Object({
    id: t.String({ format: 'uuid' }),
    story_collaborator_userid: t.String({ format: 'uuid' }),
  }),
  story_id_collaborators_userid_putParams: t.Object({
    id: t.String({ format: 'uuid' }),
    story_collaborator_userid: t.String({ format: 'uuid' }),
  }),
  story_id_collaborators_userid_deleteParams: t.Object({
    id: t.String({ format: 'uuid' }),
    story_collaborator_userid: t.String({ format: 'uuid' }),
  }),
} as const

export type CollaboratorsModel = {
  [k in keyof typeof CollaboratorsModel]: UnwrapSchema<(typeof CollaboratorsModel)[k]>
}
