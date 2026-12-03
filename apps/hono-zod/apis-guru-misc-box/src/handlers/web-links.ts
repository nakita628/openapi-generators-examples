import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webLinksHandler = new Hono()
  .post(
    '/web_links',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description: 'Description of the web link.',
            examples: ['Cloud Content Management'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          })
          .exactOptional(),
        parent: z
          .object({
            id: z.string().meta({ description: 'The ID of parent folder', examples: ['0'] }),
          })
          .meta({ description: 'The parent folder to create the web link within.' }),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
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
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator('header', z.object({ boxapi: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description: 'A new description of the web link.',
            examples: ['Cloud Content Management'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A new name for the web link. Defaults to the URL if not set.',
            examples: ['Box Website'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item' }),
            z
              .any()
              .meta({
                description:
                  'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
              }),
          )
          .exactOptional(),
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            examples: ['https://box.com'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/web_links/:web_link_id',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'An optional new name for the web link.',
            examples: ['Restored.docx'],
          })
          .exactOptional(),
        parent: z
          .intersection(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The ID of parent item', examples: ['123'] })
                  .exactOptional(),
              })
              .meta({ description: 'The parent for this item' }),
            z
              .any()
              .meta({
                description:
                  'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id',
    sValidator('param', z.object({ web_link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#add_shared_link',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description: 'This value can only be `true` is `type` is `file`.',
                    examples: [false],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id#get_shared_link',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#remove_shared_link',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({})
          .nullable()
          .meta({
            description:
              'By setting this value to `null`, the shared link\nis removed from the web link.',
            examples: [null],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#update_shared_link',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator('query', z.object({ fields: z.string() })),
    sValidator(
      'json',
      z.object({
        shared_link: z
          .object({
            access: z
              .enum(['open', 'company', 'collaborators'])
              .meta({
                description:
                  'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                examples: ['open'],
              })
              .exactOptional(),
            password: z
              .string()
              .meta({
                description:
                  'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                examples: ['do-not-use-this-password'],
              })
              .exactOptional(),
            permissions: z
              .object({
                can_download: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_edit: z
                  .boolean()
                  .meta({
                    description: 'This value can only be `true` is `type` is `file`.',
                    examples: [true],
                  })
                  .exactOptional(),
                can_preview: z
                  .boolean()
                  .meta({
                    description:
                      'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            unshared_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                examples: ['2012-12-12T10:53:43-08:00'],
              })
              .exactOptional(),
            vanity_name: z
              .string()
              .min(12)
              .meta({
                description:
                  'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                examples: ['my-shared-link'],
              })
              .exactOptional(),
          })
          .meta({ description: 'The settings for the shared link to update.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id/trash',
    sValidator('param', z.object({ web_link_id: z.string() })),
    sValidator(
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
  .delete(
    '/web_links/:web_link_id/trash',
    sValidator('param', z.object({ web_link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
