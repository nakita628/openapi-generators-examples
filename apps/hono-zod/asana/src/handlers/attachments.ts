import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments/:attachment_gid',
    sValidator('param', z.object({ attachment_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attachments/:attachment_gid',
    sValidator('param', z.object({ attachment_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/attachments',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attachments',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        resource_subtype: z
          .enum(['asana', 'external'])
          .meta({
            description:
              'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
            examples: ['external'],
          })
          .exactOptional(),
        file: z.file().meta({ description: 'Required for `asana` attachments.\n' }).exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Required identifier of the parent task, project, or project_brief, as a string.\n',
          }),
        url: z
          .string()
          .meta({
            description:
              'The URL of the external resource being attached. Required for attachments of type `external`.\n',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the external resource being attached. Required for attachments of type `external`.\n',
          })
          .exactOptional(),
        connect_to_app: z
          .stringbool()
          .meta({
            description:
              '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
