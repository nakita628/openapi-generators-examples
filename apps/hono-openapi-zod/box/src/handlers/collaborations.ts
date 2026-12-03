import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  CollaborationSchema,
  CollaborationsOffsetPaginatedSchema,
} from '../components'

export const collaborationsHandler = new Hono()
  .get(
    '/collaborations/:collaboration_id',
    describeRoute({
      operationId: 'get_collaborations_id',
      summary: 'Get collaboration',
      description: 'Retrieves a single collaboration.',
      responses: {
        '200': {
          description: 'Returns a collaboration object.',
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collaborations'],
    }),
    validator('param', z.object({ collaboration_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collaborations/:collaboration_id',
    describeRoute({
      operationId: 'put_collaborations_id',
      summary: 'Update collaboration',
      description:
        'Updates a collaboration.\nCan be used to change the owner of an item, or to\naccept collaboration invites. In case of accepting collaboration invite, role is not required.',
      responses: {
        '200': {
          description: 'Returns an updated collaboration object unless the owner has changed.',
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
        },
        '204': {
          description:
            'If the role is changed to `owner`, the collaboration is deleted\nand a new collaboration is created. The previous `owner` of\nthe old collaboration will be a `co-owner` on the new collaboration.',
        },
        '403': {
          description:
            'Returns an error if the authenticated user does not have the right\npermissions to update the collaboration.\n\nAdditionally, this error may occur when attempting to update the\n`expires_at` field for the collaboration without the **Automatically\nremove invited collaborators: Allow folder owners to extend the expiry\ndate** setting enabled in the admin dashboard of the enterprise.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collaborations'],
    }),
    validator('param', z.object({ collaboration_id: z.string() })),
    validator(
      'json',
      z.object({
        role: z
          .enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
            'owner',
          ])
          .meta({ description: 'The level of access granted.', examples: ['editor'] })
          .exactOptional(),
        status: z
          .enum(['pending', 'accepted', 'rejected'])
          .meta({
            description:
              'Set the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
            examples: ['accepted'],
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
            examples: ['2019-08-29T23:59:00-07:00'],
          })
          .exactOptional(),
        can_view_path: z
          .boolean()
          .meta({
            description:
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaborations/:collaboration_id',
    describeRoute({
      operationId: 'delete_collaborations_id',
      summary: 'Remove collaboration',
      description: 'Deletes a single collaboration.',
      responses: {
        '204': {
          description:
            'A blank response is returned if the collaboration was\nsuccessfully deleted.',
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collaborations'],
    }),
    validator('param', z.object({ collaboration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaborations',
    describeRoute({
      operationId: 'get_collaborations',
      summary: 'List pending collaborations',
      description: 'Retrieves all pending collaboration invites for this user.',
      responses: {
        '200': {
          description:
            'Returns a collection of pending collaboration objects.\n\nIf the user has no pending collaborations, the collection\nwill be empty.',
          content: {
            'application/json': { schema: resolver(CollaborationsOffsetPaginatedSchema) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collaborations (List)'],
    }),
    validator(
      'query',
      z.object({
        status: z.literal('pending'),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaborations',
    describeRoute({
      operationId: 'post_collaborations',
      summary: 'Create collaboration',
      description:
        "Adds a collaboration for a single user or a single group to a file\nor folder.\n\nCollaborations can be created using email address, user IDs, or a\ngroup IDs.\n\nIf a collaboration is being created with a group, access to\nthis endpoint is dependent on the group's ability to be invited.\n\nIf collaboration is in `pending` status, field `name` is redacted when:\n- a collaboration was created using `user_id`,\n- a collaboration was created using `login`.",
      responses: {
        '201': {
          description: 'Returns a new collaboration object.',
          content: { 'application/json': { schema: resolver(CollaborationSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create the collaboration.\n\n* `forbidden_by_policy`: Creating a\ncollaboration is forbidden due to information\nbarrier restrictions.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collaborations'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        notify: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        item: z
          .object({
            type: z
              .enum(['file', 'folder'])
              .meta({
                description:
                  'The type of the item that this collaboration will be\ngranted access to.',
                examples: ['file'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The ID of the item that will be granted access to.',
                examples: ['11446498'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The item to attach the comment to.' }),
        accessible_by: z
          .object({
            type: z
              .enum(['user', 'group'])
              .meta({ description: 'The type of collaborator to invite.', examples: ['user'] }),
            id: z
              .string()
              .meta({
                description:
                  'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
                examples: ['23522323'],
              })
              .exactOptional(),
            login: z
              .string()
              .meta({
                description:
                  'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The user or group to give access to the item.' }),
        role: z
          .enum([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ])
          .meta({ description: 'The level of access granted.', examples: ['editor'] }),
        is_access_only: z
          .boolean()
          .meta({
            description:
              "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
            examples: [true],
          })
          .exactOptional(),
        can_view_path: z
          .boolean()
          .meta({
            description:
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
            examples: [true],
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
            examples: ['2019-08-29T23:59:00-07:00'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
