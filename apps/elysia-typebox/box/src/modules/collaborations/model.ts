import { t, type UnwrapSchema } from 'elysia'

export const CollaborationsModel = {
  get_collaborations_idParams: t.Object({ collaboration_id: t.String() }),
  get_collaborations_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_collaborations_idParams: t.Object({ collaboration_id: t.String() }),
  put_collaborations_idBody: t.Object({
    role: t.Optional(
      t.UnionEnum(
        [
          'editor',
          'viewer',
          'previewer',
          'uploader',
          'previewer uploader',
          'viewer uploader',
          'co-owner',
          'owner',
        ],
        { example: 'editor', description: 'The level of access granted.', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'accepted', 'rejected'], {
        example: 'accepted',
        description:
          'Set the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
        default: undefined,
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2019-08-29T23:59:00-07:00',
        description:
          'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
      }),
    ),
    can_view_path: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
      }),
    ),
  }),
  delete_collaborations_idParams: t.Object({ collaboration_id: t.String() }),
  get_collaborationsQuery: t.Object({
    status: t.Literal('pending'),
    fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_collaborationsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    notify: t.Optional(t.Boolean()),
  }),
  post_collaborationsBody: t.Object({
    item: t.Object(
      {
        type: t.Optional(
          t.UnionEnum(['file', 'folder'], {
            example: 'file',
            description: 'The type of the item that this collaboration will be\ngranted access to.',
            default: undefined,
          }),
        ),
        id: t.Optional(
          t.String({
            example: '11446498',
            description: 'The ID of the item that will be granted access to.',
          }),
        ),
      },
      { description: 'The item to attach the comment to.' },
    ),
    accessible_by: t.Object(
      {
        type: t.UnionEnum(['user', 'group'], {
          example: 'user',
          description: 'The type of collaborator to invite.',
          default: undefined,
        }),
        id: t.Optional(
          t.String({
            example: '23522323',
            description:
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
          }),
        ),
        login: t.Optional(
          t.String({
            example: 'john@example.com',
            description:
              'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
          }),
        ),
      },
      { description: 'The user or group to give access to the item.' },
    ),
    role: t.UnionEnum(
      [
        'editor',
        'viewer',
        'previewer',
        'uploader',
        'previewer uploader',
        'viewer uploader',
        'co-owner',
      ],
      { example: 'editor', description: 'The level of access granted.', default: undefined },
    ),
    is_access_only: t.Optional(
      t.Boolean({
        example: true,
        description:
          "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
      }),
    ),
    can_view_path: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2019-08-29T23:59:00-07:00',
        description:
          'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
      }),
    ),
  }),
} as const

export type CollaborationsModel = {
  [k in keyof typeof CollaborationsModel]: UnwrapSchema<(typeof CollaborationsModel)[k]>
}
