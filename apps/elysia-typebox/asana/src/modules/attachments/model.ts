import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../../components/schemas'

export const AttachmentsModel = {
  getAttachmentParams: t.Object({ attachment_gid: t.String() }),
  getAttachmentQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'connected_to_app',
            'created_at',
            'download_url',
            'host',
            'name',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permanent_url',
            'resource_subtype',
            'size',
            'view_url',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getAttachmentResponse200: t.Object({ data: t.Optional(AttachmentResponseSchema) }),
  deleteAttachmentParams: t.Object({ attachment_gid: t.String() }),
  deleteAttachmentQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteAttachmentResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getAttachmentsForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    parent: t.String(),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'connected_to_app',
            'created_at',
            'download_url',
            'host',
            'name',
            'offset',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'permanent_url',
            'resource_subtype',
            'size',
            'uri',
            'view_url',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getAttachmentsForObjectResponse200: t.Object({
    data: t.Optional(t.Array(AttachmentCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createAttachmentForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'connected_to_app',
            'created_at',
            'download_url',
            'host',
            'name',
            'parent',
            'parent.created_by',
            'parent.name',
            'parent.resource_subtype',
            'permanent_url',
            'resource_subtype',
            'size',
            'view_url',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createAttachmentForObjectBody: t.Form({
    resource_subtype: t.Optional(
      t.UnionEnum(['asana', 'external'], {
        example: 'external',
        description:
          'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
        default: undefined,
      }),
    ),
    file: t.Optional(t.File({ description: 'Required for `asana` attachments.\n' })),
    parent: t.String({
      description:
        'Required identifier of the parent task, project, or project_brief, as a string.\n',
    }),
    url: t.Optional(
      t.String({
        description:
          'The URL of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the external resource being attached. Required for attachments of type `external`.\n',
      }),
    ),
    connect_to_app: t.Optional(
      t.BooleanString({
        description:
          '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
      }),
    ),
  }),
  createAttachmentForObjectResponse200: t.Object({ data: t.Optional(AttachmentResponseSchema) }),
} as const

export type AttachmentsModel = {
  [k in keyof typeof AttachmentsModel]: UnwrapSchema<(typeof AttachmentsModel)[k]>
}
