import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webLinksHandler = new Hono()
  .post(
    '/web_links',
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'Description of the web link.',
            examples: ['Cloud Content Management'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Name of the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          }),
        ),
        parent: Type.Object(
          { id: Type.String({ description: 'The ID of parent folder', examples: ['0'] }) },
          { description: 'The parent folder to create the web link within.' },
        ),
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.String({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-not-use-this-password'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
            },
            { description: 'The settings for the shared link to update.' },
          ),
        ),
        url: Type.String({
          description:
            'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
          examples: ['https://box.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('header', Type.Object({ boxapi: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'A new description of the web link.',
            examples: ['Cloud Content Management'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'A new name for the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item', examples: ['123'] }),
                ),
              },
              { description: 'The parent for this item' },
            ),
            Type.Any({
              description:
                'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
            }),
          ]),
        ),
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.String({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-not-use-this-password'],
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
            },
            { description: 'The settings for the shared link to update.' },
          ),
        ),
        url: Type.Optional(
          Type.String({
            description:
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            examples: ['https://box.com'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/web_links/:web_link_id',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'An optional new name for the web link.',
            examples: ['Restored.docx'],
          }),
        ),
        parent: Type.Optional(
          Type.Intersect([
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of parent item', examples: ['123'] }),
                ),
              },
              { description: 'The parent for this item' },
            ),
            Type.Any({
              description:
                'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#add_shared_link',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.String({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-not-use-this-password'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description: 'This value can only be `true` is `type` is `file`.',
                      examples: [false],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
            },
            {
              description:
                'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id#get_shared_link',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#remove_shared_link',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'By setting this value to `null`, the shared link\nis removed from the web link.',
                examples: [null],
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#update_shared_link',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        shared_link: Type.Optional(
          Type.Object(
            {
              access: Type.Optional(
                Type.Union(
                  [Type.Literal('open'), Type.Literal('company'), Type.Literal('collaborators')],
                  {
                    description:
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    examples: ['open'],
                  },
                ),
              ),
              password: Type.Optional(
                Type.String({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  examples: ['do-not-use-this-password'],
                }),
              ),
              permissions: Type.Optional(
                Type.Object({
                  can_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      examples: [true],
                    }),
                  ),
                  can_edit: Type.Optional(
                    Type.Boolean({
                      description: 'This value can only be `true` is `type` is `file`.',
                      examples: [true],
                    }),
                  ),
                  can_preview: Type.Optional(
                    Type.Boolean({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              unshared_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  examples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              vanity_name: Type.Optional(
                Type.String({
                  minLength: 12,
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  examples: ['my-shared-link'],
                }),
              ),
            },
            { description: 'The settings for the shared link to update.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id/trash',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id/trash',
    tbValidator('param', Type.Object({ web_link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
