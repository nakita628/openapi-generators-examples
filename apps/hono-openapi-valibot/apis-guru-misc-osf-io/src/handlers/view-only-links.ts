import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    describeRoute({
      description:
        'Retrieves details about a specific view only link.\n#### Permissions\nOnly project administrators may retrieve the details of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'view_only_links_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.object({
                  attributes: v.pipe(
                    v.object({
                      anonymous: v.pipe(
                        v.optional(v.boolean(), true),
                        v.description(
                          'Whether or not the view only link has anonymized contributors',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                      date_created: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The time at which the view only link was created, as an iso8601 formatted timestamp.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      key: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The view only key'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      name: v.pipe(
                        v.optional(v.string(), 'Shared project link'),
                        v.description('The name of the view only link'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.description('The properties of the view only link entity.'),
                    v.metadata({ readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier of the view only link.'),
                    v.metadata({ readOnly: true }),
                  ),
                  relationships: v.pipe(
                    v.object({
                      creator: v.pipe(
                        v.string(),
                        v.description(
                          'A relationship to the user who created this view only link.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      nodes: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description(
                          'A relationship to the nodes which this view only link gives read-only access to.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.description(
                      'URLs to other entities or entity collections that have a relationship to the view only link entity.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description("The type identifier of the view only link ('view-only-links')."),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        anonymous: false,
                        date_created: '2017-03-20T20:11:01.603851',
                        key: '<view_only_link_key>',
                        name: 'Test View Only Link',
                      },
                      id: '<link_id>',
                      relationships: {
                        creator: {
                          links: {
                            related: { href: 'http://api.osf.io/v2/users/<user_id>/', meta: {} },
                          },
                        },
                        nodes: {
                          links: {
                            related: {
                              href: 'http://api.osf.io/v2/view_only_links/<link_id>/nodes/',
                              meta: {},
                            },
                            self: {
                              href: 'http://api.osf.io/v2/view_only_links/<link_id>/relationships/nodes/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'view-only-links',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a view only link',
      tags: ['View Only Links'],
    }),
    validator('param', v.object({ link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    describeRoute({
      description:
        "\nThe list of nodes which this view only link gives read-only access to.\n#### Permissions\nOnly project administrators may retrieve the nodes of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'view_only_links_node_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.pipe(
                        v.object({
                          category: v.pipe(
                            v.picklist([
                              'analysis',
                              'communication',
                              'data',
                              'hypothesis',
                              'instrumentation',
                              'methods and measures',
                              'procedure',
                              'project',
                              'software',
                              'other',
                            ]),
                            v.description(
                              'The category of the node, as selected by project contributors.',
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          collection: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          current_user_can_comment: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          current_user_permissions: v.optional(
                            v.pipe(
                              v.array(v.string()),
                              v.description(
                                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          date_created: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the node was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          date_modified: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          description: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The description of the node.'),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          fork: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this node represents a fork of another node.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          forked_date: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          node_license: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          preprint: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          public: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          registration: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          tags: v.optional(
                            v.pipe(
                              v.array(v.string()),
                              v.description(
                                'A list of strings that describe this node, as entered by project contributors.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          template_from: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The unique ID of the node from which this node was templated, if this node was created from a template.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description('The title of the node.'),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
                        v.description('The properties of the node entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The unique identifier of the node entity.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      links: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              html: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description("A link to the node's page on the OSF."),
                                v.metadata({ readOnly: true }),
                              ),
                              self: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A link to the canonical API endpoint of this node.'),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description('URLs to alternative representations of the node entity.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      relationships: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              affiliated_institutions: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of institutions this node is affiliated with.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              children: v.pipe(
                                v.string(),
                                v.description(
                                  "A link to the list of this node's children (components).",
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              citation: v.pipe(
                                v.string(),
                                v.description('A link to the citation details of this node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              comments: v.pipe(
                                v.string(),
                                v.description('A link to the list of comments on this node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              contributors: v.pipe(
                                v.string(),
                                v.description('A link to the list of contributors on this node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              draft_registrations: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              files: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of storage providers that have been enabled on this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              forked_from: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the node which this node was forked from, if this node is a fork.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              forks: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of nodes that are forks of this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              identifiers: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              license: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the license that has been applied to this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              linked_nodes: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of nodes that are linked to the current node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              logs: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of log actions pertaining to this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              node_links: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              parent: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              preprints: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of preprints that this node relates to.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              registrations: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of registrations that have been created from this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              root: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              template_node: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the node that the current node was templated from, if the current node was created from a template.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              view_only_links: v.pipe(
                                v.string(),
                                v.description(
                                  'A link to the list of view only links that have been created for this node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              wikis: v.pipe(
                                v.string(),
                                v.description('A link to the list of wiki pages for this node.'),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to other entities or entity collections that have a relationship to the node entity.',
                          ),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the node entity (`nodes`).'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {
                              category: 'software',
                              title: 'An Excellent Project Title',
                            },
                            type: 'nodes',
                          },
                        },
                      ],
                    }),
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          category: 'project',
                          collection: false,
                          current_user_can_comment: false,
                          current_user_permissions: ['read'],
                          date_created: '2014-07-28T13:53:04.508000',
                          date_modified: '2017-03-03T05:00:31.512000',
                          description:
                            'This is an independent replication as part of the Reproducibility Project: Psychology.',
                          fork: false,
                          node_license: null,
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [],
                          title:
                            'Replication of WA Cunningham, JJ Van Bavel, IR Johnsen (2008, PS 19(2))',
                        },
                        id: 'bifc7',
                        links: {
                          html: 'https://osf.io/bifc7/',
                          self: 'https://api.osf.io/v2/nodes/bifc7/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/comments/?filter%5Btarget%5D=bifc7',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/bifc7/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/bifc7/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'nodes',
                      },
                      {
                        attributes: {
                          category: 'project',
                          collection: false,
                          current_user_can_comment: false,
                          current_user_permissions: ['read'],
                          date_created: '2012-10-31T18:50:46.111000',
                          date_modified: '2016-10-02T19:50:23.605000',
                          description: null,
                          fork: true,
                          node_license: { copyright_holders: [''], year: '2016' },
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: ['anxiety', 'EMG', 'EEG', 'motivation', 'ERN'],
                          title: 'Replication of Hajcak &amp; Foti (2008, PS, Study 1)',
                        },
                        id: '73pnd',
                        links: {
                          html: 'https://osf.io/73pnd/',
                          self: 'https://api.osf.io/v2/nodes/73pnd/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/comments/?filter%5Btarget%5D=73pnd',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/files/',
                                meta: {},
                              },
                            },
                          },
                          forked_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/kxhz5/', meta: {} },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          license: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e96a/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/73pnd/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/73pnd/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'nodes',
                      },
                      {
                        attributes: {
                          category: 'project',
                          collection: false,
                          current_user_can_comment: false,
                          current_user_permissions: ['read'],
                          date_created: '2014-09-23T18:58:54.915000',
                          date_modified: '2016-08-31T18:16:25.056000',
                          description: null,
                          fork: false,
                          node_license: null,
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [],
                          title:
                            'Replication of Winawer, Huk, & Boroditsky (Psychological Science, 2008)',
                        },
                        id: 'mjasz',
                        links: {
                          html: 'https://osf.io/mjasz/',
                          self: 'https://api.osf.io/v2/nodes/mjasz/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/comments/?filter%5Btarget%5D=mjasz',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/mjasz/', meta: {} },
                            },
                          },
                          template_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/3mqkb/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/mjasz/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'nodes',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: null,
                      next: null,
                      per_page: 10,
                      prev: null,
                      total: 3,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all nodes',
      tags: ['View Only Links'],
    }),
    validator('param', v.object({ link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
