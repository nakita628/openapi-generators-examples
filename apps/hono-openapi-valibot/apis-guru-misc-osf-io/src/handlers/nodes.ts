import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const nodesHandler = new Hono()
  .get(
    '/nodes/',
    describeRoute({
      description:
        "\nA paginated list of nodes, representing projects and components, on the OSF.\n\nThe returned nodes are those which are public or which the user has access to view.\n\nThe returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nRegistrations cannot be accessed through this endpoint (use the [registrations](#tag/Registrations) endpoints instead).\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
      operationId: 'nodes_list',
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
                          current_user_can_comment: true,
                          current_user_permissions: ['read'],
                          date_created: '2012-04-01T15:49:07.702000',
                          date_modified: '2016-12-08T21:45:17.058000',
                          description: '',
                          fork: false,
                          node_license: null,
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [
                            'replication',
                            'reproducibility',
                            'open science',
                            'reproduction',
                            'psychological science',
                            'psychology',
                            'metascience',
                            'crowdsource',
                          ],
                          title: 'Reproducibility Project: Psychology',
                        },
                        id: 'ezcuj',
                        links: {
                          html: 'https://osf.io/ezcuj/',
                          self: 'https://api.osf.io/v2/nodes/ezcuj/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=ezcuj',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/wikis/',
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
                      last: 'https://api.osf.io/v2/nodes/?page=1954',
                      meta: { per_page: 10, total: 19536 },
                      next: 'https://api.osf.io/v2/nodes/?page=2',
                      prev: null,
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
      tags: ['Nodes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/',
    describeRoute({
      description:
        'Creates a new node.\n\nOn the OSF, nodes are considered **projects** or **components**. The difference between a project and a component is that a project is a top-level node, and a component is a child of a project.\n\nAdditionally, nodes have a `category` field that includes **project** as an option. The categorization determines what icon is displayed with the node on the OSF, and helps with search organization. Projects (top-level nodes) may have a category other than project, and components (children) may have a category of **project**.\n#### Required\nRequired fields for creating a node include:\n\n&nbsp;&nbsp;&nbsp;&nbsp`title`\n\n&nbsp;&nbsp;&nbsp;&nbsp`category`\n\nNote: Nodes default to **private** unless the `public` field is explicitly set to **true** in the request payload.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_create',
      responses: { '201': { description: 'Success' } },
      summary: 'Create a node',
      tags: ['Nodes'],
    }),
    validator(
      'json',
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
                v.description('The category of the node, as selected by project contributors.'),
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
                  v.description('Whether or not this node represents a fork of another node.'),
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
                    v.description("A link to the list of this node's children (components)."),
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
                    v.description('A link to the list of nodes that are forks of this node.'),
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
                    v.description('A link to the license that has been applied to this node.'),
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
                    v.description('A link to the list of log actions pertaining to this node.'),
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
                    v.description('A link to the list of preprints that this node relates to.'),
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
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/',
    describeRoute({
      description:
        'Retrieves the details of a given node (project or component).\n#### Permissions\nOnly project contributors may retrieve the details of a private node. Attempting to retreive a private node for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public node, as public nodes give read-only access to everyone.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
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
                          attributes: { category: 'software', title: 'An Excellent Project Title' },
                          type: 'nodes',
                        },
                      },
                    ],
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        category: 'project',
                        collection: false,
                        current_user_can_comment: true,
                        current_user_permissions: ['read'],
                        date_created: '2013-10-08T23:31:56.153000',
                        date_modified: '2017-01-18T20:46:11.076000',
                        description:
                          'We are conducting a study to investigate the replicability of cancer biology studies. Selected results from a substantial number of high-profile papers in the field of cancer biology published between 2010-2012 are being replicated by the Science Exchange network.',
                        fork: false,
                        node_license: null,
                        preprint: false,
                        public: true,
                        registration: false,
                        tags: ['cancer biology', 'reproducibility', 'replication', 'open science'],
                        title: 'Reproducibility Project: Cancer Biology',
                      },
                      id: 'e81xl',
                      links: {
                        html: 'https://osf.io/e81xl/',
                        self: 'https://api.osf.io/v2/nodes/e81xl/',
                      },
                      relationships: {
                        affiliated_institutions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/institutions/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/relationships/institutions/',
                              meta: {},
                            },
                          },
                        },
                        children: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/children/',
                              meta: {},
                            },
                          },
                        },
                        citation: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/citation/',
                              meta: {},
                            },
                          },
                        },
                        comments: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/comments/?filter%5Btarget%5D=e81xl',
                              meta: {},
                            },
                          },
                        },
                        contributors: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/contributors/',
                              meta: {},
                            },
                          },
                        },
                        draft_registrations: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/draft_registrations/',
                              meta: {},
                            },
                          },
                        },
                        files: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/e81xl/files/', meta: {} },
                          },
                        },
                        forks: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/e81xl/forks/', meta: {} },
                          },
                        },
                        identifiers: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/identifiers/',
                              meta: {},
                            },
                          },
                        },
                        linked_nodes: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/linked_nodes/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/relationships/linked_nodes/',
                              meta: {},
                            },
                          },
                        },
                        logs: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/e81xl/logs/', meta: {} },
                          },
                        },
                        node_links: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/node_links/',
                              meta: {},
                            },
                          },
                        },
                        preprints: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/preprints/',
                              meta: {},
                            },
                          },
                        },
                        registrations: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/registrations/',
                              meta: {},
                            },
                          },
                        },
                        root: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/e81xl/', meta: {} },
                          },
                        },
                        view_only_links: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/e81xl/view_only_links/',
                              meta: {},
                            },
                          },
                        },
                        wikis: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/e81xl/wikis/', meta: {} },
                          },
                        },
                      },
                      type: 'nodes',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/',
    describeRoute({
      description:
        '\nPermanently deletes a node. This action cannot be undone.\n#### Permissions\nOnly project administrators may delete a node. Attempting to delete a node for which you are not an administrator will result in a **403 Forbidden** response.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_delete',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete a node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/',
    describeRoute({
      description:
        'Updates a node by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNodes can be updated with either a **PUT** or **PATCH** request. The `title` and `category` fields are mandatory in a **PUT** request, and optional in a **PATCH**.\n#### Permissions\nOnly write contributors may update a node. Attempting to update a node for which you do not have write access will result in a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_partial_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {
                  description: 'An updated abstract.',
                  public: true,
                  tags: ['cancer biology', 'reproducibility'],
                },
                id: '{node_id}',
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/',
    describeRoute({
      description:
        "\nA paginated list of addons connected to the given node or project.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon objects. Each resource in the array is a separate addon object and contains the full representation of the addon, meaning additional requests to a addon's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
      operationId: 'nodes_addons_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            categories: v.pipe(
                              v.array(
                                v.picklist([
                                  'documentation',
                                  'storage',
                                  'bibliography',
                                  'other',
                                  'security',
                                  'citations',
                                ]),
                              ),
                              v.description('List of categories this addon belongs to.'),
                              v.metadata({ readOnly: true }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('The description of the service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the third-party service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                            url: v.pipe(
                              v.string(),
                              v.description('The URL to the third-party service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the addon entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the addon entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the addon entity (`addons`).'),
                        v.metadata({ readOnly: true }),
                      ),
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
                          configured: false,
                          external_account_id: null,
                          folder_id: null,
                          folder_path: null,
                          node_has_auth: false,
                        },
                        id: '<provider_id>',
                        links: { self: 'http://api.osf.io/v2/nodes/gaz5n/addons/<provider_id>/' },
                        type: 'node_addons',
                      },
                      {
                        attributes: {
                          configured: false,
                          external_account_id: null,
                          folder_id: null,
                          folder_path: null,
                          node_has_auth: false,
                        },
                        id: '<another_provider_id>',
                        links: {
                          self: 'http://api.osf.io/v2/nodes/gaz5n/addons/<another_provider_id>/',
                        },
                        type: 'node_addons',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all addons',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/',
    describeRoute({
      description:
        'Retrieve details of an individual addon connected to this node.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n#### Returns\nReturns a JSON object with a `data` key containing the details of the requested addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_addon_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.object({
                  attributes: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          configured: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not this node has been configured with an addon folder.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not this node has a NodeSettings object associated with it.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          external_account_id: v.pipe(
                            v.string(),
                            v.description('The ID of the associated node addon account, if any.'),
                            v.metadata({ readOnly: true }),
                          ),
                          folder_id: v.pipe(
                            v.string(),
                            v.description('The ID of the linked folder from the addon provider.'),
                            v.metadata({ readOnly: true }),
                          ),
                          folder_path: v.pipe(
                            v.string(),
                            v.description(
                              'The folder path of the linked folder from the addon provider. Google Drive specific',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          label: v.pipe(
                            v.string(),
                            v.description('A label specific to the addon provider.'),
                            v.metadata({ readOnly: true }),
                          ),
                          node_has_auth: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not this node is fully authorized to use this node addon.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          url: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('An external link specific to the addon provider.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the node addon entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier of the draft registration entity.'),
                    v.metadata({ readOnly: true }),
                  ),
                  links: v.optional(
                    v.pipe(
                      v.object({
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description(
                            'A link to the the canonical API endpoint for this node addon.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                      v.description(
                        'URLs to alternative representations of the node addon entity.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type identifier of the node addon entity (`node_addons`).'),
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
                        configured: false,
                        external_account_id: null,
                        folder_id: null,
                        folder_path: null,
                        node_has_auth: false,
                      },
                      id: 'box',
                      links: { self: 'http://api.osf.io/v2/nodes/gaz5n/addons/box/' },
                      type: 'node_addons',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an addon',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/addons/:provider/',
    describeRoute({
      description:
        'Updates a node addon by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nNode addon can be updated with either a **PUT** or **PATCH** request. The `external_account_id`, `enabled`, and `folder_id` fields are mandatory in a **PUT**, and optional in **PATCH**. Non-string values will be accepted and stringified, however we make no promises about the stringification output.\n\nTo delete or deauthorize a node addon, issue a **PUT** with all fields set to `null` or `False`, or a **PATCH** with enabled set `False`.\n#### Permissions\nNodeSettings that are attached to public nodes will give read-only access to everyone. Private nodes require explicit read permission. Write and admin access are the same for public and private nodes. Administrators on a parent node have implicit read permissions for all child nodes.\nAny users with write or admin access to the node are able to deauthorize an enabled addon, but only the addon authorizer is able to change the configuration (i.e. selected folder) of an already-configured NodeSettings entity.\n\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node addon, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_node_addon_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update an addon',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {
                  external_account_id: '{account_id}',
                  folder_id: '{folder_id}',
                  folder_path: '{folder_path}',
                  label: '{label}',
                  url: '{url}',
                },
                id: '{provider}',
                type: 'node_addons',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/folders/',
    describeRoute({
      description:
        "\nA paginated list of folders retrieved from the associated third-party (provider) service.\n#### Permissions\nFolders are visible only to the user that authorized the addon.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of addon folder objects. Each resource in the array is a separate addon folder object and contains the full representation of the addon folder, meaning additional requests to a addon folder's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
      operationId: 'nodes_addons_folders_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            categories: v.pipe(
                              v.array(
                                v.picklist([
                                  'documentation',
                                  'storage',
                                  'bibliography',
                                  'other',
                                  'security',
                                  'citations',
                                ]),
                              ),
                              v.description('List of categories this addon belongs to.'),
                              v.metadata({ readOnly: true }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('The description of the service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the third-party service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                            url: v.pipe(
                              v.string(),
                              v.description('The URL to the third-party service provider.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the addon entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the addon entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the addon entity (`addons`).'),
                        v.metadata({ readOnly: true }),
                      ),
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
                          folder_id: '/',
                          kind: 'folder',
                          name: '/ ()',
                          path: '/',
                          provider: '<provider_id>',
                        },
                        id: '/',
                        links: {
                          children:
                            'https://api.osf.io/v2/nodes/<node_id>/addons/<provider_id>/folders/?path=/&id=/',
                          root: 'https://api.osf.io/v2/nodes/<node_id>/addons/<provider_id>/folders/',
                        },
                        type: 'node_addon_folders',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 1000, total: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all addon folders',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/children/',
    describeRoute({
      description:
        "\nA paginated list of the next level child nodes for the given node. The returned nodes are sorted by their `date_modified`, with the most recently updated child nodes appearing first.\n\nThe list will include child nodes that are public, as well as child nodes that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child nodes. If the given node has zero child nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the child node, meaning additional requests to the child node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/children/?filter[title]=reproducibility.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.",
      operationId: 'nodes_children_list',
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
                          category: 'communication',
                          collection: false,
                          current_user_can_comment: false,
                          current_user_permissions: ['read'],
                          date_created: '2015-07-20T17:42:16.496000',
                          date_modified: '2016-11-02T21:25:12.572000',
                          description:
                            'Reproducibility is a defining feature of science, but the extent to which it characterizes current research is unknown. We conducted replications of 100 experimental and correlational studies published in three psychology journals using high-powered designs and original materials when available. Replication effects were half the magnitude of original effects, representing a substantial decline. Ninety-seven percent of original studies had statistically significant results. Thirty-six percent of replications had statistically significant results; 47% of original effect sizes were in the 95% confidence interval of the replication effect size; 39% of effects were subjectively rated to have replicated the original result; and if no bias in original results is assumed, combining original and replication results left 68% with statistically significant effects. Correlational tests suggest that replication success was better predicted by the strength of original evidence than by characteristics of the original and replication teams.',
                          fork: false,
                          node_license: null,
                          preprint: true,
                          public: true,
                          registration: false,
                          tags: ['replication', 'reproducibility', 'effect size'],
                          title: 'Estimating the Reproducibility of Psychological Science',
                        },
                        id: 'ezum7',
                        links: {
                          html: 'https://osf.io/ezum7/',
                          self: 'https://api.osf.io/v2/nodes/ezum7/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/comments/?filter%5Btarget%5D=ezum7',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/node_links/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezum7/wikis/',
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
                      last: 'https://api.osf.io/v2/nodes/ezcuj/children/?page=5',
                      meta: { per_page: 10, total: 49 },
                      next: 'https://api.osf.io/v2/nodes/ezcuj/children/?page=2',
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all child nodes',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/children/',
    describeRoute({
      description:
        'Creates a new child node.\n\nNote: Creating a child node via this endpoint will function the same as creating a node via the node list endpoint, but the child node will have the given node set as its parent.\n#### Permissions\nOnly write contributors may create children nodes.\n#### Required\nRequired fields for creating a node include:\n\n&nbsp;&nbsp;&nbsp;&nbsp`title`\n\n&nbsp;&nbsp;&nbsp;&nbsp`category`\n\nNote: nodes default to **private** unless the `public` field is explicitly set to **true** in the request payload.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_children_create',
      responses: { '201': { description: 'Created' } },
      summary: 'Create a child node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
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
                v.description('The category of the node, as selected by project contributors.'),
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
                  v.description('Whether or not this node represents a fork of another node.'),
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
                    v.description("A link to the list of this node's children (components)."),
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
                    v.description('A link to the list of nodes that are forks of this node.'),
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
                    v.description('A link to the license that has been applied to this node.'),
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
                    v.description('A link to the list of log actions pertaining to this node.'),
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
                    v.description('A link to the list of preprints that this node relates to.'),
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
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/',
    describeRoute({
      description:
        'The citation details for a node, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the node citation.',
      operationId: 'nodes_citation_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          author: v.pipe(
                            v.string(),
                            v.description(
                              'The list of bibliographic authors, represented as dictionaries of their given and family names, for the entitiy being cited.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          doi: v.pipe(
                            v.string(),
                            v.description('The DOI for the entity being cited, if one exists.'),
                            v.metadata({ readOnly: true }),
                          ),
                          publisher: v.pipe(
                            v.string(),
                            v.description(
                              "The publisher of the entity being cited. For nodes and registrations, the publisher is the 'Open Science Framework'. For preprints, the publisher is the same as the preprint provider.",
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description('The title of the entity being cited.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the citation entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the entity being cited.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.partial(
                        v.object({
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the entity that is being cited.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('URLs to alternative representations of the citation entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type identifier of the citation entity (either `node-citation`, `preprint-citation`, or `registration-citation`).',
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        author: [
                          { family: 'Errington', given: 'Timothy M' },
                          { family: 'Vasilevsky', given: 'Nicole' },
                          { family: 'Haendel', given: 'Melissa A' },
                        ],
                        publisher: 'Open Science Framework',
                        title: 'Identification Analysis of RP:CB',
                        type: 'webpage',
                      },
                      id: 'bg4di',
                      links: { self: 'osf.io/bg4di' },
                      type: 'node-citation',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve citation details',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/:style_id/',
    describeRoute({
      description:
        'The citation for a node in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the node citation, in the requested style.',
      operationId: 'nodes_citation_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          citation: v.pipe(
                            v.string(),
                            v.description('The complete entity citation in the requested style.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the citation style entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the citation style, e.g. APA.'),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type identifier of the citation style entity (`styled-citations`).',
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        citation:
                          'Aarts, A. A., Anderson, C. J., Anderson, J., van Assen, M. A. L. M., Attridge, P. R., Attwood, A. S., … Grange, J. (2016, December 8). Reproducibility Project: Psychology. Retrieved from osf.io/ezcuj',
                      },
                      id: 'apa',
                      links: {},
                      type: 'styled-citations',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a styled citation',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ style_id: v.string(), node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/comments/',
    describeRoute({
      description:
        '\nA paginated list of comments related to a given node.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments on public nodes are given read-only access to everyone.\n\nIf the node comment-level is `private`, only contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/comments/?filter[target_id]=jg7sezmdnt93\n\nNodes may be filtered by their `deleted`, `target_id`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public and preprint are boolean fields, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.',
      operationId: 'nodes_comments_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              can_edit: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not the current user has permission to edit this comment',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              content: v.pipe(
                                v.string(),
                                v.description('The content of the comment.'),
                                v.metadata({ readOnly: false }),
                              ),
                              date_created: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time at which the comment was created, as an iso8601 formatted timestamp.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              date_modified: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              deleted: v.pipe(
                                v.boolean(),
                                v.description('Whether or not the comment is deleted.'),
                                v.metadata({ readOnly: true }),
                              ),
                              has_children: v.pipe(
                                v.boolean(),
                                v.description('Whether or not the comment has replies.'),
                                v.metadata({ readOnly: true }),
                              ),
                              has_report: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not the comment the current user reported this as spam.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              is_abuse: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not the comment is flagged or confirmed spam.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              is_ham: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not an admin checked the legitimacy of this comment.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              modified: v.pipe(
                                v.boolean(),
                                v.description('Whether or not the comment has been edited.'),
                                v.metadata({ readOnly: true }),
                              ),
                              page: v.pipe(
                                v.string(),
                                v.description(
                                  'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description('The properties of the comment entity.'),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the comment entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              self: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A link to the detail page for the comment.'),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to alternative representations of the comment entity.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      relationships: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              node: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A relationship to the node the comment is on.'),
                                v.metadata({ readOnly: true }),
                              ),
                              replies: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A relationship to the replies to the comment.'),
                                v.metadata({ readOnly: true }),
                              ),
                              reports: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'A relationship to the reports connected to the comment.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              target: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A relationship to the target of the comment.'),
                                v.metadata({ readOnly: true }),
                              ),
                              user: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'A relationship to the user who created the comment.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to other entities or entity collections that have a relationship to the comment entity.',
                          ),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      type: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The type identifier of the comment entity (`comments`).'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: { content: 'comment content' },
                            relationships: {
                              target: { data: { id: '{target_id}', type: '{target_type}' } },
                            },
                            type: 'comments',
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
                          can_edit: false,
                          content:
                            'We have published a Bayesian reanalysis of this project at PLOS ONE: http://journals.plos.org/plosone/article?id=10.1371/journal.pone.0149794\n\nI explain some of the context on my blog: http://alexanderetz.com/2016/02/26/the-bayesian-rpp-take-2/\n\nPlease note that the analysis we use in this paper is very different from the analysis used in the blog I posted in the previous comment, so the results are different as well.',
                          date_created: '2016-02-27T13:50:24.240000',
                          date_modified: '2016-04-01T04:45:44.123000',
                          deleted: false,
                          has_children: false,
                          has_report: false,
                          is_abuse: false,
                          is_ham: false,
                          modified: false,
                          page: 'node',
                        },
                        id: 'jg7sezmdnt93',
                        links: { self: 'https://api.osf.io/v2/comments/jg7sezmdnt93/' },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          replies: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=jg7sezmdnt93',
                                meta: {},
                              },
                            },
                          },
                          reports: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/comments/jg7sezmdnt93/reports/',
                                meta: {},
                              },
                            },
                          },
                          target: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/',
                                meta: { type: 'nodes' },
                              },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/6yc8z/', meta: {} },
                            },
                          },
                        },
                        type: 'comments',
                      },
                      {
                        attributes: {
                          can_edit: false,
                          content:
                            'In this blog http://wp.me/p4sgtg-o6 I conduct a Bayesian Re-analysis of the Reproducibility Project that gives a graded measure of replication success. In an attempt to avoid dichotomous success/fail replication outcomes, I calculate a continous outcome (Bayes factor) that answers the question, does the replication result fit more with the original reported effect or a null effect? Many replications are strong successes, many are strong failures, and there are many that lie somewhere in between.',
                          date_created: '2015-08-30T14:50:21.093000',
                          date_modified: '2016-04-01T04:45:37.437000',
                          deleted: false,
                          has_children: false,
                          has_report: false,
                          is_abuse: false,
                          is_ham: false,
                          modified: null,
                          page: 'node',
                        },
                        id: '23pk9',
                        links: { self: 'https://api.osf.io/v2/comments/23pk9/' },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          replies: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=23pk9',
                                meta: {},
                              },
                            },
                          },
                          reports: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/comments/23pk9/reports/',
                                meta: {},
                              },
                            },
                          },
                          target: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/',
                                meta: { type: 'nodes' },
                              },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/6yc8z/', meta: {} },
                            },
                          },
                        },
                        type: 'comments',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all comments',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/comments/',
    describeRoute({
      description:
        'Create a comment on a given node overview page or a reply to a comment on that node.\n\nTo create a comment on the node overview page, the target `type` would be "nodes" and the target `id` would be the node `id`.\n\nTo reply to a comment on this node, the target `type` would be "comments" and the target `id` would be the `id` of the comment to reply to.\n#### Required\nA relationship object with a `data` key, containing the target (`comments` or `nodes`) type and a target `id` is required.\nIn addition, the `content` attribute describing the relationship between the node and the comment is required.\n#### Returns\nReturns a JSON object with a data key containing the representation of the new comment, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_comment_create',
      responses: { '201': { description: 'Success' } },
      summary: 'Create a comment',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  can_edit: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the current user has permission to edit this comment',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  content: v.pipe(
                    v.string(),
                    v.description('The content of the comment.'),
                    v.metadata({ readOnly: false }),
                  ),
                  date_created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the comment was created, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  deleted: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the comment is deleted.'),
                    v.metadata({ readOnly: true }),
                  ),
                  has_children: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the comment has replies.'),
                    v.metadata({ readOnly: true }),
                  ),
                  has_report: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the comment the current user reported this as spam.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  is_abuse: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the comment is flagged or confirmed spam.'),
                    v.metadata({ readOnly: true }),
                  ),
                  is_ham: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not an admin checked the legitimacy of this comment.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  modified: v.pipe(
                    v.boolean(),
                    v.description('Whether or not the comment has been edited.'),
                    v.metadata({ readOnly: true }),
                  ),
                  page: v.pipe(
                    v.string(),
                    v.description(
                      'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('The properties of the comment entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The identifier of the comment entity.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the detail page for the comment.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the comment entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          relationships: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  node: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A relationship to the node the comment is on.'),
                    v.metadata({ readOnly: true }),
                  ),
                  replies: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A relationship to the replies to the comment.'),
                    v.metadata({ readOnly: true }),
                  ),
                  reports: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A relationship to the reports connected to the comment.'),
                    v.metadata({ readOnly: true }),
                  ),
                  target: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A relationship to the target of the comment.'),
                    v.metadata({ readOnly: true }),
                  ),
                  user: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A relationship to the user who created the comment.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                'URLs to other entities or entity collections that have a relationship to the comment entity.',
              ),
              v.metadata({ readOnly: false }),
            ),
          ),
          type: v.optional(
            v.pipe(
              v.string(),
              v.description('The type identifier of the comment entity (`comments`).'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                attributes: { content: 'comment content' },
                relationships: { target: { data: { id: '{target_id}', type: '{target_type}' } } },
                type: 'comments',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/',
    describeRoute({
      description:
        'A paginated list of the node\'s contributors, sorted by their index.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'nodes_contributors_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              bibliographic: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              index: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The position of this contributor in the list of project contributors and in project citations.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              permission: v.pipe(
                                v.picklist(['read', 'write', 'admin']),
                                v.description(
                                  "The permission level of the contributor. The default value is 'write'.",
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              unregistered_contributor: v.pipe(
                                v.string(),
                                v.description(
                                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description('The properties of the contributor entity.'),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      links: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              self: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'A link to the the canonical API endpoint for the contributor.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to alternative representations of the contributor entity.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      relationships: v.pipe(
                        v.object({
                          node: v.pipe(
                            v.string(),
                            v.description(
                              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          user: v.pipe(
                            v.string(),
                            v.description(
                              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the contributor entity (`contributors`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {},
                            relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                            type: 'contributors',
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
                          bibliographic: true,
                          index: 0,
                          permission: 'admin',
                          unregistered_contributor: null,
                        },
                        embeds: {
                          users: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2014-03-18T19:11:57.252000',
                                family_name: 'Geiger',
                                full_name: 'Brian J. Geiger',
                                given_name: 'Brian',
                                locale: 'en_us',
                                middle_names: 'J.',
                                suffix: '',
                                timezone: 'America/New_York',
                              },
                              id: 'typ46',
                              links: {
                                html: 'https://osf.io/typ46/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/3dd8757ba100b8406413706886243811?d=identicon',
                                self: 'https://api.osf.io/v2/users/typ46/',
                              },
                              relationships: {
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/typ46/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/typ46/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/typ46/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'y9jdt-typ46',
                        links: { self: 'https://api.osf.io/v2/nodes/y9jdt/contributors/typ46/' },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/y9jdt/', meta: {} },
                            },
                          },
                          users: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/typ46/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 9, total_bibliographic: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all contributors',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/contributors/',
    describeRoute({
      description:
        'Adds a contributor to a node, effectively creating a relationship between the node and a user.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a node.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\n\nAll attributes describing the relationship between the node and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_contributors_create',
      responses: { '201': { description: 'Success' } },
      summary: 'Create a contributor',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  bibliographic: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the contributor will be included in citations for the node. The default value is true.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  index: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The position of this contributor in the list of project contributors and in project citations.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  permission: v.pipe(
                    v.picklist(['read', 'write', 'admin']),
                    v.description(
                      "The permission level of the contributor. The default value is 'write'.",
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  unregistered_contributor: v.pipe(
                    v.string(),
                    v.description(
                      'The assigned name of the contributor if the contributor has not yet claimed their account.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('The properties of the contributor entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the the canonical API endpoint for the contributor.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the contributor entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          relationships: v.pipe(
            v.object({
              node: v.pipe(
                v.string(),
                v.description(
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                ),
                v.metadata({ readOnly: true }),
              ),
              user: v.pipe(
                v.string(),
                v.description(
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                ),
                v.metadata({ readOnly: false }),
              ),
            }),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            ),
            v.metadata({ readOnly: false }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the contributor entity (`contributors`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/:user_id/',
    describeRoute({
      description:
        'Retrieves the details of a given contributor.\n\nContributors are users who can make changes to the node or, in the case of private nodes, have read access to the node.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_contributors_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              bibliographic: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              index: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The position of this contributor in the list of project contributors and in project citations.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              permission: v.pipe(
                                v.picklist(['read', 'write', 'admin']),
                                v.description(
                                  "The permission level of the contributor. The default value is 'write'.",
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              unregistered_contributor: v.pipe(
                                v.string(),
                                v.description(
                                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description('The properties of the contributor entity.'),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      links: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              self: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'A link to the the canonical API endpoint for the contributor.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to alternative representations of the contributor entity.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      relationships: v.pipe(
                        v.object({
                          node: v.pipe(
                            v.string(),
                            v.description(
                              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          user: v.pipe(
                            v.string(),
                            v.description(
                              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the contributor entity (`contributors`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {},
                            relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                            type: 'contributors',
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
                    data: {
                      attributes: {
                        bibliographic: true,
                        index: 0,
                        permission: 'admin',
                        unregistered_contributor: null,
                      },
                      embeds: {
                        users: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2014-03-18T19:11:57.252000',
                              family_name: 'Geiger',
                              full_name: 'Brian J. Geiger',
                              given_name: 'Brian',
                              locale: 'en_us',
                              middle_names: 'J.',
                              suffix: '',
                              timezone: 'America/New_York',
                            },
                            id: 'typ46',
                            links: {
                              html: 'https://osf.io/typ46/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/3dd8757ba100b8406413706886243811?d=identicon',
                              self: 'https://api.osf.io/v2/users/typ46/',
                            },
                            relationships: {
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/typ46/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/typ46/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/typ46/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: 'y9jdt-typ46',
                      links: { self: 'https://api.osf.io/v2/nodes/y9jdt/contributors/typ46/' },
                      relationships: {
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/y9jdt/', meta: {} },
                          },
                        },
                        users: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/typ46/', meta: {} },
                          },
                        },
                      },
                      type: 'contributors',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a contributor',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/contributors/:user_id/',
    describeRoute({
      description:
        'Removes a contributor from a node. This request only removes the relationship between the node and the user, it does not delete the user itself.\n\nA node must always have at least one admin, and attempting to remove the only admin from a node will result in a **400 Bad Request** response.\n#### Permissions\nA user can remove themselves as a node contributor. Otherwise, only project administrators can remove contributors.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_contributors_delete',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete a contributor',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/contributors/:user_id/',
    describeRoute({
      description:
        'Updates a contributor by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nContributors can be updated with either a **PUT** or **PATCH** request. Since this endpoint has no mandatory attributes, PUT and PATCH are functionally the same.\n#### Permissions\nOnly project administrators can update the contributors on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nIf the given user is not already in the contributor list, a 404 Not Found error will be returned. A node must always have at least one admin, and any attempt to downgrade the permissions of a sole admin will result in a 400 Bad Request error.',
      operationId: 'nodes_contributors_partial_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a contributor',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), user_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  bibliographic: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the contributor will be included in citations for the node. The default value is true.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  index: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The position of this contributor in the list of project contributors and in project citations.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  permission: v.pipe(
                    v.picklist(['read', 'write', 'admin']),
                    v.description(
                      "The permission level of the contributor. The default value is 'write'.",
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  unregistered_contributor: v.pipe(
                    v.string(),
                    v.description(
                      'The assigned name of the contributor if the contributor has not yet claimed their account.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('The properties of the contributor entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the the canonical API endpoint for the contributor.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the contributor entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          relationships: v.pipe(
            v.object({
              node: v.pipe(
                v.string(),
                v.description(
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                ),
                v.metadata({ readOnly: true }),
              ),
              user: v.pipe(
                v.string(),
                v.description(
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                ),
                v.metadata({ readOnly: false }),
              ),
            }),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            ),
            v.metadata({ readOnly: false }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the contributor entity (`contributors`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/draft_registrations/',
    describeRoute({
      description:
        "A paginated list of all of the draft registrations of a given node.\n\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 draft registrations. Each resource in the array is a separate draft registration object and contains the full representation of the draft registration, meaning additional requests to a draft registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
      operationId: 'nodes_draft_registrations_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            category: v.pipe(
                              v.string(),
                              v.description('The category of the Draft Registration.'),
                              v.metadata({ readOnly: false }),
                            ),
                            current_user_permissions: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'The current users permission level for the Draft Registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            datetime_initiated: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            datetime_updated: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('The description of the Draft Registration.'),
                              v.metadata({ readOnly: false }),
                            ),
                            has_project: v.pipe(
                              v.boolean(),
                              v.description(
                                'This indicates whether a Draft Registration was branched from a project.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            node_license: v.partial(
                              v.object({
                                copyright_holders: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.description('A copyright holders for the license.'),
                                      v.metadata({ readOnly: true }),
                                    ),
                                  ),
                                  v.description(
                                    'A list of names of copyright holders for the license.',
                                  ),
                                  v.metadata({ readOnly: false }),
                                ),
                                year: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The year the copyright was made.'),
                                  v.metadata({ readOnly: false }),
                                ),
                              }),
                            ),
                            registration_metadata: v.pipe(
                              v.object({}),
                              v.description(
                                'This is a legacy format for `registration_responses`.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                            registration_responses: v.pipe(
                              v.object({}),
                              v.description(
                                'A dictionary of question IDs and responses from the registration schema.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description('The searchable tags of the Draft Registration.'),
                              v.metadata({ readOnly: false }),
                            ),
                            title: v.pipe(
                              v.string(),
                              v.description('The title of the Draft Registration.'),
                              v.metadata({ readOnly: false }),
                            ),
                          }),
                        ),
                        v.description('The properties of the Draft Registration entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the draft registration entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.object({
                          html: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description("A link to the draft registration's page on the OSF."),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                        v.description(
                          'URLs to alternative representations of the draft registration entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            branched_from: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the node that this draft registration was created from.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            initiator: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the user who initiated the draft registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registration_schema: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the detailed registration schema that this draft conforms to.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the draft registration entity (`draft_registrations`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            relationships: {
                              registration_schema: {
                                data: {
                                  id: '61e02b6c90de34000ae3447a',
                                  type: 'registration_schemas',
                                },
                              },
                            },
                            type: 'draft_registrations',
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
                          category: '',
                          datetime_initiated: '2022-05-03T17:03:50.288542',
                          datetime_updated: '2022-05-03T17:03:50.560153',
                          description: '',
                          node_license: null,
                          registration_metadata: {},
                          registration_responses: {},
                          tags: [],
                          title: 'Untitled',
                        },
                        id: '62716076d90ebe0017f2bf42',
                        links: {
                          self: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          branched_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/nmj5w/', meta: {} },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/contributors/',
                                meta: {},
                              },
                            },
                          },
                          initiator: {
                            data: { id: 'fgvc6', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/fgvc6/', meta: {} },
                            },
                          },
                          provider: {
                            data: { id: 'osf', type: 'registration-providers' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/providers/registrations/osf/',
                                meta: {},
                              },
                            },
                          },
                          registration_schema: {
                            data: { id: '61e02b6c90de34000ae3447a', type: 'registration-schemas' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/61e02b6c90de34000ae3447a/',
                                meta: {},
                              },
                            },
                          },
                          subjects: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/subjects/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/draft_registrations/62716076d90ebe0017f2bf42/relationships/subjects/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'draft_registrations',
                      },
                    ],
                    links: {
                      first: '',
                      last: '',
                      meta: { per_page: 10, total: '' },
                      next: '',
                      prev: '',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all draft registrations',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/draft_registrations/',
    describeRoute({
      description:
        "Initiate a draft registration of the current node.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view create registrations.\n#### Required\nRequired fields for creating a draft registration include:\n\n&nbsp;&nbsp;&nbsp;&nbsp;`schema_id`\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'nodes_draft_registrations_create',
      responses: { '201': { description: 'Created' } },
      summary: 'Create a draft registration based on your current project Node.',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                category: v.pipe(
                  v.string(),
                  v.description('The category of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                current_user_permissions: v.pipe(
                  v.array(v.string()),
                  v.description('The current users permission level for the Draft Registration.'),
                  v.metadata({ readOnly: true }),
                ),
                datetime_initiated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                datetime_updated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                has_project: v.pipe(
                  v.boolean(),
                  v.description(
                    'This indicates whether a Draft Registration was branched from a project.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_license: v.partial(
                  v.object({
                    copyright_holders: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('A copyright holders for the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      v.description('A list of names of copyright holders for the license.'),
                      v.metadata({ readOnly: false }),
                    ),
                    year: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The year the copyright was made.'),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
                registration_metadata: v.pipe(
                  v.object({}),
                  v.description('This is a legacy format for `registration_responses`.'),
                  v.metadata({ readOnly: false }),
                ),
                registration_responses: v.pipe(
                  v.object({}),
                  v.description(
                    'A dictionary of question IDs and responses from the registration schema.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                tags: v.pipe(
                  v.array(v.string()),
                  v.description('The searchable tags of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            v.description('The properties of the Draft Registration entity.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.object({
              html: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("A link to the draft registration's page on the OSF."),
                v.metadata({ readOnly: true }),
              ),
            }),
            v.description('URLs to alternative representations of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                branched_from: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that this draft registration was created from.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                initiator: v.pipe(
                  v.string(),
                  v.description('A link to the user who initiated the draft registration.'),
                  v.metadata({ readOnly: true }),
                ),
                registration_schema: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the detailed registration schema that this draft conforms to.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type identifier of the draft registration entity (`draft_registrations`).',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    describeRoute({
      description:
        "Retrieve the details of a given draft registration.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nYour original project remains editable but will now have the draft registration linked to it.\n#### Permissions\nOnly project administrators may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'nodes_draft_registrations_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.pipe(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          category: v.pipe(
                            v.string(),
                            v.description('The category of the Draft Registration.'),
                            v.metadata({ readOnly: false }),
                          ),
                          current_user_permissions: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The current users permission level for the Draft Registration.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          datetime_initiated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          datetime_updated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('The description of the Draft Registration.'),
                            v.metadata({ readOnly: false }),
                          ),
                          has_project: v.pipe(
                            v.boolean(),
                            v.description(
                              'This indicates whether a Draft Registration was branched from a project.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          node_license: v.partial(
                            v.object({
                              copyright_holders: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.description('A copyright holders for the license.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                ),
                                v.description(
                                  'A list of names of copyright holders for the license.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              year: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The year the copyright was made.'),
                                v.metadata({ readOnly: false }),
                              ),
                            }),
                          ),
                          registration_metadata: v.pipe(
                            v.object({}),
                            v.description('This is a legacy format for `registration_responses`.'),
                            v.metadata({ readOnly: false }),
                          ),
                          registration_responses: v.pipe(
                            v.object({}),
                            v.description(
                              'A dictionary of question IDs and responses from the registration schema.',
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          tags: v.pipe(
                            v.array(v.string()),
                            v.description('The searchable tags of the Draft Registration.'),
                            v.metadata({ readOnly: false }),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description('The title of the Draft Registration.'),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
                      ),
                      v.description('The properties of the Draft Registration entity.'),
                      v.metadata({ readOnly: false }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier of the draft registration entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.object({
                        html: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description("A link to the draft registration's page on the OSF."),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                      v.description(
                        'URLs to alternative representations of the draft registration entity.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    relationships: v.pipe(
                      v.partial(
                        v.object({
                          branched_from: v.pipe(
                            v.string(),
                            v.description(
                              'A link to the node that this draft registration was created from.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          initiator: v.pipe(
                            v.string(),
                            v.description(
                              'A link to the user who initiated the draft registration.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          registration_schema: v.pipe(
                            v.string(),
                            v.description(
                              'A link to the detailed registration schema that this draft conforms to.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description(
                        'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type identifier of the draft registration entity (`draft_registrations`).',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        data: {
                          relationships: {
                            registration_schema: {
                              data: {
                                id: '61e02b6c90de34000ae3447a',
                                type: 'registration_schemas',
                              },
                            },
                          },
                          type: 'draft_registrations',
                        },
                      },
                    ],
                  }),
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
                          datetime_initiated: '',
                          datetime_updated: '',
                          registration_metadata: {},
                          registration_supplement: '',
                        },
                        id: '',
                        links: { html: '' },
                        relationships: {
                          branched_from: { links: { related: { href: '', meta: {} } } },
                          initiator: { links: { related: { href: '', meta: {} } } },
                          registration_schema: { links: { related: { href: '', meta: {} } } },
                        },
                        type: 'draft_registrations',
                      },
                    ],
                    links: {
                      first: '',
                      last: '',
                      meta: { per_page: 10, total: '' },
                      next: '',
                      prev: '',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ node_id: v.string(), draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    describeRoute({
      description:
        'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly project administrators may delete draft registrations.\n#### Returns\nIf the request is successful, no content is returned.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'nodes_draft_registrations_delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a draft registration',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    describeRoute({
      description:
        'Updates a draft registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nDraft Registrations contain Registration questions that will become part of the Registration. Answer the questions in the draft registration supplement by sending update requests until you are ready to submit the draft.\n\nThe registration supplement of a draft registration cannot be updated after the draft has been created.\n\nWhen updating a draft registration, `registration_metadata` is required. It must be a dictionary with keys as question ids in the registration form, and values as nested dictionaries matching the specific format in the [registration schema](TODO: link me pls).\n\nIf a question is multiple-choice, the question response must exactly match one of the possible choices.\n#### Permissions\nOnly project administrators may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_draft_registrations_partial_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a draft registration',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), draft_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                category: v.pipe(
                  v.string(),
                  v.description('The category of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                current_user_permissions: v.pipe(
                  v.array(v.string()),
                  v.description('The current users permission level for the Draft Registration.'),
                  v.metadata({ readOnly: true }),
                ),
                datetime_initiated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                datetime_updated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                has_project: v.pipe(
                  v.boolean(),
                  v.description(
                    'This indicates whether a Draft Registration was branched from a project.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_license: v.partial(
                  v.object({
                    copyright_holders: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('A copyright holders for the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      v.description('A list of names of copyright holders for the license.'),
                      v.metadata({ readOnly: false }),
                    ),
                    year: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The year the copyright was made.'),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
                registration_metadata: v.pipe(
                  v.object({}),
                  v.description('This is a legacy format for `registration_responses`.'),
                  v.metadata({ readOnly: false }),
                ),
                registration_responses: v.pipe(
                  v.object({}),
                  v.description(
                    'A dictionary of question IDs and responses from the registration schema.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                tags: v.pipe(
                  v.array(v.string()),
                  v.description('The searchable tags of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            v.description('The properties of the Draft Registration entity.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.object({
              html: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("A link to the draft registration's page on the OSF."),
                v.metadata({ readOnly: true }),
              ),
            }),
            v.description('URLs to alternative representations of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                branched_from: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that this draft registration was created from.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                initiator: v.pipe(
                  v.string(),
                  v.description('A link to the user who initiated the draft registration.'),
                  v.metadata({ readOnly: true }),
                ),
                registration_schema: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the detailed registration schema that this draft conforms to.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type identifier of the draft registration entity (`draft_registrations`).',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/',
    describeRoute({
      description:
        'List of all storage providers that are configured for this node\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
      operationId: 'nodes_providers_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            checkout: v.pipe(
                              v.string(),
                              v.description('SOON TO BE DEPRECATED, see relationships checkout.'),
                              v.metadata({ readOnly: true }),
                            ),
                            current_user_can_comment: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the current user is allowed to post comments.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            current_version: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Version number of the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            date_created: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_modified: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            delete_allowed: v.pipe(
                              v.boolean(),
                              v.description('Whether or not deletion of the file is allowed.'),
                              v.metadata({ readOnly: true }),
                            ),
                            extra: v.pipe(
                              v.object({}),
                              v.description(
                                'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            guid: v.pipe(
                              v.string(),
                              v.description(
                                'Global unique identifier (GUID) for this file (if one has been assigned).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            kind: v.pipe(
                              v.string(),
                              v.description('The kind of files object it is (`file` or `folder`).'),
                              v.metadata({ readOnly: true }),
                            ),
                            last_touched: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            materialized_path: v.pipe(
                              v.string(),
                              v.description(
                                'Unix-style path to the file relative to the provider root.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Name of the file'),
                              v.metadata({ readOnly: false }),
                            ),
                            path: v.pipe(
                              v.string(),
                              v.description(
                                'The unique identifier for this file entity for this project and storage provider.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            provider: v.pipe(
                              v.string(),
                              v.description('The id of the file provider (e.g., `osfstorage`)'),
                              v.metadata({ readOnly: true }),
                            ),
                            size: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Size of the file in bytes.'),
                              v.metadata({ readOnly: true }),
                            ),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'A list of strings that describe this file, as entered by project contributors.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the file entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the file entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            delete: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file deletions.'),
                              v.metadata({ readOnly: true }),
                            ),
                            download: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file downloads.'),
                              v.metadata({ readOnly: true }),
                            ),
                            info: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                "A link to the page to view a file's information or a folder's contents.",
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            move: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file moves.'),
                              v.metadata({ readOnly: true }),
                            ),
                            new_folder: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            upload: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file uploads.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('Links to alternative representations of the file entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            checkout: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the user who checked out the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            comments: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the comments on the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            node: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the node the file is on.'),
                              v.metadata({ readOnly: true }),
                            ),
                            versions: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the versions of the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the file entity (`files`).'),
                        v.metadata({ readOnly: true }),
                      ),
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
                          kind: 'folder',
                          name: 'osfstorage',
                          node: 'ezcuj',
                          path: '/',
                          provider: 'osfstorage',
                        },
                        id: 'ezcuj:osfstorage',
                        links: {
                          new_folder:
                            'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/?kind=folder',
                          storage_addons:
                            'https://api.osf.io/v2/addons/?filter%5Bcategories%5D=storage',
                          upload: 'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/',
                        },
                        relationships: {
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/files/osfstorage/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'files',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all storage providers',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/providers/:provider/',
    describeRoute({
      description:
        'Retrieves the details of a storage provider enabled on this node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_providers_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          checkout: v.pipe(
                            v.string(),
                            v.description('SOON TO BE DEPRECATED, see relationships checkout.'),
                            v.metadata({ readOnly: true }),
                          ),
                          current_user_can_comment: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not the current user is allowed to post comments.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          current_version: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Version number of the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          date_created: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file was created, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          date_modified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          delete_allowed: v.pipe(
                            v.boolean(),
                            v.description('Whether or not deletion of the file is allowed.'),
                            v.metadata({ readOnly: true }),
                          ),
                          extra: v.pipe(
                            v.object({}),
                            v.description(
                              'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          guid: v.pipe(
                            v.string(),
                            v.description(
                              'Global unique identifier (GUID) for this file (if one has been assigned).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          kind: v.pipe(
                            v.string(),
                            v.description('The kind of files object it is (`file` or `folder`).'),
                            v.metadata({ readOnly: true }),
                          ),
                          last_touched: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          materialized_path: v.pipe(
                            v.string(),
                            v.description(
                              'Unix-style path to the file relative to the provider root.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the file'),
                            v.metadata({ readOnly: false }),
                          ),
                          path: v.pipe(
                            v.string(),
                            v.description(
                              'The unique identifier for this file entity for this project and storage provider.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          provider: v.pipe(
                            v.string(),
                            v.description('The id of the file provider (e.g., `osfstorage`)'),
                            v.metadata({ readOnly: true }),
                          ),
                          size: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Size of the file in bytes.'),
                            v.metadata({ readOnly: true }),
                          ),
                          tags: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'A list of strings that describe this file, as entered by project contributors.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the file entity.'),
                      v.metadata({ readOnly: false }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the file entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.partial(
                        v.object({
                          delete: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file deletions.'),
                            v.metadata({ readOnly: true }),
                          ),
                          download: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file downloads.'),
                            v.metadata({ readOnly: true }),
                          ),
                          info: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              "A link to the page to view a file's information or a folder's contents.",
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          move: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file moves.'),
                            v.metadata({ readOnly: true }),
                          ),
                          new_folder: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          upload: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file uploads.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('Links to alternative representations of the file entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    relationships: v.pipe(
                      v.partial(
                        v.object({
                          checkout: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the user who checked out the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          comments: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the comments on the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          node: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the node the file is on.'),
                            v.metadata({ readOnly: true }),
                          ),
                          versions: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the versions of the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description(
                        'Links to other entities or entity collections that have a relationship to the file entity.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type identifier of the file entity (`files`).'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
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
                          kind: 'folder',
                          name: 'osfstorage',
                          node: 'ezcuj',
                          path: '/',
                          provider: 'osfstorage',
                        },
                        id: 'ezcuj:osfstorage',
                        links: {
                          new_folder:
                            'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/?kind=folder',
                          storage_addons:
                            'https://api.osf.io/v2/addons/?filter%5Bcategories%5D=storage',
                          upload: 'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/',
                        },
                        relationships: {
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/files/osfstorage/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'files',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a storage provider',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/',
    describeRoute({
      description:
        "List of all the files/folders that are attached to your project for a given storage provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/files/osfstorage/?filter[kind]=file\n\nNode files may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.\n\n### Waterbutler API actions\n\nFiles can be modified through the Waterbutler API routes found in `links` (`new_folder`, `move`, `upload`, `download`, and `delete`).\n\n#### Download (files)\n\nTo download a file, issue a GET request against the download link. The response will have the Content-Disposition header set, which will will trigger a download in a browser.\n\n#### Create Subfolder (folders)\n\nYou can create a subfolder of an existing folder by issuing a PUT request against the new_folder link. The ?kind=folder portion of the query parameter is already included in the new_folder link. The name of the new subfolder should be provided in the name query parameter. The response will contain a WaterButler folder entity. If a folder with that name already exists in the parent directory, the server will return a 409 Conflict error response.\n\n#### Upload New File (folders)\n\nTo upload a file to a folder, issue a PUT request to the folder's upload link with the raw file data in the request body, and the kind and name query parameters set to 'file' and the desired name of the file. The response will contain a WaterButler file entity that describes the new file. If a file with the same name already exists in the folder, the server will return a 409 Conflict error response.\n\n#### Update Existing File (file)\n\nTo update an existing file, issue a PUT request to the file's upload link with the raw file data in the request body and the kind query parameter set to \"file\". The update action will create a new version of the file. The response will contain a WaterButler file entity that describes the updated file.\n\n#### Rename (files, folders)\n\nTo rename a file or folder, issue a POST request to the move link with the action body parameter set to \"rename\" and the rename body parameter set to the desired name. The response will contain either a folder entity or file entity with the new name.\n\n#### Move & Copy (files, folders)\n\nMove and copy actions both use the same request structure, a POST to the move url, but with different values for the action body parameters. The path parameter is also required and should be the OSF path attribute of the folder being written to. The rename and conflict parameters are optional. If you wish to change the name of the file or folder at its destination, set the rename parameter to the new name. The conflict param governs how name clashes are resolved. Possible values are replace and keep. replace is the default and will overwrite the file that already exists in the target folder. keep will attempt to keep both by adding a suffix to the new file's name until it no longer conflicts. The suffix will be ' (x)' where x is a increasing integer starting from 1. This behavior is intended to mimic that of the OS X Finder. The response will contain either a folder entity or file entity with the new name.\nFiles and folders can also be moved between nodes and providers. The resource parameter is the id of the node under which the file/folder should be moved. It must agree with the path parameter, that is the path must identify a valid folder under the node identified by resource. Likewise, the provider parameter may be used to move the file/folder to another storage provider, but both the resource and path parameters must belong to a node and folder already extant on that provider. Both resource and provider default to the current node and providers.\nIf a moved/copied file is overwriting an existing file, a 200 OK response will be returned. Otherwise, a 201 Created will be returned.\n\n#### Delete (file, folders)\n\nTo delete a file or folder send a DELETE request to the delete link. Nothing will be returned in the response body.",
      operationId: 'nodes_files_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            checkout: v.pipe(
                              v.string(),
                              v.description('SOON TO BE DEPRECATED, see relationships checkout.'),
                              v.metadata({ readOnly: true }),
                            ),
                            current_user_can_comment: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the current user is allowed to post comments.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            current_version: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Version number of the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            date_created: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_modified: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            delete_allowed: v.pipe(
                              v.boolean(),
                              v.description('Whether or not deletion of the file is allowed.'),
                              v.metadata({ readOnly: true }),
                            ),
                            extra: v.pipe(
                              v.object({}),
                              v.description(
                                'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            guid: v.pipe(
                              v.string(),
                              v.description(
                                'Global unique identifier (GUID) for this file (if one has been assigned).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            kind: v.pipe(
                              v.string(),
                              v.description('The kind of files object it is (`file` or `folder`).'),
                              v.metadata({ readOnly: true }),
                            ),
                            last_touched: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            materialized_path: v.pipe(
                              v.string(),
                              v.description(
                                'Unix-style path to the file relative to the provider root.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Name of the file'),
                              v.metadata({ readOnly: false }),
                            ),
                            path: v.pipe(
                              v.string(),
                              v.description(
                                'The unique identifier for this file entity for this project and storage provider.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            provider: v.pipe(
                              v.string(),
                              v.description('The id of the file provider (e.g., `osfstorage`)'),
                              v.metadata({ readOnly: true }),
                            ),
                            size: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Size of the file in bytes.'),
                              v.metadata({ readOnly: true }),
                            ),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'A list of strings that describe this file, as entered by project contributors.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the file entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the file entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            delete: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file deletions.'),
                              v.metadata({ readOnly: true }),
                            ),
                            download: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file downloads.'),
                              v.metadata({ readOnly: true }),
                            ),
                            info: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                "A link to the page to view a file's information or a folder's contents.",
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            move: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file moves.'),
                              v.metadata({ readOnly: true }),
                            ),
                            new_folder: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            upload: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The Waterbutler API route for file uploads.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('Links to alternative representations of the file entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            checkout: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the user who checked out the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            comments: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the comments on the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                            node: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the node the file is on.'),
                              v.metadata({ readOnly: true }),
                            ),
                            versions: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the versions of the file.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the file entity (`files`).'),
                        v.metadata({ readOnly: true }),
                      ),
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
                          checkout: null,
                          current_user_can_comment: true,
                          current_version: 1,
                          date_created: '2014-10-17T19:24:12.264Z',
                          date_modified: '2014-10-17T19:24:12.264Z',
                          delete_allowed: true,
                          extra: {
                            downloads: 447,
                            hashes: {
                              md5: '44325d4f13b09f3769ede09d7c20a82c',
                              sha256:
                                '2450eb9ff3db92a1bff370368b0552b270bd4b5ca0745b773c37d2662f94df8e',
                            },
                          },
                          guid: 'sejcv',
                          kind: 'file',
                          last_touched: '2015-09-18T01:11:16.328000',
                          materialized_path: '/OSC2012.pdf',
                          name: 'OSC2012.pdf',
                          path: '/553e69248c5e4a219919ea54',
                          provider: 'osfstorage',
                          size: 216945,
                          tags: [],
                        },
                        id: '553e69248c5e4a219919ea54',
                        links: {
                          delete:
                            'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                          download:
                            'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                          info: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                          move: 'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                          self: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                          upload:
                            'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        },
                        relationships: {
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=sejcv',
                                meta: {},
                              },
                            },
                          },
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          versions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/versions/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'files',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all node files',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/:path/',
    describeRoute({
      description:
        'Retrieves the details of a file attached to given node (project or component) for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'nodes_files_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    attributes: v.pipe(
                      v.partial(
                        v.object({
                          checkout: v.pipe(
                            v.string(),
                            v.description('SOON TO BE DEPRECATED, see relationships checkout.'),
                            v.metadata({ readOnly: true }),
                          ),
                          current_user_can_comment: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not the current user is allowed to post comments.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          current_version: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Version number of the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          date_created: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file was created, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          date_modified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          delete_allowed: v.pipe(
                            v.boolean(),
                            v.description('Whether or not deletion of the file is allowed.'),
                            v.metadata({ readOnly: true }),
                          ),
                          extra: v.pipe(
                            v.object({}),
                            v.description(
                              'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          guid: v.pipe(
                            v.string(),
                            v.description(
                              'Global unique identifier (GUID) for this file (if one has been assigned).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          kind: v.pipe(
                            v.string(),
                            v.description('The kind of files object it is (`file` or `folder`).'),
                            v.metadata({ readOnly: true }),
                          ),
                          last_touched: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          materialized_path: v.pipe(
                            v.string(),
                            v.description(
                              'Unix-style path to the file relative to the provider root.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the file'),
                            v.metadata({ readOnly: false }),
                          ),
                          path: v.pipe(
                            v.string(),
                            v.description(
                              'The unique identifier for this file entity for this project and storage provider.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          provider: v.pipe(
                            v.string(),
                            v.description('The id of the file provider (e.g., `osfstorage`)'),
                            v.metadata({ readOnly: true }),
                          ),
                          size: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Size of the file in bytes.'),
                            v.metadata({ readOnly: true }),
                          ),
                          tags: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'A list of strings that describe this file, as entered by project contributors.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The properties of the file entity.'),
                      v.metadata({ readOnly: false }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The identifier of the file entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.partial(
                        v.object({
                          delete: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file deletions.'),
                            v.metadata({ readOnly: true }),
                          ),
                          download: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file downloads.'),
                            v.metadata({ readOnly: true }),
                          ),
                          info: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              "A link to the page to view a file's information or a folder's contents.",
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          move: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file moves.'),
                            v.metadata({ readOnly: true }),
                          ),
                          new_folder: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          upload: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('The Waterbutler API route for file uploads.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('Links to alternative representations of the file entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    relationships: v.pipe(
                      v.partial(
                        v.object({
                          checkout: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the user who checked out the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          comments: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the comments on the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                          node: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the node the file is on.'),
                            v.metadata({ readOnly: true }),
                          ),
                          versions: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the versions of the file.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description(
                        'Links to other entities or entity collections that have a relationship to the file entity.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type identifier of the file entity (`files`).'),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        checkout: null,
                        current_user_can_comment: true,
                        current_version: 1,
                        date_created: '2014-10-17T19:24:12.264Z',
                        date_modified: '2014-10-17T19:24:12.264Z',
                        delete_allowed: true,
                        extra: {
                          downloads: 447,
                          hashes: {
                            md5: '44325d4f13b09f3769ede09d7c20a82c',
                            sha256:
                              '2450eb9ff3db92a1bff370368b0552b270bd4b5ca0745b773c37d2662f94df8e',
                          },
                        },
                        guid: 'sejcv',
                        kind: 'file',
                        last_touched: '2015-09-18T01:11:16.328000',
                        materialized_path: '/OSC2012.pdf',
                        name: 'OSC2012.pdf',
                        path: '/553e69248c5e4a219919ea54',
                        provider: 'osfstorage',
                        size: 216945,
                        tags: [],
                      },
                      id: '553e69248c5e4a219919ea54',
                      links: {
                        delete:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        download:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        info: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                        move: 'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        self: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                        upload:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                      },
                      relationships: {
                        comments: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=sejcv',
                              meta: {},
                            },
                          },
                        },
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                          },
                        },
                        versions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/versions/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'files',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a file',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), provider: v.string(), path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/forks/',
    describeRoute({
      description:
        "\nA paginated list of the current node's forks. The returned fork nodes are sorted by their `forked_date`, with the most recently forked nodes appearing first.\n\nForking a project creates a copy of an existing node and all of its contents. The fork always points back to the original node, forming a network of nodes.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forked nodes. If the current node has zero forked nodes, the `data` key will contain an empty array. Each resource in the array is a separate node object and contains the full representation of the forked node, meaning additional requests to the forked node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.",
      operationId: 'nodes_forks_list',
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
                          current_user_can_comment: true,
                          current_user_permissions: ['read', 'write', 'admin'],
                          date_created: '2012-04-01T15:49:07.702000',
                          date_modified: '2016-07-23T00:21:05.371000',
                          description: '',
                          fork: true,
                          forked_date: '2016-11-08T15:59:03.114000',
                          node_license: null,
                          preprint: false,
                          public: false,
                          registration: false,
                          tags: [
                            'replication',
                            'reproducibility',
                            'open science',
                            'reproduction',
                            'psychological science',
                            'psychology',
                            'metascience',
                            'crowdsource',
                          ],
                          title: 'Fork of Reproducibility Project: Psychology',
                        },
                        id: '95q3e',
                        links: {
                          html: 'https://osf.io/95q3e/',
                          self: 'https://api.osf.io/v2/nodes/95q3e/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/comments/?filter%5Btarget%5D=95q3e',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/files/',
                                meta: {},
                              },
                            },
                          },
                          forked_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/95q3e/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/95q3e/wikis/',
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
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all forks of this node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/forks/',
    describeRoute({
      description:
        "Creates a fork of the given node.\n\nForking a project creates a copy of an existing node and all of its contents. The fork always points back to the original node, forming a network of nodes.\n\nYou might use a fork to copy another's work to build on and extend. For example, a professor may create an OSF project of materials for individual student use. Each student forks the project to have his or her own copy of the materials to start his/her own work.\n\nWhen creating a fork, your fork will only contain public components of the current node and components for which you are a contributor. Private components that you do not have access to will not be forked.\n#### Required\nThere are no required attributes when creating a fork, as all of the forked node's attributes will be copied from the current node.\n\nThe `title` field is optional, with the default title being \"Fork of \" prepended to the current node's title.\n#### Returns\nReturns a JSON object with a `data` key containing the complete srepresentation of the forked node, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'nodes_forks_create',
      responses: { '201': { description: 'Created' } },
      summary: 'Create a fork of this node',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    validator(
      'json',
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
                v.description('The category of the node, as selected by project contributors.'),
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
                  v.description('Whether or not this node represents a fork of another node.'),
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
                    v.description("A link to the list of this node's children (components)."),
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
                    v.description('A link to the list of nodes that are forks of this node.'),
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
                    v.description('A link to the license that has been applied to this node.'),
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
                    v.description('A link to the list of log actions pertaining to this node.'),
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
                    v.description('A link to the list of preprints that this node relates to.'),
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
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/identifiers/',
    describeRoute({
      description:
        'List all identifiers associated with a given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.',
      operationId: 'nodes_identifiers_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            category: v.pipe(
                              v.picklist(['ark', 'doi']),
                              v.description('The category of the identifier'),
                              v.metadata({ readOnly: true }),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The identifier value itself'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the identifier entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the identifier entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the identifier.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to alternative representations of the identifier entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            referent: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A relationship to the node the identifier refers to.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the identifier entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the identifier entity (`identifiers`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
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
                        attributes: { category: 'doi', value: '10.17605/OSF.IO/73PND' },
                        id: '57f1641db83f6901ed94b459',
                        links: {
                          self: 'https://api.osf.io/v2/identifiers/57f1641db83f6901ed94b459/',
                        },
                        relationships: {
                          referent: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/73pnd/', meta: {} },
                            },
                          },
                        },
                        type: 'identifiers',
                      },
                      {
                        attributes: { category: 'ark', value: 'c7605/osf.io/73pnd' },
                        id: '57f1641db83f6901ed94b45a',
                        links: {
                          self: 'https://api.osf.io/v2/identifiers/57f1641db83f6901ed94b45a/',
                        },
                        relationships: {
                          referent: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/73pnd/', meta: {} },
                            },
                          },
                        },
                        type: 'identifiers',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all identifiers',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/institutions/',
    describeRoute({
      description:
        'List of all institutions affiliated with this node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affilited institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'nodes_institutions_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
                          v.object({
                            auth_url: v.pipe(
                              v.string(),
                              v.description('Url used to authenticate institution specific login.'),
                              v.metadata({ readOnly: true }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('Description of the institution.'),
                              v.metadata({ readOnly: true }),
                            ),
                            logo_path: v.pipe(
                              v.string(),
                              v.description('Static path to the institution specific logo.'),
                              v.metadata({ readOnly: true }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Full name of the institution.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the institution entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the institution entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the institution.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to alternative representations of the institutions entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            nodes: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'A relationship to the nodes affiliated with the institution.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registrations: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'A relationship to the registrations affiliated with the institution.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            users: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'A relationship to the users affiliated with the institution.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the institution entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the institution entity (`institutions`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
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
                          auth_url: null,
                          description:
                            'COS is a non-profit technology company providing free and open services to increase inclusivity and transparency of research. Find out more at <a href="https://cos.io">cos.io</a>.',
                          logo_path: '/static/img/institutions/shields/cos-shield.png',
                          name: 'Center For Open Science',
                        },
                        id: 'cos',
                        links: { self: 'https://api.osf.io/v2/institutions/cos/' },
                        relationships: {
                          nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/cos/nodes/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/cos/registrations/',
                                meta: {},
                              },
                            },
                          },
                          users: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/cos/users/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'institutions',
                      },
                      {
                        attributes: {
                          auth_url:
                            'https://accounts.osf.io/Shibboleth.sso/Login?entityID=urn%3Amace%3Aincommon%3Avirginia.edu',
                          description:
                            'In partnership with the <a href="http://www.virginia.edu/vpr/">Vice President for Research</a>, <a href="http://dsi.virginia.edu">Data Science Institute</a>, <a href="https://www.hsl.virginia.edu">Health Sciences Library</a>, and <a href="http://data.library.virginia.edu">University Library</a>. Learn more about <a href="http://cadre.virginia.edu">UVA resources for computational and data-driven research</a>. Projects must abide by the <a href="http://www.virginia.edu/informationpolicy/security.html">University Security and Data Protection Policies</a>.',
                          logo_path: '/static/img/institutions/shields/uva-shield.png',
                          name: 'University of Virginia',
                        },
                        id: 'uva',
                        links: { self: 'https://api.osf.io/v2/institutions/uva/' },
                        relationships: {
                          nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/uva/nodes/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/uva/registrations/',
                                meta: {},
                              },
                            },
                          },
                          users: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/uva/users/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'institutions',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all institutions',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/linked_nodes/',
    describeRoute({
      description:
        'List of all nodes linked to the given node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
      operationId: 'nodes_linked_nodes_list',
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
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all linked nodes',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/logs/',
    describeRoute({
      description:
        "A paginated list of all logs associated with a given node.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\nThis list includes the logs of the specified node as well as the logs of that node's children to which the current user has read-only access.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/logs/?filter[action]=made_private.\n\nNodes may be filtered by their `action`, and `date`.",
      operationId: 'nodes_logs_list',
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
                          action: v.pipe(
                            v.string(),
                            v.description(
                              'The type of action performed on the OSF. See actions section for full list of possible actions.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          date: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          params: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  addon: v.pipe(
                                    v.string(),
                                    v.description('The addon associated with the connected node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  anonymous_link: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'The view only link added to the node was anonymous.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  bucket: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The Amazon s3 bucket connected to the connected node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  citation_name: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of citation associated with the connected node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  contributors: v.pipe(
                                    v.string(),
                                    v.description(
                                      'List of contributors on the connected node involved in the action represented by this node log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  data_set: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The dataset associated with the connected node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  destination: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  figshare_title: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Title of the fighshare project associated with this node log',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  file: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Dictionary with information about the file involved with the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  filename: v.pipe(
                                    v.string(),
                                    v.description('Filename for the file associated with the log.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  folder: v.pipe(
                                    v.string(),
                                    v.description('Folder associated with the log.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  folder_name: v.pipe(
                                    v.string(),
                                    v.description('Name of the folder associated with the log.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  forward_url: v.pipe(
                                    v.string(),
                                    v.description('URL that the connected node forwards to.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  github_repo: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The github repository involved with the action represented by this node log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  github_user: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The github user involved with the action represented by this node log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  identifiers: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  institution: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Dictionary containing the ID and Name of the institution associated with the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  kind: v.pipe(
                                    v.string(),
                                    v.description('Kind of the object associated with the log.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  license: v.pipe(
                                    v.string(),
                                    v.description('License for the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  old_page: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Old name of wiki page for a wiki rename log action.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  page: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Current name of wiki page for rename log action.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  page_id: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Primary key of the wiki page associated with the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  params_node: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Node that is refered to in the params of the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  params_project: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Project that is refered to in the params of the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  path: v.pipe(
                                    v.string(),
                                    v.description('Path for a file associated with the log.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  pointer: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary with information about the node that is linked to the associated node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  preprint: v.pipe(
                                    v.string(),
                                    v.description('Preprint related to the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  preprint_provider: v.pipe(
                                    v.string(),
                                    v.description('Preprint provider for the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  previous_institution: v.pipe(
                                    v.string(),
                                    v.description(
                                      'If a primary institution for the associated node is changed, this will show the previous institution.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  source: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  study: v.pipe(
                                    v.string(),
                                    v.description('Dataverse study linked to the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  tag: v.pipe(
                                    v.string(),
                                    v.description('Tag associated with the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  tags: v.pipe(
                                    v.string(),
                                    v.description('Tags associated with the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  target: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  template_node: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary containing information about the node that was used as a template for the associated node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  title_new: v.pipe(
                                    v.string(),
                                    v.description('The new title for the associated node.'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  title_original: v.pipe(
                                    v.string(),
                                    v.description('The original title for the associated node'),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  updated_fields: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary containing all of the fields updated on the associated node.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  urls: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Links to access information about the file associated with this log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  version: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Version of the wiki page associated with this log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                  wiki: v.pipe(
                                    v.string(),
                                    v.description(
                                      'A dictionary with information about the wiki page associated with the log.',
                                    ),
                                    v.metadata({ readOnly: true }),
                                  ),
                                }),
                              ),
                              v.description(
                                'The type of action performed on the OSF. See description for full list of possible actions.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                        }),
                        v.description('The properties of the log.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The identifier of the log.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.object({
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for the log.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                        v.description('URLs to alternative representations of the log entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.object({
                          linked_node: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('A relationship to the node linked to this log.'),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          node: v.pipe(
                            v.string(),
                            v.description('A relationship to the node associated with this log.'),
                            v.metadata({ readOnly: true }),
                          ),
                          original_node: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          template_node: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the node used as a template for this log.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          user: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the user who performed the log action.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                        }),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the log.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the log (`logs`)'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {
                              action: 'contributor_added',
                              date: '2012-05-31T05:50:32.083000',
                              params: {
                                contributors: [
                                  {
                                    active: true,
                                    family_name: 'Nosek',
                                    full_name: 'Brian A. Nosek',
                                    given_name: 'Brian',
                                    id: 'cdi38',
                                    middle_names: 'A.',
                                  },
                                ],
                                params_node: {
                                  id: 'ezcuj',
                                  title: 'Reproducibility Project: Psychology',
                                },
                              },
                            },
                            id: '4fc706a80b6e9118ef000122',
                            links: { self: 'https://api.osf.io/v2/logs/4fc706a80b6e9118ef000122/' },
                            relationships: {
                              node: {
                                links: {
                                  related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                                },
                              },
                              original_node: {
                                links: {
                                  related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                                },
                              },
                              user: {
                                links: {
                                  related: { href: 'https://api.osf.io/v2/users/jk5cv/', meta: {} },
                                },
                              },
                            },
                            type: 'logs',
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
                          action: 'pointer_created',
                          date: '2017-01-23T16:30:07.321000',
                          params: {
                            contributors: [],
                            params_node: {
                              id: 'fejxb',
                              title: 'Replication of Correll (2008, JPSP, Study 2)',
                            },
                            params_project: null,
                            pointer: {
                              category: 'project',
                              id: 'iraqy',
                              title:
                                'Independent Direct Replication #2 of Correll (2008, JPSP, Study 2)',
                              url: '/iraqy/',
                            },
                            preprint_provider: null,
                          },
                        },
                        id: '58862f8f594d9001f547f484',
                        links: { self: 'https://api.osf.io/v2/logs/58862f8f594d9001f547f484/' },
                        relationships: {
                          linked_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/iraqy/', meta: {} },
                            },
                          },
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/fejxb/', meta: {} },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/fejxb/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/2z47w/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                      {
                        attributes: {
                          action: 'project_registered',
                          date: '2017-01-09T05:00:53.761000',
                          params: {
                            contributors: [],
                            params_node: { id: 'rtjws', title: 'Analysis Audit' },
                            params_project: null,
                            preprint_provider: null,
                          },
                        },
                        id: '5873190554be8101d7e30b3e',
                        links: { self: 'https://api.osf.io/v2/logs/5873190554be8101d7e30b3e/' },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/rtjws/', meta: {} },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/rtjws/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: null,
                      next: null,
                      per_page: 10,
                      prev: null,
                      total: 2,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all logs',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/preprints/',
    describeRoute({
      description:
        'A paginated list of preprints related to a given node. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n\n**Note: This API endpoint is under active development, and is subject to change in the future.**\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'nodes_preprints_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              date_created: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              date_modified: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              date_published: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              doi: v.pipe(
                                v.string(),
                                v.description(
                                  'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              is_preprint_orphan: v.pipe(
                                v.boolean(),
                                v.description(
                                  "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              license_record: v.pipe(
                                v.string(),
                                v.description(
                                  'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                              subjects: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                                ),
                                v.metadata({ readOnly: false }),
                              ),
                            }),
                          ),
                          v.description('The properties of the preprint entity.'),
                          v.metadata({ readOnly: false }),
                        ),
                      ),
                      id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The identifier of the preprint entity.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      links: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              doi: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'The URL representation of the DOI entered by the user for the preprint manuscript.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              html: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              preprint_doi: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description(
                                  'The URL representation of the OSF assigned DOI for the preprint.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              self: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('A link to the detail page for the preprint.'),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'URLs to alternative representations of the preprint entity.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      relationships: v.pipe(
                        v.object({
                          bibliographic_contributors: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          citation: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('A relationship to the citation of the preprint.'),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          identifiers: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the identifiers associated with the preprint.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          ),
                          license: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'A relationship to the license that has been applied to the preprint.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          node: v.pipe(
                            v.string(),
                            v.description(
                              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          primary_file: v.pipe(
                            v.string(),
                            v.description(
                              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          provider: v.pipe(
                            v.string(),
                            v.description(
                              'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                        }),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the preprint entity.',
                        ),
                        v.metadata({ readOnly: false }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the preprint entity (`preprints`).'),
                        v.metadata({ readOnly: false }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {},
                            relationships: {
                              node: { data: { id: '{node_id}', type: 'nodes' } },
                              primary_file: {
                                data: { id: '{primary_file_id}', type: 'primary_files' },
                              },
                              provider: {
                                data: { id: '{preprint_provider_id}', type: 'providers' },
                              },
                            },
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
                          date_created: '2016-08-29T14:53:51.185000',
                          date_modified: '2016-08-29T14:53:51.185000',
                          date_published: '2016-08-29T14:53:51.185000',
                          doi: '10.1371/journal.pbio.1002456',
                          is_preprint_orphan: false,
                          is_published: true,
                          license_record: null,
                          subjects: [
                            [
                              {
                                id: '584240da54be81056cecac48',
                                text: 'Social and Behavioral Sciences',
                              },
                              {
                                id: '584240da54be81056cecaab8',
                                text: 'Public Affairs, Public Policy and Public Administration',
                              },
                              {
                                id: '584240d954be81056cecaa10',
                                text: 'Science and Technology Policy',
                              },
                            ],
                            [
                              {
                                id: '584240da54be81056cecac48',
                                text: 'Social and Behavioral Sciences',
                              },
                              {
                                id: '584240da54be81056cecab33',
                                text: 'Library and Information Science',
                              },
                              { id: '584240db54be81056cecacd2', text: 'Scholarly Publishing' },
                            ],
                            [
                              {
                                id: '584240da54be81056cecac48',
                                text: 'Social and Behavioral Sciences',
                              },
                              { id: '584240da54be81056cecac68', text: 'Psychology' },
                            ],
                            [
                              {
                                id: '584240da54be81056cecac48',
                                text: 'Social and Behavioral Sciences',
                              },
                              { id: '584240da54be81056cecac68', text: 'Psychology' },
                            ],
                          ],
                        },
                        id: 'khbvy',
                        links: {
                          doi: 'https://dx.doi.org/10.1371/journal.pbio.1002456',
                          html: 'https://osf.io/khbvy/',
                          self: 'https://api.osf.io/v2/preprints/khbvy/',
                        },
                        relationships: {
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/khbvy/citation/',
                                meta: {},
                              },
                            },
                          },
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/bnzx5/', meta: {} },
                            },
                          },
                          primary_file: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/files/57c44b1e594d90004a421ab1/',
                                meta: {},
                              },
                            },
                          },
                          provider: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprint_providers/osf/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'preprints',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all preprints',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/registrations/',
    describeRoute({
      description:
        'List of all registrations of the given node.\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 registrations. Each resource in the array is a separate registrations object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the filter query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.',
      operationId: 'nodes_registrations_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.pipe(
                    v.object({
                      attributes: v.pipe(
                        v.partial(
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
                              v.description('The category of the registered node.'),
                              v.metadata({ readOnly: true }),
                            ),
                            collection: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            current_user_can_comment: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            current_user_permissions: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_created: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_modified: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_registered: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which this registration was created, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            date_withdrawn: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('The description of the registered node.'),
                              v.metadata({ readOnly: true }),
                            ),
                            embargo_end_date: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            fork: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this registration represents a fork of another node.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            node_license: v.pipe(
                              v.string(),
                              v.description(
                                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            pending_embargo_approval: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            pending_registration_approval: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the registration is pending approval from project administrators.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            pending_withdrawal: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not the registration is pending approval for withdrawal from project administrators.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            preprint: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            public: v.pipe(
                              v.boolean(),
                              v.description('Whether or not the registration is publicly visible.'),
                              v.metadata({ readOnly: false }),
                            ),
                            registered_meta: v.pipe(
                              v.string(),
                              v.description(
                                'A dictionary with supplemental registration questions and responses.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registration: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registration_supplement: v.pipe(
                              v.string(),
                              v.description(
                                'The title of the registration schema this registration conforms to.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description('A list of strings that describe the registered node.'),
                              v.metadata({ readOnly: true }),
                            ),
                            template_from: v.pipe(
                              v.string(),
                              v.description(
                                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            title: v.pipe(
                              v.string(),
                              v.description('The title of the registered node.'),
                              v.metadata({ readOnly: true }),
                            ),
                            withdrawal_justification: v.pipe(
                              v.string(),
                              v.description(
                                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            withdrawn: v.pipe(
                              v.boolean(),
                              v.description('Whether or not this registration has been withdrawn.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('The properties of the registration entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the registration.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            html: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description("A link to the registration's page on the OSF."),
                              v.metadata({ readOnly: true }),
                            ),
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description(
                                'A link to the canonical API endpoint of this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to alternative representations of the registrations entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            affiliated_institutions: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of institutions this registration is affiliated with.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            children: v.pipe(
                              v.string(),
                              v.description(
                                "A link to the list of the registered node's children (components).",
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            citation: v.pipe(
                              v.string(),
                              v.description('A link to the citation details of this registration.'),
                              v.metadata({ readOnly: true }),
                            ),
                            comments: v.pipe(
                              v.string(),
                              v.description('A link to the list of comments on this registration.'),
                              v.metadata({ readOnly: true }),
                            ),
                            contributors: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of contributors on this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            files: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of storage providers that have been enabled on this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            forks: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of nodes that are forks of this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            identifiers: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            linked_nodes: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of nodes that are linked to this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            logs: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of log actions pertaining to this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            node_links: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            parent: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registered_by: v.pipe(
                              v.string(),
                              v.description('A link to the user that initiated this registration.'),
                              v.metadata({ readOnly: true }),
                            ),
                            registered_from: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the node that this registration was registered from.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            registration_schema: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the metaschema that this registration conforms to.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            root: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            view_only_links: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of view only links that have been created for this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            wikis: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of wiki pages for this registration.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the registration entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'The type identifier of the registration entity (`registrations`).',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: {
                              draft_registration: '{draft_registration_id}',
                              lift_embargo: '2017-05-10T20:44:03.185000',
                              registration_choice: 'embargo',
                            },
                            type: 'registrations',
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
                    data: {
                      attributes: {
                        category: 'project',
                        collection: false,
                        current_user_can_comment: true,
                        current_user_permissions: ['read'],
                        date_created: '2017-02-12T18:45:55.063000',
                        date_modified: '2017-02-12T19:22:26.488000',
                        date_registered: '2017-02-12T19:28:48.864000',
                        description: '',
                        embargo_end_date: null,
                        fork: false,
                        node_license: null,
                        node_links: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/node_links/',
                              meta: {},
                            },
                          },
                        },
                        pending_embargo_approval: false,
                        pending_registration_approval: false,
                        pending_withdrawal: false,
                        preprint: false,
                        public: true,
                        registered_meta: {
                          summary: {
                            comments: [],
                            extra: [],
                            value:
                              'This pre-registration is an updated data collection and analysis plan. See https://osf.io/ptcqw/ for original data collection rule and https://osf.io/8jyu8/ for original analysis plan. We are collecting more data given that results after original data collection were inconclusive.',
                          },
                        },
                        registration: true,
                        registration_supplement: 'Open-Ended Registration',
                        tags: [],
                        title:
                          'How Awareness Impacts Multiple Forms of Social Bias in Behavior (Final Data Collection and Analysis Plan)',
                        withdrawal_justification: null,
                        withdrawn: false,
                      },
                      id: 'esa63',
                      links: {
                        html: 'https://osf.io/esa63/',
                        self: 'https://api.osf.io/v2/registrations/esa63/',
                      },
                      relationships: {
                        affiliated_institutions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/institutions/',
                              meta: {},
                            },
                          },
                        },
                        children: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/children/',
                              meta: {},
                            },
                          },
                        },
                        citation: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/citation/',
                              meta: {},
                            },
                          },
                        },
                        comments: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/comments/?filter%5Btarget%5D=esa63',
                              meta: {},
                            },
                          },
                        },
                        contributors: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/contributors/',
                              meta: {},
                            },
                          },
                        },
                        files: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/files/',
                              meta: {},
                            },
                          },
                        },
                        forks: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/forks/',
                              meta: {},
                            },
                          },
                        },
                        identifiers: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/identifiers/',
                              meta: {},
                            },
                          },
                        },
                        linked_nodes: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/linked_nodes/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/registrations/esa63/relationships/linked_nodes/',
                              meta: {},
                            },
                          },
                        },
                        linked_registrations: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/linked_registrations/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/registrations/esa63/relationships/linked_registrations/',
                              meta: {},
                            },
                          },
                        },
                        logs: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/logs/',
                              meta: {},
                            },
                          },
                        },
                        registered_by: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/ztdnp/', meta: {} },
                          },
                        },
                        registered_from: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/dpfyv/', meta: {} },
                          },
                        },
                        registration_schema: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/metaschemas/564d31db8c5e4a7c9694b2be/',
                              meta: {},
                            },
                          },
                        },
                        root: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/',
                              meta: {},
                            },
                          },
                        },
                        view_only_links: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/view_only_links/',
                              meta: {},
                            },
                          },
                        },
                        wikis: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/registrations/esa63/wikis/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'registrations',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all registrations',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/',
    describeRoute({
      description:
        "List of view only links on a node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/nodes/ezcuj/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
      operationId: 'nodes_view_only_links_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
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
                      v.description(
                        "The type identifier of the view only link ('view-only-links').",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  }),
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
                          anonymous: false,
                          date_created: '2017-03-20T20:15:02.488643',
                          key: 'c1df490be3294a9bac01ff05c4097ab7',
                          name: 'vol name',
                        },
                        id: '58d03846a170c50025baae61',
                        links: {
                          self: 'http://api.osf.io/v2/nodes/gaz5n/view_only_links/58d03846a170c50025baae61/',
                        },
                        relationships: {
                          creator: {
                            links: {
                              related: { href: 'http://api.osf.io/v2/users/4xpu9/', meta: {} },
                            },
                          },
                          nodes: {
                            links: {
                              related: {
                                href: 'http://api.osf.io/v2/view_only_links/58d03846a170c50025baae61/nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'http://api.osf.io/v2/view_only_links/58d03846a170c50025baae61/relationships/nodes/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'view_only_links',
                      },
                      {
                        attributes: {
                          anonymous: false,
                          date_created: '2017-03-21T14:26:47.507504',
                          key: '9794ac36085e4d7086ff4dab49daf1cb',
                          name: 'vol name',
                        },
                        id: '58d13827a170c50025baae6e',
                        links: {
                          self: 'http://api.osf.io/v2/nodes/gaz5n/view_only_links/58d13827a170c50025baae6e/',
                        },
                        relationships: {
                          creator: {
                            links: {
                              related: { href: 'http://api.osf.io/v2/users/4xpu9/', meta: {} },
                            },
                          },
                          nodes: {
                            links: {
                              related: {
                                href: 'http://api.osf.io/v2/view_only_links/58d13827a170c50025baae6e/nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'http://api.osf.io/v2/view_only_links/58d13827a170c50025baae6e/relationships/nodes/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'view_only_links',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: null,
                      next: null,
                      per_page: 10,
                      prev: null,
                      total: 2,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all view only links',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/:link_id/',
    describeRoute({
      description:
        'Retrieves the details of a view only link on a node.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a node, public or private, are readable and writeable only by users that are administrators on the node.',
      operationId: 'nodes_view_only_links_read',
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
            'application/json': { examples: { response: { value: null } } },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a view only link',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string(), link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/wikis/',
    describeRoute({
      description:
        "List of wiki pages on a node.\n#### Returns\nPaginated list of the node's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nNote that if an anonymous view_only key is being used, the user relationship will not be exposed.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
      operationId: 'nodes_wikis_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.array(
                  v.object({
                    attributes: v.optional(
                      v.pipe(
                        v.object({
                          content_type: v.pipe(
                            v.string(),
                            v.description('Content type of the wiki (`text/markdown`).'),
                            v.metadata({ readOnly: true }),
                          ),
                          current_user_can_comment: v.pipe(
                            v.string(),
                            v.description(
                              'Whether the current user is allowed to post comments on this wiki.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          date_modified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          extra: v.pipe(
                            v.string(),
                            v.description(
                              'A dictionary containing additional metadata about this wiki, including version information.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          kind: v.pipe(
                            v.string(),
                            v.description('The type of object.'),
                            v.metadata({ readOnly: true }),
                          ),
                          materialized_path: v.pipe(
                            v.string(),
                            v.description('Materialized path to the wiki object.'),
                            v.metadata({ readOnly: true }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name/title of the wiki page.'),
                            v.metadata({ readOnly: true }),
                          ),
                          path: v.pipe(
                            v.string(),
                            v.description('Path to the wiki object.'),
                            v.metadata({ readOnly: true }),
                          ),
                          size: v.pipe(
                            v.string(),
                            v.description('Size of the wiki.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                        v.description('The properties of the wiki.'),
                        v.metadata({ readOnly: false }),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The identifier of the wiki.'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    links: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            download: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('The URL to download the content of the wiki.'),
                              v.metadata({ readOnly: true }),
                            ),
                            info: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the wiki.'),
                              v.metadata({ readOnly: true }),
                            ),
                            self: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description('A link to the detail page for the wiki.'),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('URLs to alternative representations of the wiki.'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    relationships: v.pipe(
                      v.object({
                        comments: v.pipe(
                          v.string(),
                          v.description('A relationship to the comments related to this wiki.'),
                          v.metadata({ readOnly: false }),
                        ),
                        node: v.pipe(
                          v.string(),
                          v.description('A relationship to the associated node.'),
                          v.metadata({ readOnly: false }),
                        ),
                        user: v.pipe(
                          v.string(),
                          v.description('A relationship to the user associated with this wiki.'),
                          v.metadata({ readOnly: false }),
                        ),
                      }),
                      v.description(
                        'URLs to other entities or entity collections that have a relationship to the wiki.',
                      ),
                      v.metadata({ readOnly: false }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The type identifier of the wiki (`wikis`).'),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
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
                          content_type: 'text/markdown',
                          current_user_can_comment: true,
                          date_modified: '2017-02-16T15:45:57.671957',
                          extra: { version: 47 },
                          kind: 'file',
                          materialized_path: '/zveyb',
                          name: 'home',
                          path: '/zveyb',
                          size: 552,
                        },
                        id: 'xu77p',
                        links: {
                          download: 'https://api.osf.io/v2/wikis/zveyb/content/',
                          info: 'https://api.osf.io/v2/wikis/zveyb/',
                          self: 'https://api.osf.io/v2/wikis/zveyb/',
                        },
                        relationships: {
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/tvyxz/comments/?filter%5Btarget%5D=zveyb',
                                meta: {},
                              },
                            },
                          },
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/tvyxz/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/5k3hq/', meta: {} },
                            },
                          },
                        },
                        type: 'wikis',
                      },
                    ],
                    links: {
                      first: '',
                      last: 'https://api.osf.io/v2/wikis/zveyb/?page=2',
                      meta: { per_page: 10, total: 12 },
                      next: 'https://api.osf.io/v2/wikis/zveyb/?page=2',
                      prev: '',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all wikis',
      tags: ['Nodes'],
    }),
    validator('param', v.object({ node_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
