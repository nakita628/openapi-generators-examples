import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
} from '../../components/schemas'

export const AttachmentsModel = {
  getAttachmentsForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    parent: t.String(),
  }),
  getAttachmentsForObjectResponse200: t.Object({
    data: t.Optional(t.Array(AttachmentCompactSchema)),
  }),
  createAttachmentForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createAttachmentForObjectBody: t.Form({
    connect_to_app: t.Optional(
      t.BooleanString({
        description:
          '*Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in.\n',
      }),
    ),
    file: t.Optional(t.File({ description: 'Required for `asana` attachments.\n' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'Required identifier of the parent task, project, or project_brief, as a string.\n',
      }),
    ),
    resource_subtype: t.Optional(
      t.UnionEnum(['asana', 'dropbox', 'gdrive', 'onedrive', 'box', 'vimeo', 'external'], {
        example: 'external',
        description:
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
  }),
  createAttachmentForObjectResponse200: t.Object({ data: t.Optional(AttachmentResponseSchema) }),
  getAttachmentParams: t.Object({ attachment_gid: t.String() }),
  getAttachmentQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getAttachmentResponse200: t.Object({ data: t.Optional(AttachmentResponseSchema) }),
  deleteAttachmentParams: t.Object({ attachment_gid: t.String() }),
  deleteAttachmentQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteAttachmentResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type AttachmentsModel = {
  [k in keyof typeof AttachmentsModel]: UnwrapSchema<(typeof AttachmentsModel)[k]>
}
