import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  TrashWebLinkSchema,
  TrashWebLinkRestoredSchema,
  WebLinkSchema,
} from '../components'

export const webLinksHandler = new Hono()
  .post(
    '/web_links',
    describeRoute({
      description: 'Creates a web link object within a folder.',
      operationId: 'post_web_links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebLinkSchema) } },
          description: 'Returns the newly created web link object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create web link',
      tags: ['Web links'],
    }),
    validator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of parent folder'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The parent folder to create the web link within.'),
        ),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
          ),
          v.metadata({ examples: ['https://box.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id',
    describeRoute({
      description: 'Retrieve information about a web link.',
      operationId: 'get_web_links_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebLinkSchema) } },
          description: 'Returns the web link object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get web link',
      tags: ['Web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator('header', v.partial(v.object({ boxapi: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id',
    describeRoute({
      description: 'Updates a web link object.',
      operationId: 'put_web_links_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebLinkSchema) } },
          description: 'Returns the updated web link object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update web link',
      tags: ['Web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('A new description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('A new name for the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
              ),
            ),
          ]),
          shared_link: v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            ),
            v.metadata({ examples: ['https://box.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/web_links/:web_link_id',
    describeRoute({
      description:
        'Restores a web link that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the  web link to in case\nthe original folder has been deleted.',
      operationId: 'post_web_links_id',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TrashWebLinkRestoredSchema) } },
          description: 'Returns a web link object when it has been restored.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the user does not have access to the folder\nthe web link is being restored to, or the user does not have permission\nto restore web link from the trash.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the web link is not in the trash.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there is an web link with the same name\nin the folder the web link is being restored to.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Restore web link',
      tags: ['Trashed web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('An optional new name for the web link.'),
            v.metadata({ examples: ['Restored.docx'] }),
          ),
          parent: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id',
    describeRoute({
      description: 'Deletes a web link.',
      operationId: 'delete_web_links_id',
      responses: {
        '204': {
          description:
            'An empty response will be returned when the web link\nwas successfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove web link',
      tags: ['Web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#add_shared_link',
    describeRoute({
      description: 'Adds a shared link to a web link.',
      operationId: 'put_web_links_id#add_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: false, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'web_link',
                  },
                },
              },
              schema: resolver(WebLinkSchema),
            },
          },
          description:
            'Returns the base representation of a web link with a new shared\nlink attached.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned when there is an incorrect permission combination',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add shared link to web link',
      tags: ['Shared links (Web Links)'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator('query', v.object({ fields: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description('This value can only be `true` is `type` is `file`.'),
                      v.metadata({ examples: [false] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id#get_shared_link',
    describeRoute({
      description: 'Gets the information for a shared link on a web link.',
      operationId: 'get_web_links_id#get_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: false, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'web_link',
                  },
                },
              },
              schema: resolver(WebLinkSchema),
            },
          },
          description:
            'Returns the base representation of a web link with the\nadditional shared link information.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get shared link for web link',
      tags: ['Shared links (Web Links)'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator('query', v.object({ fields: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#remove_shared_link',
    describeRoute({
      description: 'Removes a shared link from a web link.',
      operationId: 'put_web_links_id#remove_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: { value: { etag: '1', id: '12345', shared_link: null, type: 'web_link' } },
              },
              schema: resolver(WebLinkSchema),
            },
          },
          description:
            'Returns a basic representation of a web link, with the\nshared link removed.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove shared link from web link',
      tags: ['Shared links (Web Links)'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator('query', v.object({ fields: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the web link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#update_shared_link',
    describeRoute({
      description: 'Updates a shared link on a web link.',
      operationId: 'put_web_links_id#update_shared_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                default: {
                  value: {
                    etag: '1',
                    id: '12345',
                    shared_link: {
                      access: 'open',
                      download_count: 0,
                      download_url: 'https://app.box.com/shared/static/kwio6b4ovt1264rnfbyqo1.pdf',
                      effective_access: 'open',
                      effective_permission: 'can_download',
                      is_password_enabled: false,
                      permissions: { can_download: true, can_edit: false, can_preview: true },
                      preview_count: 0,
                      unshared_at: '2020-09-21T10:34:41-07:00',
                      url: 'https://app.box.com/s/kwio6b4ovt1264rnfbyqo1',
                      vanity_name: null,
                      vanity_url: null,
                    },
                    type: 'web_link',
                  },
                },
              },
              schema: resolver(WebLinkSchema),
            },
          },
          description:
            'Returns a basic representation of the web link, with the updated shared\nlink attached.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned when there is an incorrect permission combination',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the user does not have all the permissions to complete the\nupdate.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the file is not found, or the user does not\nhave access to the file.',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the `file_id` is not in a recognized format.',
        },
        '412': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error when the `If-Match` header does not match\nthe current `etag` value of the file. This indicates that the file\nhas changed since it was last requested.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update shared link on web link',
      tags: ['Shared links (Web Links)'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator('query', v.object({ fields: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          shared_link: v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\n\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description('This value can only be `true` is `type` is `file`.'),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id/trash',
    describeRoute({
      description: 'Retrieves a web link that has been moved to the trash.',
      operationId: 'get_web_links_id_trash',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrashWebLinkSchema) } },
          description:
            'Returns the web link that was trashed,\nincluding information about when the it\nwas moved to the trash.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the web link is not in the trash.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get trashed web link',
      tags: ['Trashed web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id/trash',
    describeRoute({
      description:
        'Permanently deletes a web link that is in the trash.\nThis action cannot be undone.',
      operationId: 'delete_web_links_id_trash',
      responses: {
        '204': {
          description: 'Returns an empty response when the web link was\npermanently deleted.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returns an error if the web link is not in the trash.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Permanently remove web link',
      tags: ['Trashed web links'],
    }),
    validator('param', v.object({ web_link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
