import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          auth_url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Url used to authenticate institution specific login.',
                              readOnly: true,
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Description of the institution.',
                              readOnly: true,
                            }),
                          ),
                          logo_path: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Static path to the institution specific logo.',
                              readOnly: true,
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Full name of the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the institution entity.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the institution entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to alternative representations of the institutions entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          nodes: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the nodes affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                          registrations: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the registrations affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                          users: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the users affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the institution entity.',
                          readOnly: true,
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type identifier of the institution entity (`institutions`).',
                          readOnly: true,
                        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          auth_url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Url used to authenticate institution specific login.',
                              readOnly: true,
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Description of the institution.',
                              readOnly: true,
                            }),
                          ),
                          logo_path: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Static path to the institution specific logo.',
                              readOnly: true,
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Full name of the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the institution entity.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the institution entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to alternative representations of the institutions entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          nodes: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the nodes affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                          registrations: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the registrations affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                          users: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A relationship to the users affiliated with the institution.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the institution entity.',
                          readOnly: true,
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type identifier of the institution entity (`institutions`).',
                          readOnly: true,
                        }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.Struct({
                        category: Schema.Literals([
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
                        ]).annotate({
                          description:
                            'The category of the node, as selected by project contributors.',
                          readOnly: false,
                        }),
                        collection: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                            readOnly: true,
                          }),
                        ),
                        current_user_can_comment: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                            readOnly: true,
                          }),
                        ),
                        current_user_permissions: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                            readOnly: true,
                          }),
                        ),
                        date_created: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The time at which the node was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        ),
                        date_modified: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The description of the node.',
                            readOnly: false,
                          }),
                        ),
                        fork: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not this node represents a fork of another node.',
                            readOnly: true,
                          }),
                        ),
                        forked_date: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        ),
                        node_license: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                            readOnly: false,
                          }),
                        ),
                        preprint: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                            readOnly: true,
                          }),
                        ),
                        public: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                            readOnly: false,
                          }),
                        ),
                        registration: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                            readOnly: true,
                          }),
                        ),
                        tags: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'A list of strings that describe this node, as entered by project contributors.',
                            readOnly: false,
                          }),
                        ),
                        template_from: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The unique ID of the node from which this node was templated, if this node was created from a template.',
                            readOnly: false,
                          }),
                        ),
                        title: Schema.String.annotate({
                          description: 'The title of the node.',
                          readOnly: false,
                        }),
                      }).annotate({
                        description: 'The properties of the node entity.',
                        readOnly: false,
                      }),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The unique identifier of the node entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          html: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: "A link to the node's page on the OSF.",
                              readOnly: true,
                            }),
                          ),
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the canonical API endpoint of this node.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'URLs to alternative representations of the node entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          affiliated_institutions: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of institutions this node is affiliated with.',
                              readOnly: true,
                            }),
                          ),
                          children: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "A link to the list of this node's children (components).",
                              readOnly: true,
                            }),
                          ),
                          citation: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A link to the citation details of this node.',
                              readOnly: true,
                            }),
                          ),
                          comments: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A link to the list of comments on this node.',
                              readOnly: true,
                            }),
                          ),
                          contributors: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A link to the list of contributors on this node.',
                              readOnly: true,
                            }),
                          ),
                          draft_registrations: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                              readOnly: true,
                            }),
                          ),
                          files: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of storage providers that have been enabled on this node.',
                              readOnly: true,
                            }),
                          ),
                          forked_from: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the node which this node was forked from, if this node is a fork.',
                              readOnly: true,
                            }),
                          ),
                          forks: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are forks of this node.',
                              readOnly: true,
                            }),
                          ),
                          identifiers: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                              readOnly: true,
                            }),
                          ),
                          license: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the license that has been applied to this node.',
                              readOnly: true,
                            }),
                          ),
                          linked_nodes: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current node.',
                              readOnly: true,
                            }),
                          ),
                          logs: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of log actions pertaining to this node.',
                              readOnly: true,
                            }),
                          ),
                          node_links: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              readOnly: true,
                            }),
                          ),
                          parent: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                              readOnly: true,
                            }),
                          ),
                          preprints: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of preprints that this node relates to.',
                              readOnly: true,
                            }),
                          ),
                          registrations: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of registrations that have been created from this node.',
                              readOnly: true,
                            }),
                          ),
                          root: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                              readOnly: true,
                            }),
                          ),
                          template_node: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the node that the current node was templated from, if the current node was created from a template.',
                              readOnly: true,
                            }),
                          ),
                          view_only_links: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of view only links that have been created for this node.',
                              readOnly: true,
                            }),
                          ),
                          wikis: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A link to the list of wiki pages for this node.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the node entity.',
                          readOnly: false,
                        }),
                      ),
                      type: Schema.String.annotate({
                        description: 'The type identifier of the node entity (`nodes`).',
                        readOnly: false,
                      }),
                    }).annotate({
                      jsonSchemaExamples: [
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.Struct({
                        active: Schema.Boolean.annotate({
                          description: 'Whether or not the user is an active user.',
                          readOnly: true,
                        }),
                        date_registered: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'The time at which the user registered their account, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                        family_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The family name of the user, used for bibliographic citations.',
                            readOnly: false,
                          }),
                        ),
                        full_name: Schema.String.annotate({
                          description: 'The full name of the user, used for display on the OSF.',
                          readOnly: false,
                        }),
                        given_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The given name of the user, used for bibliographic citations.',
                            readOnly: false,
                          }),
                        ),
                        locale: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The user's locale, e.g. 'en_US'.",
                            readOnly: false,
                          }),
                        ),
                        middle_names: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The middle names of the user, used for bibliographic citations.',
                            readOnly: false,
                          }),
                        ),
                        suffix: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The suffix of the user, used for bibliographic citations.',
                            readOnly: false,
                          }),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The user's timezone, e.g. 'Etc/UTC'.",
                            readOnly: false,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the user entity.',
                        readOnly: false,
                      }),
                      id: Schema.String.annotate({
                        description: 'The unique identifier of the user entity.',
                        readOnly: true,
                      }),
                      links: Schema.Struct({
                        html: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: "A link to the user's profile page on the OSF.",
                            readOnly: true,
                          }),
                        ),
                        profile_image: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: "A link to the user's profile image.",
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'URLs to alternative representations of the user entity.',
                        readOnly: true,
                      }),
                      relationships: Schema.Struct({
                        institutions: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A link to the list of institutions the user is affiliated with.',
                            readOnly: true,
                          }),
                        ),
                        nodes: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A link to the list of nodes the user is a contributor to.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the user entity.',
                        readOnly: true,
                      }),
                      type: Schema.String.annotate({
                        description: 'The type identifier of the user entity (`users`).',
                        readOnly: true,
                      }),
                    }).annotate({
                      jsonSchemaExamples: [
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
