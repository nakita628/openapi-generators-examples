import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrashWebLinkRestoredSchema, TrashWebLinkSchema, WebLinkSchema } from '../components'

const t = initTRPC.create()

export const webLinksRouter = t.router({
  postWebLinks: t.procedure
    .input(
      type({
        'description?': type('string').describe('Description of the web link.'),
        'name?': type('string').describe('Name of the web link. Defaults to the URL if not set.'),
        parent: type({ id: type('string').describe('The ID of parent folder') }).describe(
          'The parent folder to create the web link within.',
        ),
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe('The settings for the shared link to update.'),
        url: type('string').describe(
          'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkId: t.procedure
    .input(type({ web_link_id: 'string' }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkId: t.procedure
    .input(
      type({
        web_link_id: 'string',
        'description?': type('string').describe('A new description of the web link.'),
        'name?': type('string').describe(
          'A new name for the web link. Defaults to the URL if not set.',
        ),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item') }).describe(
            'The parent for this item',
          ),
        ).and(
          type('unknown').describe(
            'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
          ),
        ),
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe('The settings for the shared link to update.'),
        'url?': type('string').describe(
          'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebLinksWebLinkId: t.procedure
    .input(
      type({
        web_link_id: 'string',
        'fields?': 'string[]',
        'name?': type('string').describe('An optional new name for the web link.'),
        'parent?': type(
          type({ 'id?': type('string').describe('The ID of parent item') }).describe(
            'The parent for this item',
          ),
        ).and(
          type('unknown').describe(
            'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
          ),
        ),
      }),
    )
    .output(TrashWebLinkRestoredSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkId: t.procedure.input(type({ web_link_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWebLinksWebLinkIdAddSharedLink: t.procedure
    .input(
      type({
        web_link_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_edit?': type('boolean').describe(
              'This value can only be `true` is `type` is `file`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe(
          'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
        ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdGetSharedLink: t.procedure
    .input(type({ web_link_id: 'string', fields: 'string' }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdRemoveSharedLink: t.procedure
    .input(
      type({
        web_link_id: 'string',
        fields: 'string',
        'shared_link?': type(type({}))
          .or('null')
          .describe(
            'By setting this value to `null`, the shared link\nis removed from the web link.',
          ),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebLinksWebLinkIdUpdateSharedLink: t.procedure
    .input(
      type({
        web_link_id: 'string',
        fields: 'string',
        'shared_link?': type({
          'access?': type("'open' | 'company' | 'collaborators'").describe(
            'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
          ),
          'password?': type('string').describe(
            'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
          ),
          'permissions?': type({
            'can_download?': type('boolean').describe(
              'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
            ),
            'can_edit?': type('boolean').describe(
              'This value can only be `true` is `type` is `file`.',
            ),
            'can_preview?': type('boolean').describe(
              'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
            ),
          }),
          'unshared_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
          ),
          'vanity_name?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
            ),
        }).describe('The settings for the shared link to update.'),
      }),
    )
    .output(WebLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebLinksWebLinkIdTrash: t.procedure
    .input(type({ web_link_id: 'string', 'fields?': 'string[]' }))
    .output(TrashWebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebLinksWebLinkIdTrash: t.procedure.input(type({ web_link_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
