import { t, type UnwrapSchema } from 'elysia'
import { SharedLinkOtpWritableSchema } from '../../components/schemas'

export const WebLinksModel = {
  post_web_linksBody: t.Object({
    url: t.String({
      example: 'https://box.com',
      description:
        'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
    }),
    parent: t.Object(
      { id: t.String({ example: '0', description: 'The ID of parent folder.' }) },
      { description: 'The parent folder to create the web link within.' },
    ),
    name: t.Optional(
      t.String({
        example: 'Box Website',
        description: 'Name of the web link. Defaults to the URL if not set.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Cloud Content Management',
        description: 'Description of the web link.',
      }),
    ),
  }),
  get_web_links_idParams: t.Object({ web_link_id: t.String() }),
  get_web_links_idHeaders: t.Object({ boxapi: t.Optional(t.String()) }),
  put_web_links_idParams: t.Object({ web_link_id: t.String() }),
  put_web_links_idBody: t.Object({
    url: t.Optional(
      t.String({
        example: 'https://box.com',
        description:
          'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
      }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          {
            id: t.Optional(t.String({ example: '123', description: 'The ID of parent item.' })),
            user_id: t.Optional(
              t.String({
                example: '12346930',
                description:
                  'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
              }),
            ),
          },
          { description: 'The parent for this item.' },
        ),
        t.Unknown(),
      ]),
    ),
    name: t.Optional(
      t.String({
        example: 'Box Website',
        description: 'A new name for the web link. Defaults to the URL if not set.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Cloud Content Management',
        description: 'A new description of the web link.',
      }),
    ),
    shared_link: t.Optional(
      t.Object(
        {
          access: t.Optional(
            t.UnionEnum(['open', 'company', 'collaborators'], {
              example: 'open',
              description:
                'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
              default: undefined,
            }),
          ),
          password: t.Optional(
            t.Union([
              t.String({
                example: 'do-not-use-this-password',
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
              }),
              t.Null(),
            ]),
          ),
          vanity_name: t.Optional(
            t.String({
              minLength: 12,
              example: 'my-shared-link',
              description:
                'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            }),
          ),
          unshared_at: t.Optional(
            t.Date({
              example: '2012-12-12T10:53:43-08:00',
              description:
                'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
            }),
          ),
          one_time_passcode: t.Optional(t.Intersect([SharedLinkOtpWritableSchema, t.Unknown()])),
        },
        { description: 'The settings for the shared link to update.' },
      ),
    ),
  }),
  post_web_links_idParams: t.Object({ web_link_id: t.String() }),
  post_web_links_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_web_links_idBody: t.Object({
    name: t.Optional(
      t.String({ example: 'Restored.docx', description: 'An optional new name for the web link.' }),
    ),
    parent: t.Optional(
      t.Intersect([
        t.Object(
          { id: t.Optional(t.String({ example: '123', description: 'The ID of parent item.' })) },
          { description: 'The parent for this item.' },
        ),
        t.Unknown(),
      ]),
    ),
  }),
  delete_web_links_idParams: t.Object({ web_link_id: t.String() }),
  get_web_links_id_trashParams: t.Object({ web_link_id: t.String() }),
  get_web_links_id_trashQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  delete_web_links_id_trashParams: t.Object({ web_link_id: t.String() }),
} as const

export type WebLinksModel = {
  [k in keyof typeof WebLinksModel]: UnwrapSchema<(typeof WebLinksModel)[k]>
}
