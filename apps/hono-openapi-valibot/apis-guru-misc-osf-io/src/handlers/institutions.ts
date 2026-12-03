import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const institutionsHandler = new Hono()
  .get(
    '/institutions/',
    describeRoute({
      description:
        '\nA paginated list of all verified institutions.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include institutions that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/?filter[id]=cos.\n\nInstitutions may be filtered by their `id`, `name`, and `auth_url`',
      operationId: 'institutions_list',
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
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/institutions/cos/nodes/?page=2',
                      meta: { per_page: 10, total: 15 },
                      next: 'https://api.osf.io/v2/institutions/cos/nodes/?page=2',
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
      tags: ['Institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/',
    describeRoute({
      description:
        'Retrieves the details of an institution\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested institution, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'institutions_detail',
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
                    data: {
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
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an institution',
      tags: ['Institutions'],
    }),
    validator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    describeRoute({
      description:
        'A paginated list of all nodes affiliated with an institution.\n#### Versioning\nAs of version `2.2`, affiliated components (in addition to affiliated top-level projects) are returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate nodes object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/nodes?filter[title]=science.\n\nNodes may be filtered by their `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
      operationId: 'institutions_node_list',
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
                          date_created: '2017-02-08T18:27:00.135000',
                          date_modified: '2017-02-09T14:19:23.054000',
                          description:
                            'A project storing mp4 files of all the webinar videos posted to the COS youtube channel',
                          fork: false,
                          node_license: { copyright_holders: [''], year: '2017' },
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [],
                          title: 'COS Webinar Videos',
                        },
                        id: 'qpxv2',
                        links: {
                          html: 'https://osf.io/qpxv2/',
                          self: 'https://api.osf.io/v2/nodes/qpxv2/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/comments/?filter%5Btarget%5D=qpxv2',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/identifiers/',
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
                                href: 'https://api.osf.io/v2/nodes/qpxv2/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/node_links/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/qpxv2/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qpxv2/wikis/',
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
                      last: 'https://api.osf.io/v2/institutions/cos/nodes/?page=330',
                      meta: { per_page: 10, total: 337 },
                      next: 'https://api.osf.io/v2/institutions/cos/nodes/?page=2',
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
      summary: 'List all affiliated nodes',
      tags: ['Institutions'],
    }),
    validator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    describeRoute({
      description:
        'A paginated list of all registrations affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/registrations?filter[title]=science.\n\nRegistrations may be filtered by their  `id`, `title`, `description`, `public`, `tags`, `category`, `date_created`, `date_modified`, `root`, `parent`, `contributors`, and `preprint`',
      operationId: 'institutions_registration_list',
      responses: {
        '200': {
          content: {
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
                          date_created: '2016-05-26T14:56:27.310000',
                          date_modified: '2016-12-14T20:48:58.147000',
                          description:
                            'This project contains the materials and proposal for the upcoming OASPA 2016 Conference',
                          fork: false,
                          node_license: { copyright_holders: [''], year: '2016' },
                          preprint: false,
                          public: true,
                          registration: true,
                          tags: [
                            'TOP Guidelines',
                            'Open Practice Badges',
                            'Registered Reports',
                            'Prereg Challenge',
                          ],
                          title: 'COASPA 2016, Center for Open Science',
                        },
                        id: 'xemzv',
                        links: {
                          html: 'https://osf.io/xemzv/',
                          self: 'https://api.osf.io/v2/registrations/xemzv/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/comments/?filter%5Btarget%5D=xemzv',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/identifiers/',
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
                                href: 'https://api.osf.io/v2/nodes/xemzv/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/node_links/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/xemzv/', meta: {} },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/xemzv/wikis/',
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
                      last: 'https://api.osf.io/v2/institutions/cos/registrations/?page=3',
                      meta: { per_page: 10, total: 22 },
                      next: 'https://api.osf.io/v2/institutions/cos/registrations/?page=2',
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
      summary: 'List all affiliated registrations',
      tags: ['Institutions'],
    }),
    validator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    describeRoute({
      description:
        'A paginated list of all users affiliated with an institution.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nYou can optionally request that the response only include users that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/institutions/cos/users?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_names`, and `family_name`',
      operationId: 'institutions_users_list',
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
                          active: v.pipe(
                            v.boolean(),
                            v.description('Whether or not the user is an active user.'),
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
                              'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          family_name: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The family name of the user, used for bibliographic citations.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          full_name: v.pipe(
                            v.string(),
                            v.description(
                              'The full name of the user, used for display on the OSF.',
                            ),
                            v.metadata({ readOnly: false }),
                          ),
                          given_name: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The given name of the user, used for bibliographic citations.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          locale: v.optional(
                            v.pipe(
                              v.string(),
                              v.description("The user's locale, e.g. 'en_US'."),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          middle_names: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The middle names of the user, used for bibliographic citations.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          suffix: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The suffix of the user, used for bibliographic citations.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                          timezone: v.optional(
                            v.pipe(
                              v.string(),
                              v.description("The user's timezone, e.g. 'Etc/UTC'."),
                              v.metadata({ readOnly: false }),
                            ),
                          ),
                        }),
                        v.description('The properties of the user entity.'),
                        v.metadata({ readOnly: false }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the user entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      links: v.pipe(
                        v.partial(
                          v.object({
                            html: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description("A link to the user's profile page on the OSF."),
                              v.metadata({ readOnly: true }),
                            ),
                            profile_image: v.pipe(
                              v.pipe(v.string(), v.url()),
                              v.description("A link to the user's profile image."),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description('URLs to alternative representations of the user entity.'),
                        v.metadata({ readOnly: true }),
                      ),
                      relationships: v.pipe(
                        v.partial(
                          v.object({
                            institutions: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of institutions the user is affiliated with.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                            nodes: v.pipe(
                              v.string(),
                              v.description(
                                'A link to the list of nodes the user is a contributor to.',
                              ),
                              v.metadata({ readOnly: true }),
                            ),
                          }),
                        ),
                        v.description(
                          'URLs to other entities or entity collections that have a relationship to the user entity.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type identifier of the user entity (`users`).'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          data: {
                            attributes: { full_name: 'Casey M. Rollins', middle_names: 'Marie' },
                            id: '{user_id}',
                            type: 'users',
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
                          active: true,
                          date_registered: '2012-05-31T05:29:01.320000',
                          family_name: 'Nosek',
                          full_name: 'Brian A. Nosek',
                          given_name: 'Brian',
                          locale: 'en_US',
                          middle_names: 'A.',
                          suffix: '',
                          timezone: 'America/New_York',
                        },
                        id: 'cdi38',
                        links: {
                          html: 'https://osf.io/cdi38/',
                          profile_image:
                            'https://secure.gravatar.com/avatar/37fc491096861dae49fe23ba665af56b?d=identicon',
                          self: 'https://api.osf.io/v2/users/cdi38/',
                        },
                        relationships: {
                          institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/users/cdi38/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/users/cdi38/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/users/cdi38/nodes/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'users',
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/institutions/cos/users/?page=8',
                      meta: { per_page: 10, total: 77 },
                      next: 'https://api.osf.io/v2/institutions/cos/users/?page=2',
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
      summary: 'List all affiliated users',
      tags: ['Institutions'],
    }),
    validator('param', v.object({ institution_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
