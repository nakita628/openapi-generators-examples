import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const registrationsHandler = new Hono()
  .get(
    '/registrations/',
    describeRoute({
      description:
        "A paginated list of registrations on the OSF to which the user has access.\n\nThe returned registrations are those which are public or which the user has access to view.\n\nNon-registered nodes cannot be accessed through this endpoint (use the [nodes](#Nodes_nodes_list) endpoints instead).\n\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/?filter[title]=open.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
      operationId: 'registrations_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          category: z
                            .enum([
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
                            ])
                            .meta({
                              description: 'The category of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          collection: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_can_comment: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_permissions: z
                            .array(z.string())
                            .meta({
                              description:
                                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_created: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_modified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_registered: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_withdrawn: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description: 'The description of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          embargo_end_date: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          fork: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a fork of another node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_license: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_embargo_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_registration_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_withdrawal: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval for withdrawal from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprint: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          public: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the registration is publicly visible.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          registered_meta: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with supplemental registration questions and responses.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_supplement: z
                            .string()
                            .meta({
                              description:
                                'The title of the registration schema this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tags: z
                            .array(z.string())
                            .meta({
                              description: 'A list of strings that describe the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_from: z
                            .string()
                            .meta({
                              description:
                                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({
                              description: 'The title of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawal_justification: z
                            .string()
                            .meta({
                              description:
                                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawn: z
                            .boolean()
                            .meta({
                              description: 'Whether or not this registration has been withdrawn.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the registration entity.',
                          readOnly: true,
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the registration.',
                          readOnly: true,
                        }),
                      links: z
                        .object({
                          html: z
                            .url()
                            .meta({
                              description: "A link to the registration's page on the OSF.",
                              readOnly: true,
                            })
                            .exactOptional(),
                          self: z
                            .url()
                            .meta({
                              description:
                                'A link to the canonical API endpoint of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to alternative representations of the registrations entity.',
                          readOnly: true,
                        }),
                      relationships: z
                        .object({
                          affiliated_institutions: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of institutions this registration is affiliated with.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          children: z
                            .string()
                            .meta({
                              description:
                                "A link to the list of the registered node's children (components).",
                              readOnly: true,
                            })
                            .exactOptional(),
                          citation: z
                            .string()
                            .meta({
                              description: 'A link to the citation details of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          comments: z
                            .string()
                            .meta({
                              description: 'A link to the list of comments on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          contributors: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of contributors on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          files: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of storage providers that have been enabled on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forks: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are forks of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          identifiers: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          linked_nodes: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          logs: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of log actions pertaining to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          parent: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_by: z
                            .string()
                            .meta({
                              description: 'A link to the user that initiated this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_from: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that this registration was registered from.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_schema: z
                            .string()
                            .meta({
                              description:
                                'A link to the metaschema that this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          root: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          view_only_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of view only links that have been created for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          wikis: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of wiki pages for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the registration entity.',
                          readOnly: true,
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type identifier of the registration entity (`registrations`).',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
                          date_created: '2015-05-21T19:38:55.398000',
                          date_modified: '2016-02-04T20:58:11.042000',
                          date_registered: '2015-06-01T14:47:40.064000',
                          date_withdrawn: null,
                          description:
                            'This investigation seeks to evaluate the impact of badges on the availability and accessibility of open data and materials.',
                          embargo_end_date: null,
                          fork: false,
                          node_license: null,
                          pending_embargo_approval: false,
                          pending_registration_approval: false,
                          pending_withdrawal: false,
                          preprint: false,
                          public: true,
                          registered_meta: {
                            comments: { value: '' },
                            datacompletion: { value: 'No' },
                            looked: { value: 'No' },
                          },
                          registration: true,
                          registration_supplement: 'OSF-Standard Pre-Data Collection Registration',
                          tags: [
                            'badges',
                            'methodology',
                            'signals',
                            'open science',
                            'open data',
                            'open materials',
                          ],
                          title: 'The Effect of Badges on Availability of Data and Materials',
                          withdrawal_justification: null,
                          withdrawn: false,
                        },
                        id: 'ipkea',
                        links: {
                          html: 'https://osf.io/ipkea/',
                          self: 'https://api.osf.io/v2/registrations/ipkea/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/comments/?filter%5Btarget%5D=ipkea',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/logs/',
                                meta: {},
                              },
                            },
                          },
                          registered_by: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/z2u9w/', meta: {} },
                            },
                          },
                          registered_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/rfgdw/', meta: {} },
                            },
                          },
                          registration_schema: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/metaschemas/564d31db8c5e4a7c9694b2c0/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/',
                                meta: {},
                              },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/ipkea/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registrations',
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/registrations/?page=856',
                      meta: { per_page: 10, total: 8559 },
                      next: 'https://api.osf.io/v2/registrations/?page=2',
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
      summary: 'List all registrations',
      tags: ['Registrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/',
    describeRoute({
      description:
        'Retrieve the details of a given registration.\n#### Permissions\nOnly project contributors may retrieve the details of a registration that is embargoed, or has not yet been made public. Attempting to retrieve a private registration for which you are not a contributor will result in a **403 Forbidden** response.\n\nAuthentication is not required to view the details of a public registration, as public registrations give read-only access to everyone.\n#### Registrations\nA registration on the OSF creates a frozen, time-stamped version of a project that cannot be edited or deleted. The *original project* can still be edited, while the registered version cannot.\n\nRegistrations can be made public immediately or embargoed for up to 4 years.\n\n#### Withdrawals\nRegistrations cannot be deleted, but they can be withdrawn. Withdrawing a registration removes the content of the registration but leaves behind basic metadata. A withdrawn registration will display a limited subset of information, namely, title, description, date_created, date_registered, date_withdrawn, registration, withdrawn, withdrawal_justification, and registration supplement. All other fields will be displayed as null. Additionally, the only relationship that remains accesible for a withdrawn registration is the contributors. All other relationships will return a **403 Forbidden** response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'registrations_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z
                  .object({
                    attributes: z
                      .object({
                        category: z
                          .enum([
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
                          ])
                          .meta({
                            description: 'The category of the registered node.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        collection: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_user_can_comment: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_user_permissions: z
                          .array(z.string())
                          .meta({
                            description:
                              'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_created: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_modified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_registered: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which this registration was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_withdrawn: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({
                            description: 'The description of the registered node.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        embargo_end_date: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        fork: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not this registration represents a fork of another node.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        node_license: z
                          .string()
                          .meta({
                            description:
                              'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        pending_embargo_approval: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        pending_registration_approval: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the registration is pending approval from project administrators.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        pending_withdrawal: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the registration is pending approval for withdrawal from project administrators.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        preprint: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        public: z
                          .boolean()
                          .meta({
                            description: 'Whether or not the registration is publicly visible.',
                            readOnly: false,
                          })
                          .exactOptional(),
                        registered_meta: z
                          .string()
                          .meta({
                            description:
                              'A dictionary with supplemental registration questions and responses.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registration: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registration_supplement: z
                          .string()
                          .meta({
                            description:
                              'The title of the registration schema this registration conforms to.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({
                            description: 'A list of strings that describe the registered node.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        template_from: z
                          .string()
                          .meta({
                            description:
                              'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({
                            description: 'The title of the registered node.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        withdrawal_justification: z
                          .string()
                          .meta({
                            description:
                              'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        withdrawn: z
                          .boolean()
                          .meta({
                            description: 'Whether or not this registration has been withdrawn.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the registration entity.',
                        readOnly: true,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the registration.',
                        readOnly: true,
                      }),
                    links: z
                      .object({
                        html: z
                          .url()
                          .meta({
                            description: "A link to the registration's page on the OSF.",
                            readOnly: true,
                          })
                          .exactOptional(),
                        self: z
                          .url()
                          .meta({
                            description:
                              'A link to the canonical API endpoint of this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the registrations entity.',
                        readOnly: true,
                      }),
                    relationships: z
                      .object({
                        affiliated_institutions: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of institutions this registration is affiliated with.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        children: z
                          .string()
                          .meta({
                            description:
                              "A link to the list of the registered node's children (components).",
                            readOnly: true,
                          })
                          .exactOptional(),
                        citation: z
                          .string()
                          .meta({
                            description: 'A link to the citation details of this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        comments: z
                          .string()
                          .meta({
                            description: 'A link to the list of comments on this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        contributors: z
                          .string()
                          .meta({
                            description: 'A link to the list of contributors on this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        files: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of storage providers that have been enabled on this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        forks: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of nodes that are forks of this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        identifiers: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        linked_nodes: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of nodes that are linked to this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        logs: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of log actions pertaining to this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        node_links: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        parent: z
                          .string()
                          .meta({
                            description:
                              'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registered_by: z
                          .string()
                          .meta({
                            description: 'A link to the user that initiated this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registered_from: z
                          .string()
                          .meta({
                            description:
                              'A link to the node that this registration was registered from.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registration_schema: z
                          .string()
                          .meta({
                            description:
                              'A link to the metaschema that this registration conforms to.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        root: z
                          .string()
                          .meta({
                            description:
                              'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        view_only_links: z
                          .string()
                          .meta({
                            description:
                              'A link to the list of view only links that have been created for this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        wikis: z
                          .string()
                          .meta({
                            description: 'A link to the list of wiki pages for this registration.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the registration entity.',
                        readOnly: true,
                      }),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the registration entity (`registrations`).',
                        readOnly: true,
                      }),
                  })
                  .meta({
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a registration',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrations/:registration_id/',
    describeRoute({
      description:
        "Updates a registration's privacy from **private** to **public**.\n\nRegistrations can be updated with either a **PUT** or **PATCH** request. The `public` field is the only field that can be modified on a registration\n\nRegistrations can only be turned from private to public, not vice versa.\n#### Permissions\nOnly project administrators may update a registration.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'registrations_partial_update',
      responses: { '200': { description: 'Created' } },
      summary: 'Update a registration',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    validator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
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
                ])
                .meta({ description: 'The category of the registered node.', readOnly: true })
                .exactOptional(),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_registered: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_withdrawn: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the registered node.', readOnly: true })
                .exactOptional(),
              embargo_end_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                })
                .exactOptional(),
              pending_embargo_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_registration_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_withdrawal: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                })
                .exactOptional(),
              registered_meta: z
                .string()
                .meta({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_supplement: z
                .string()
                .meta({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the registered node.', readOnly: true })
                .exactOptional(),
              withdrawal_justification: z
                .string()
                .meta({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                })
                .exactOptional(),
              withdrawn: z
                .boolean()
                .meta({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the registration entity.', readOnly: true }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_by: z
                .string()
                .meta({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_from: z
                .string()
                .meta({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the registration entity (`registrations`).',
              readOnly: true,
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/children/',
    describeRoute({
      description:
        '\nA paginated list of children of a registration.\n\nThe list consists of the next level child registrations for the given registration. The returned registrations are sorted by their `date_modified`, with the most recently updated child registrations appearing first.\n\nThe list will include child registrations that are public, as well as child registrations that are private, if the authenticated user has permission to view them.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 child registrations. If the given registration has zero child registrations, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the child registration.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/children/?filter[title]=reproducibility.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.\n\nMost fields are string fields and will be filtered using simple substring matching. Public is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting true or false in the query will cause the match to fail.',
      operationId: 'registrations_children_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          category: z
                            .enum([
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
                            ])
                            .meta({
                              description: 'The category of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          collection: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_can_comment: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_permissions: z
                            .array(z.string())
                            .meta({
                              description:
                                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_created: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_modified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_registered: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_withdrawn: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description: 'The description of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          embargo_end_date: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          fork: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a fork of another node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_license: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_embargo_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_registration_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_withdrawal: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval for withdrawal from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprint: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          public: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the registration is publicly visible.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          registered_meta: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with supplemental registration questions and responses.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_supplement: z
                            .string()
                            .meta({
                              description:
                                'The title of the registration schema this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tags: z
                            .array(z.string())
                            .meta({
                              description: 'A list of strings that describe the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_from: z
                            .string()
                            .meta({
                              description:
                                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({
                              description: 'The title of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawal_justification: z
                            .string()
                            .meta({
                              description:
                                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawn: z
                            .boolean()
                            .meta({
                              description: 'Whether or not this registration has been withdrawn.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the registration entity.',
                          readOnly: true,
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the registration.',
                          readOnly: true,
                        }),
                      links: z
                        .object({
                          html: z
                            .url()
                            .meta({
                              description: "A link to the registration's page on the OSF.",
                              readOnly: true,
                            })
                            .exactOptional(),
                          self: z
                            .url()
                            .meta({
                              description:
                                'A link to the canonical API endpoint of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to alternative representations of the registrations entity.',
                          readOnly: true,
                        }),
                      relationships: z
                        .object({
                          affiliated_institutions: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of institutions this registration is affiliated with.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          children: z
                            .string()
                            .meta({
                              description:
                                "A link to the list of the registered node's children (components).",
                              readOnly: true,
                            })
                            .exactOptional(),
                          citation: z
                            .string()
                            .meta({
                              description: 'A link to the citation details of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          comments: z
                            .string()
                            .meta({
                              description: 'A link to the list of comments on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          contributors: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of contributors on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          files: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of storage providers that have been enabled on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forks: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are forks of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          identifiers: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          linked_nodes: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          logs: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of log actions pertaining to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          parent: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_by: z
                            .string()
                            .meta({
                              description: 'A link to the user that initiated this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_from: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that this registration was registered from.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_schema: z
                            .string()
                            .meta({
                              description:
                                'A link to the metaschema that this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          root: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          view_only_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of view only links that have been created for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          wikis: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of wiki pages for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the registration entity.',
                          readOnly: true,
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type identifier of the registration entity (`registrations`).',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
                          date_created: '2016-05-23T12:11:14.853000',
                          date_modified: '2016-05-23T14:22:03.885000',
                          date_registered: '2016-05-23T14:24:25.478000',
                          description: '',
                          embargo_end_date: null,
                          fork: false,
                          node_license: null,
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/node_links/',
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
                            comments: {
                              comments: [],
                              extra: [],
                              value:
                                'Data collection for measurement time T1 is underway, but no data has been collected for T2 (when menstrual cycle information will be assessed). Therefore, data cannot be analysed at the time of preregistration.',
                            },
                            datacompletion: {
                              comments: [],
                              extra: [],
                              value: 'Yes, data collection is underway or complete',
                            },
                            looked: { comments: [], extra: [], value: 'No' },
                          },
                          registration: true,
                          registration_supplement: 'OSF-Standard Pre-Data Collection Registration',
                          tags: [],
                          title: 'Full Project Description',
                          withdrawal_justification: null,
                          withdrawn: false,
                        },
                        id: '4cmnz',
                        links: {
                          html: 'https://osf.io/4cmnz/',
                          self: 'https://api.osf.io/v2/registrations/4cmnz/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/comments/?filter%5Btarget%5D=4cmnz',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/logs/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wucr8/',
                                meta: {},
                              },
                            },
                          },
                          registered_by: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                          registered_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/5wprs/', meta: {} },
                            },
                          },
                          registration_schema: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/metaschemas/564d31db8c5e4a7c9694b2c0/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wucr8/',
                                meta: {},
                              },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registrations',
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
      summary: 'List all child registrations',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/',
    describeRoute({
      description:
        "\nA paginated list of the registration's alternative citation styles\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 citation styles. Each resource in the array is a separate citation styles object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/citations/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.",
      operationId: 'registrations_citations_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        date_parsed: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the citation style was first parsed, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        short_title: z
                          .string()
                          .meta({
                            description: 'The short name for the citation style.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        summary: z
                          .string()
                          .meta({
                            description: 'The summary of the citation style.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        title: z
                          .string()
                          .meta({
                            description: 'The official name of the citation style.',
                            readOnly: true,
                          }),
                      })
                      .meta({
                        description: 'The properties of the citation style entity.',
                        readOnly: true,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The identifier of the citation style, e.g. APA.',
                        readOnly: true,
                      }),
                    links: z
                      .object({})
                      .meta({
                        description:
                          'URLs to alternative representations of the citation style entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the citation style entity (`citation-styles`).',
                        readOnly: true,
                      }),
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
                          date_parsed: '2015-02-16T04:16:25.732000',
                          short_title: 'AMR',
                          summary: null,
                          title: 'Academy of Management Review',
                        },
                        id: 'academy-of-management-review',
                        links: {},
                        type: 'citation-styles',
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
      summary: 'List all citation styles',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    describeRoute({
      description:
        'Retrieves the citation style details for a registration, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the citation style.',
      operationId: 'registrations_citation_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      author: z
                        .string()
                        .meta({
                          description:
                            'The list of bibliographic authors, represented as dictionaries of their given and family names, for the entitiy being cited.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      doi: z
                        .string()
                        .meta({
                          description: 'The DOI for the entity being cited, if one exists.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      publisher: z
                        .string()
                        .meta({
                          description:
                            "The publisher of the entity being cited. For nodes and registrations, the publisher is the 'Open Science Framework'. For preprints, the publisher is the same as the preprint provider.",
                          readOnly: true,
                        })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({
                          description: 'The title of the entity being cited.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The properties of the citation entity.', readOnly: true })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'The identifier of the entity being cited.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the entity that is being cited.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'URLs to alternative representations of the citation entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'The type identifier of the citation entity (either `node-citation`, `preprint-citation`, or `registration-citation`).',
                      readOnly: false,
                    })
                    .exactOptional(),
                }),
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
      summary: 'Retrieve a citation',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string(), citation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/comments/',
    describeRoute({
      description:
        "\nA paginated list of the registration's comments.\n\nThe returned comments are sorted by their creation date, with the most recent comments appearing first.\n#### Permissions\nComments of public registrations are given read-only access to everyone.\n\nIf the comment-level is `private`, only registration contributors have permission to comment.\n\nIf the comment-level is `public`, any logged-in OSF user can comment.\n\nComments of private registrations are only visible to contributors and administrators on the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include comments that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wuerf/comments/?filter[target]=wuerf\n\nComments may be filtered by their `deleted`, `target`, `date_created`, `date_modified`.\n\nMost fields are string fields and will be filtered using simple substring matching. Deleted is a boolean field, and can be filtered using truthy values, such as **true**, **false**, **0** or **1**. Note that quoting `true` or `false` in the query will cause the match to fail.",
      operationId: 'registrations_comments_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          can_edit: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the current user has permission to edit this comment',
                              readOnly: true,
                            })
                            .exactOptional(),
                          content: z
                            .string()
                            .meta({ description: 'The content of the comment.', readOnly: false })
                            .exactOptional(),
                          date_created: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the comment was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_modified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          deleted: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the comment is deleted.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          has_children: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the comment has replies.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          has_report: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the comment the current user reported this as spam.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          is_abuse: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the comment is flagged or confirmed spam.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          is_ham: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not an admin checked the legitimacy of this comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          modified: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the comment has been edited.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          page: z
                            .string()
                            .meta({
                              description:
                                'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the comment entity.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'The identifier of the comment entity.',
                          readOnly: true,
                        }),
                      links: z
                        .object({
                          self: z
                            .url()
                            .meta({
                              description: 'A link to the detail page for the comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'URLs to alternative representations of the comment entity.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      relationships: z
                        .object({
                          node: z
                            .url()
                            .meta({
                              description: 'A relationship to the node the comment is on.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          replies: z
                            .url()
                            .meta({
                              description: 'A relationship to the replies to the comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          reports: z
                            .url()
                            .meta({
                              description:
                                'A relationship to the reports connected to the comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          target: z
                            .url()
                            .meta({
                              description: 'A relationship to the target of the comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          user: z
                            .url()
                            .meta({
                              description: 'A relationship to the user who created the comment.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the comment entity.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description: 'The type identifier of the comment entity (`comments`).',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/',
    describeRoute({
      description:
        'A paginated list of all contributors on this registration.\nThe returned contributors are sorted by their index.\n\nContributors are users who can make changes to the registration or, in the case of private registration, have read access to the registration.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed in the contributors list on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 contributors. Each resource in the array contains the full representation of the contributor. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'registrations_contributors_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          bibliographic: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the contributor will be included in citations for the node. The default value is true.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          index: z
                            .int()
                            .meta({
                              description:
                                'The position of this contributor in the list of project contributors and in project citations.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          permission: z
                            .enum(['read', 'write', 'admin'])
                            .meta({
                              description:
                                "The permission level of the contributor. The default value is 'write'.",
                              readOnly: false,
                            })
                            .exactOptional(),
                          unregistered_contributor: z
                            .string()
                            .meta({
                              description:
                                'The assigned name of the contributor if the contributor has not yet claimed their account.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the contributor entity.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      links: z
                        .object({
                          self: z
                            .url()
                            .meta({
                              description:
                                'A link to the the canonical API endpoint for the contributor.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to alternative representations of the contributor entity.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      relationships: z
                        .object({
                          node: z
                            .string()
                            .meta({
                              description:
                                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                              readOnly: true,
                            }),
                          user: z
                            .string()
                            .meta({
                              description:
                                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                              readOnly: false,
                            }),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                          readOnly: false,
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type identifier of the contributor entity (`contributors`).',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
                                date_registered: '2014-10-22T13:48:22.652000',
                                family_name: 'Anderl',
                                full_name: 'Christine Anderl',
                                given_name: 'Christine',
                                locale: 'de',
                                middle_names: '',
                                suffix: '',
                                timezone: 'America/Los_Angeles',
                              },
                              id: '7xea5',
                              links: {
                                html: 'https://osf.io/7xea5/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/0ddf92ef0f0a7011c21cd07d7940bc32?d=identicon',
                              },
                              relationships: {
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/7xea5/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/7xea5/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/7xea5/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'wucr8-7xea5',
                        links: {
                          self: 'https://api.osf.io/v2/registrations/wucr8/contributors/7xea5/',
                        },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/wucr8/', meta: {} },
                            },
                          },
                          users: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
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
      summary: 'List all contributors',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    describeRoute({
      description:
        'Retrieves the details of a contributor on this registration.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'registrations_contributors_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          bibliographic: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the contributor will be included in citations for the node. The default value is true.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          index: z
                            .int()
                            .meta({
                              description:
                                'The position of this contributor in the list of project contributors and in project citations.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          permission: z
                            .enum(['read', 'write', 'admin'])
                            .meta({
                              description:
                                "The permission level of the contributor. The default value is 'write'.",
                              readOnly: false,
                            })
                            .exactOptional(),
                          unregistered_contributor: z
                            .string()
                            .meta({
                              description:
                                'The assigned name of the contributor if the contributor has not yet claimed their account.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the contributor entity.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description:
                            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      links: z
                        .object({
                          self: z
                            .url()
                            .meta({
                              description:
                                'A link to the the canonical API endpoint for the contributor.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to alternative representations of the contributor entity.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      relationships: z
                        .object({
                          node: z
                            .string()
                            .meta({
                              description:
                                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                              readOnly: true,
                            }),
                          user: z
                            .string()
                            .meta({
                              description:
                                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                              readOnly: false,
                            }),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                          readOnly: false,
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type identifier of the contributor entity (`contributors`).',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
                              date_registered: '2014-10-22T13:48:22.652000',
                              family_name: 'Anderl',
                              full_name: 'Christine Anderl',
                              given_name: 'Christine',
                              locale: 'de',
                              middle_names: '',
                              suffix: '',
                              timezone: 'America/Los_Angeles',
                            },
                            id: '7xea5',
                            links: {
                              html: 'https://osf.io/7xea5/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/0ddf92ef0f0a7011c21cd07d7940bc32?d=identicon',
                            },
                            relationships: {
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/7xea5/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/7xea5/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/7xea5/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: 'wucr8-7xea5',
                      links: {
                        self: 'https://api.osf.io/v2/registrations/wucr8/contributors/7xea5/',
                      },
                      relationships: {
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/wucr8/', meta: {} },
                          },
                        },
                        users: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/',
    describeRoute({
      description:
        'A paginated list of storage providers enabled on the registration\n\nUsers of the OSF may access their data on a [number of cloud-storage services](https://api.osf.io/v2/#storage-providers) that have integrations with the OSF. We call these **providers**. By default, every node has access to the OSF-provided storage but may use as many of the supported providers as desired.\n\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 files. Each resource in the array is a separate file object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nNote: In the OSF filesystem model, providers are treated as folders, but with special properties that distinguish them from regular folders. Every provider folder is considered a root folder, and may not be deleted through the regular file API.',
      operationId: 'registrations_providers_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        checkout: z
                          .string()
                          .meta({
                            description: 'SOON TO BE DEPRECATED, see relationships checkout.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_user_can_comment: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the current user is allowed to post comments.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_version: z
                          .int()
                          .meta({ description: 'Version number of the file.', readOnly: true })
                          .exactOptional(),
                        date_created: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_modified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        delete_allowed: z
                          .boolean()
                          .meta({
                            description: 'Whether or not deletion of the file is allowed.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        extra: z
                          .object({})
                          .meta({
                            description:
                              'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        guid: z
                          .string()
                          .meta({
                            description:
                              'Global unique identifier (GUID) for this file (if one has been assigned).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        kind: z
                          .string()
                          .meta({
                            description: 'The kind of files object it is (`file` or `folder`).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        last_touched: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        materialized_path: z
                          .string()
                          .meta({
                            description:
                              'Unix-style path to the file relative to the provider root.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the file', readOnly: false })
                          .exactOptional(),
                        path: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier for this file entity for this project and storage provider.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        provider: z
                          .string()
                          .meta({
                            description: 'The id of the file provider (e.g., `osfstorage`)',
                            readOnly: true,
                          })
                          .exactOptional(),
                        size: z
                          .int()
                          .meta({ description: 'Size of the file in bytes.', readOnly: true })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({
                            description:
                              'A list of strings that describe this file, as entered by project contributors.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The properties of the file entity.', readOnly: false })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'The identifier of the file entity.', readOnly: true })
                      .exactOptional(),
                    links: z
                      .object({
                        delete: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file deletions.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        download: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file downloads.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        info: z
                          .url()
                          .meta({
                            description:
                              "A link to the page to view a file's information or a folder's contents.",
                            readOnly: true,
                          })
                          .exactOptional(),
                        move: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file moves.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        new_folder: z
                          .url()
                          .meta({
                            description:
                              'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        upload: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file uploads.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Links to alternative representations of the file entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        checkout: z
                          .url()
                          .meta({
                            description: 'A link to the user who checked out the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        comments: z
                          .url()
                          .meta({
                            description: 'A link to the comments on the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        node: z
                          .url()
                          .meta({
                            description: 'A link to the node the file is on.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        versions: z
                          .url()
                          .meta({
                            description: 'A link to the versions of the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'The type identifier of the file entity (`files`).',
                        readOnly: true,
                      })
                      .exactOptional(),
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    describeRoute({
      description:
        "List of all the registration's files/folders for a given storage provider.\n\n#### Returns\n\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of files. Each resource in the array is a separate file object and contains the full representation of the file.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Filtering\n\nYou can optionally request that the response only include files that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/files/osfstorage/?filter[kind]=file\n\nFiles may be filtered by `id`, `name`, `node`, `kind`, `path`, `provider`, `size`, and `last_touched`.",
      operationId: 'registrations_files_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        checkout: z
                          .string()
                          .meta({
                            description: 'SOON TO BE DEPRECATED, see relationships checkout.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_user_can_comment: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not the current user is allowed to post comments.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        current_version: z
                          .int()
                          .meta({ description: 'Version number of the file.', readOnly: true })
                          .exactOptional(),
                        date_created: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        date_modified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        delete_allowed: z
                          .boolean()
                          .meta({
                            description: 'Whether or not deletion of the file is allowed.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        extra: z
                          .object({})
                          .meta({
                            description:
                              'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        guid: z
                          .string()
                          .meta({
                            description:
                              'Global unique identifier (GUID) for this file (if one has been assigned).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        kind: z
                          .string()
                          .meta({
                            description: 'The kind of files object it is (`file` or `folder`).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        last_touched: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        materialized_path: z
                          .string()
                          .meta({
                            description:
                              'Unix-style path to the file relative to the provider root.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the file', readOnly: false })
                          .exactOptional(),
                        path: z
                          .string()
                          .meta({
                            description:
                              'The unique identifier for this file entity for this project and storage provider.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        provider: z
                          .string()
                          .meta({
                            description: 'The id of the file provider (e.g., `osfstorage`)',
                            readOnly: true,
                          })
                          .exactOptional(),
                        size: z
                          .int()
                          .meta({ description: 'Size of the file in bytes.', readOnly: true })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({
                            description:
                              'A list of strings that describe this file, as entered by project contributors.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The properties of the file entity.', readOnly: false })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'The identifier of the file entity.', readOnly: true })
                      .exactOptional(),
                    links: z
                      .object({
                        delete: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file deletions.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        download: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file downloads.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        info: z
                          .url()
                          .meta({
                            description:
                              "A link to the page to view a file's information or a folder's contents.",
                            readOnly: true,
                          })
                          .exactOptional(),
                        move: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file moves.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        new_folder: z
                          .url()
                          .meta({
                            description:
                              'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                            readOnly: true,
                          })
                          .exactOptional(),
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        upload: z
                          .url()
                          .meta({
                            description: 'The Waterbutler API route for file uploads.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Links to alternative representations of the file entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        checkout: z
                          .url()
                          .meta({
                            description: 'A link to the user who checked out the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        comments: z
                          .url()
                          .meta({
                            description: 'A link to the comments on the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        node: z
                          .url()
                          .meta({
                            description: 'A link to the node the file is on.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        versions: z
                          .url()
                          .meta({
                            description: 'A link to the versions of the file.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Links to other entities or entity collections that have a relationship to the file entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'The type identifier of the file entity (`files`).',
                        readOnly: true,
                      })
                      .exactOptional(),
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
      summary: 'List all files',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    describeRoute({
      description:
        'Retrieves the details of a registration file for the given storage provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested registration file object, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'registrations_files_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      checkout: z
                        .string()
                        .meta({
                          description: 'SOON TO BE DEPRECATED, see relationships checkout.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      current_user_can_comment: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the current user is allowed to post comments.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      current_version: z
                        .int()
                        .meta({ description: 'Version number of the file.', readOnly: true })
                        .exactOptional(),
                      date_created: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The time at which the file was created, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      date_modified: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      delete_allowed: z
                        .boolean()
                        .meta({
                          description: 'Whether or not deletion of the file is allowed.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      extra: z
                        .object({})
                        .meta({
                          description:
                            'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      guid: z
                        .string()
                        .meta({
                          description:
                            'Global unique identifier (GUID) for this file (if one has been assigned).',
                          readOnly: true,
                        })
                        .exactOptional(),
                      kind: z
                        .string()
                        .meta({
                          description: 'The kind of files object it is (`file` or `folder`).',
                          readOnly: true,
                        })
                        .exactOptional(),
                      last_touched: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                          readOnly: true,
                        })
                        .exactOptional(),
                      materialized_path: z
                        .string()
                        .meta({
                          description: 'Unix-style path to the file relative to the provider root.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Name of the file', readOnly: false })
                        .exactOptional(),
                      path: z
                        .string()
                        .meta({
                          description:
                            'The unique identifier for this file entity for this project and storage provider.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      provider: z
                        .string()
                        .meta({
                          description: 'The id of the file provider (e.g., `osfstorage`)',
                          readOnly: true,
                        })
                        .exactOptional(),
                      size: z
                        .int()
                        .meta({ description: 'Size of the file in bytes.', readOnly: true })
                        .exactOptional(),
                      tags: z
                        .array(z.string())
                        .meta({
                          description:
                            'A list of strings that describe this file, as entered by project contributors.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The properties of the file entity.', readOnly: false })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'The identifier of the file entity.', readOnly: true })
                    .exactOptional(),
                  links: z
                    .object({
                      delete: z
                        .url()
                        .meta({
                          description: 'The Waterbutler API route for file deletions.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      download: z
                        .url()
                        .meta({
                          description: 'The Waterbutler API route for file downloads.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      info: z
                        .url()
                        .meta({
                          description:
                            "A link to the page to view a file's information or a folder's contents.",
                          readOnly: true,
                        })
                        .exactOptional(),
                      move: z
                        .url()
                        .meta({
                          description: 'The Waterbutler API route for file moves.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      new_folder: z
                        .url()
                        .meta({
                          description:
                            'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                          readOnly: true,
                        })
                        .exactOptional(),
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for the file.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      upload: z
                        .url()
                        .meta({
                          description: 'The Waterbutler API route for file uploads.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Links to alternative representations of the file entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  relationships: z
                    .object({
                      checkout: z
                        .url()
                        .meta({
                          description: 'A link to the user who checked out the file.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      comments: z
                        .url()
                        .meta({
                          description: 'A link to the comments on the file.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      node: z
                        .url()
                        .meta({ description: 'A link to the node the file is on.', readOnly: true })
                        .exactOptional(),
                      versions: z
                        .url()
                        .meta({
                          description: 'A link to the versions of the file.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Links to other entities or entity collections that have a relationship to the file entity.',
                      readOnly: true,
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description: 'The type identifier of the file entity (`files`).',
                      readOnly: true,
                    })
                    .exactOptional(),
                }),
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
      tags: ['Registrations'],
    }),
    validator(
      'param',
      z.object({ registration_id: z.string(), provider: z.string(), path: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/forks/',
    describeRoute({
      description:
        "\nA paginated list of the registration’s forks\n\nThe returned forks are sorted by their `forked_date`, with the most recent forks appearing first.\n\nForking a registration creates a copy of an existing registration and all of its contents.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 forks. If the current registration has no fork, the `data` key will contain an empty array. Each resource in the array is a separate registration object and contains the full representation of the registration's fork.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
      operationId: 'registrations_forks_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          category: z
                            .enum([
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
                            ])
                            .meta({
                              description: 'The category of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          collection: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_can_comment: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_permissions: z
                            .array(z.string())
                            .meta({
                              description:
                                'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_created: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_modified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_registered: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_withdrawn: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({
                              description: 'The description of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          embargo_end_date: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          fork: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this registration represents a fork of another node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_license: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_embargo_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_registration_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pending_withdrawal: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the registration is pending approval for withdrawal from project administrators.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprint: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          public: z
                            .boolean()
                            .meta({
                              description: 'Whether or not the registration is publicly visible.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          registered_meta: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with supplemental registration questions and responses.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_supplement: z
                            .string()
                            .meta({
                              description:
                                'The title of the registration schema this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tags: z
                            .array(z.string())
                            .meta({
                              description: 'A list of strings that describe the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_from: z
                            .string()
                            .meta({
                              description:
                                'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({
                              description: 'The title of the registered node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawal_justification: z
                            .string()
                            .meta({
                              description:
                                'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          withdrawn: z
                            .boolean()
                            .meta({
                              description: 'Whether or not this registration has been withdrawn.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'The properties of the registration entity.',
                          readOnly: true,
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the registration.',
                          readOnly: true,
                        }),
                      links: z
                        .object({
                          html: z
                            .url()
                            .meta({
                              description: "A link to the registration's page on the OSF.",
                              readOnly: true,
                            })
                            .exactOptional(),
                          self: z
                            .url()
                            .meta({
                              description:
                                'A link to the canonical API endpoint of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to alternative representations of the registrations entity.',
                          readOnly: true,
                        }),
                      relationships: z
                        .object({
                          affiliated_institutions: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of institutions this registration is affiliated with.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          children: z
                            .string()
                            .meta({
                              description:
                                "A link to the list of the registered node's children (components).",
                              readOnly: true,
                            })
                            .exactOptional(),
                          citation: z
                            .string()
                            .meta({
                              description: 'A link to the citation details of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          comments: z
                            .string()
                            .meta({
                              description: 'A link to the list of comments on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          contributors: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of contributors on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          files: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of storage providers that have been enabled on this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forks: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are forks of this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          identifiers: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          linked_nodes: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          logs: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of log actions pertaining to this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          parent: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_by: z
                            .string()
                            .meta({
                              description: 'A link to the user that initiated this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registered_from: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that this registration was registered from.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registration_schema: z
                            .string()
                            .meta({
                              description:
                                'A link to the metaschema that this registration conforms to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          root: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          view_only_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of view only links that have been created for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          wikis: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of wiki pages for this registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the registration entity.',
                          readOnly: true,
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type identifier of the registration entity (`registrations`).',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
                          date_created: '2016-05-23T12:11:14.853000',
                          date_modified: '2016-05-23T14:22:03.885000',
                          date_registered: '2016-05-23T14:24:25.478000',
                          description: '',
                          embargo_end_date: null,
                          fork: false,
                          node_license: null,
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/node_links/',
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
                            comments: {
                              comments: [],
                              extra: [],
                              value:
                                'Data collection for measurement time T1 is underway, but no data has been collected for T2 (when menstrual cycle information will be assessed). Therefore, data cannot be analysed at the time of preregistration.',
                            },
                            datacompletion: {
                              comments: [],
                              extra: [],
                              value: 'Yes, data collection is underway or complete',
                            },
                            looked: { comments: [], extra: [], value: 'No' },
                          },
                          registration: true,
                          registration_supplement: 'OSF-Standard Pre-Data Collection Registration',
                          tags: [],
                          title: 'Full Project Description',
                          withdrawal_justification: null,
                          withdrawn: false,
                        },
                        id: '4cmnz',
                        links: {
                          html: 'https://osf.io/4cmnz/',
                          self: 'https://api.osf.io/v2/registrations/4cmnz/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/comments/?filter%5Btarget%5D=4cmnz',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/logs/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wucr8/',
                                meta: {},
                              },
                            },
                          },
                          registered_by: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                          registered_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/5wprs/', meta: {} },
                            },
                          },
                          registration_schema: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/metaschemas/564d31db8c5e4a7c9694b2c0/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wucr8/',
                                meta: {},
                              },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registrations',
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
      summary: 'List all forks',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrations/:registration_id/forks/',
    describeRoute({
      description:
        "Creates a fork of the given registration.\n\nForking a project creates a copy of an existing registration and all of its contents. The fork always points back to the original registration, forming a network of registrations.\n\nYou might use a fork to copy another's work to build on and extend. For example, a professor may create an OSF project of materials for individual student use. Each student forks the project to have his or her own copy of the materials to start his/her own work.\n\nWhen creating a fork, your fork will only contain public components of the current registration and components for which you are a contributor. Private components that you do not have access to will not be forked.\n#### Required\nThere are no required attributes when creating a fork, as all of the forked registration's attributes will be copied from the current registration.\n\nThe `title` field is optional, with the default title being \"Fork of \" prepended to the current registration's title.\n#### Returns\nReturns a JSON object with a `data` key containing the complete representation of the forked registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'registrations_forks_create',
      responses: { '201': { description: 'Created' } },
      summary: 'Create a fork',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    validator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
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
                ])
                .meta({ description: 'The category of the registered node.', readOnly: true })
                .exactOptional(),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_registered: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_withdrawn: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the registered node.', readOnly: true })
                .exactOptional(),
              embargo_end_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                })
                .exactOptional(),
              pending_embargo_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_registration_approval: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              pending_withdrawal: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                })
                .exactOptional(),
              registered_meta: z
                .string()
                .meta({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_supplement: z
                .string()
                .meta({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the registered node.', readOnly: true })
                .exactOptional(),
              withdrawal_justification: z
                .string()
                .meta({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                })
                .exactOptional(),
              withdrawn: z
                .boolean()
                .meta({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the registration entity.', readOnly: true }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the registration.', readOnly: true }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_by: z
                .string()
                .meta({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registered_from: z
                .string()
                .meta({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the registration entity (`registrations`).',
              readOnly: true,
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    describeRoute({
      description:
        "A paginated list of the registration's identifiers.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of identifiers. Each resource in the array is a separate identifier object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\n\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/identifiers/?filter[category]=ark\n\nIdentifiers may be filtered by their `category` e.g `ark` or `doi`.",
      operationId: 'registrations_identifiers_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        category: z
                          .enum(['ark', 'doi'])
                          .meta({ description: 'The category of the identifier', readOnly: true })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The identifier value itself', readOnly: true })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the identifier entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The identifier of the identifier entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the identifier.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the identifier entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        referent: z
                          .url()
                          .meta({
                            description: 'A relationship to the node the identifier refers to.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the identifier entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the identifier entity (`identifiers`).',
                        readOnly: true,
                      })
                      .exactOptional(),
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/institutions/',
    describeRoute({
      description:
        'A paginated list of institutions affiliated with the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 affiliated institutions. Each resource in the array is a separate institution object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'registrations_institutions_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        auth_url: z
                          .string()
                          .meta({
                            description: 'Url used to authenticate institution specific login.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({ description: 'Description of the institution.', readOnly: true })
                          .exactOptional(),
                        logo_path: z
                          .string()
                          .meta({
                            description: 'Static path to the institution specific logo.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Full name of the institution.', readOnly: true })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the institution entity.',
                        readOnly: false,
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'The identifier of the institution entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    links: z
                      .object({
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the institution.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to alternative representations of the institutions entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        nodes: z
                          .url()
                          .meta({
                            description:
                              'A relationship to the nodes affiliated with the institution.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        registrations: z
                          .url()
                          .meta({
                            description:
                              'A relationship to the registrations affiliated with the institution.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        users: z
                          .url()
                          .meta({
                            description:
                              'A relationship to the users affiliated with the institution.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the institution entity.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type identifier of the institution entity (`institutions`).',
                        readOnly: true,
                      })
                      .exactOptional(),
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    describeRoute({
      description:
        'List of all nodes linked to the registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/linked_nodes/?filter[title]=reproducibility/?filter[title]=reproducibility.\n\nNodes may be filtered by their `title`, `category`, `description`, `public`, `registration`, or `tags`. `title`, `description`, and `category` are string fields and will be filteres using simple substring matching. `public`, `registration` are boolean and can be filtered using truthy values, such as `true`, `false`, `0`, `1`. `tags` is an array of simple strings.',
      operationId: 'registrations_linked_nodes_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          category: z
                            .enum([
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
                            ])
                            .meta({
                              description:
                                'The category of the node, as selected by project contributors.',
                              readOnly: false,
                            }),
                          collection: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_can_comment: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          current_user_permissions: z
                            .array(z.string())
                            .meta({
                              description:
                                'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_created: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the node was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          date_modified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({ description: 'The description of the node.', readOnly: false })
                            .exactOptional(),
                          fork: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not this node represents a fork of another node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forked_date: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_license: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                              readOnly: false,
                            })
                            .exactOptional(),
                          preprint: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          public: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          registration: z
                            .boolean()
                            .meta({
                              description:
                                'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tags: z
                            .array(z.string())
                            .meta({
                              description:
                                'A list of strings that describe this node, as entered by project contributors.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          template_from: z
                            .string()
                            .meta({
                              description:
                                'The unique ID of the node from which this node was templated, if this node was created from a template.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          title: z
                            .string()
                            .meta({ description: 'The title of the node.', readOnly: false }),
                        })
                        .meta({
                          description: 'The properties of the node entity.',
                          readOnly: false,
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the node entity.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      links: z
                        .object({
                          html: z
                            .url()
                            .meta({
                              description: "A link to the node's page on the OSF.",
                              readOnly: true,
                            })
                            .exactOptional(),
                          self: z
                            .url()
                            .meta({
                              description: 'A link to the canonical API endpoint of this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'URLs to alternative representations of the node entity.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      relationships: z
                        .object({
                          affiliated_institutions: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of institutions this node is affiliated with.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          children: z
                            .string()
                            .meta({
                              description:
                                "A link to the list of this node's children (components).",
                              readOnly: true,
                            })
                            .exactOptional(),
                          citation: z
                            .string()
                            .meta({
                              description: 'A link to the citation details of this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          comments: z
                            .string()
                            .meta({
                              description: 'A link to the list of comments on this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          contributors: z
                            .string()
                            .meta({
                              description: 'A link to the list of contributors on this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          draft_registrations: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          files: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of storage providers that have been enabled on this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forked_from: z
                            .string()
                            .meta({
                              description:
                                'A link to the node which this node was forked from, if this node is a fork.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forks: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are forks of this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          identifiers: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                              readOnly: true,
                            })
                            .exactOptional(),
                          license: z
                            .string()
                            .meta({
                              description:
                                'A link to the license that has been applied to this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          linked_nodes: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to the current node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          logs: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of log actions pertaining to this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          parent: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprints: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of preprints that this node relates to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          registrations: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of registrations that have been created from this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          root: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_node: z
                            .string()
                            .meta({
                              description:
                                'A link to the node that the current node was templated from, if the current node was created from a template.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          view_only_links: z
                            .string()
                            .meta({
                              description:
                                'A link to the list of view only links that have been created for this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          wikis: z
                            .string()
                            .meta({
                              description: 'A link to the list of wiki pages for this node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the node entity.',
                          readOnly: false,
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description: 'The type identifier of the node entity (`nodes`).',
                          readOnly: false,
                        }),
                    })
                    .meta({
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/logs/',
    describeRoute({
      description:
        "A paginated list of the registration's logs.\n\nThe returned logs are sorted by their `date`, with the most recents logs appearing first.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 logs. Each resource in the array is a separate logs object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include logs that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wucr8/logs/?filter[action]=made_private.\n\nLogs may be filtered by their `action`, and `date`.",
      operationId: 'registrations_logs_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z
                    .object({
                      attributes: z
                        .object({
                          action: z
                            .string()
                            .meta({
                              description:
                                'The type of action performed on the OSF. See actions section for full list of possible actions.',
                              readOnly: true,
                            }),
                          date: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          params: z
                            .object({
                              addon: z
                                .string()
                                .meta({
                                  description: 'The addon associated with the connected node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              anonymous_link: z
                                .boolean()
                                .meta({
                                  description:
                                    'The view only link added to the node was anonymous.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              bucket: z
                                .string()
                                .meta({
                                  description:
                                    'The Amazon s3 bucket connected to the connected node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              citation_name: z
                                .string()
                                .meta({
                                  description:
                                    'Name of citation associated with the connected node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              contributors: z
                                .string()
                                .meta({
                                  description:
                                    'List of contributors on the connected node involved in the action represented by this node log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              data_set: z
                                .string()
                                .meta({
                                  description: 'The dataset associated with the connected node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              destination: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              figshare_title: z
                                .string()
                                .meta({
                                  description:
                                    'Title of the fighshare project associated with this node log',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              file: z
                                .string()
                                .meta({
                                  description:
                                    'Dictionary with information about the file involved with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              filename: z
                                .string()
                                .meta({
                                  description: 'Filename for the file associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              folder: z
                                .string()
                                .meta({
                                  description: 'Folder associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              folder_name: z
                                .string()
                                .meta({
                                  description: 'Name of the folder associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              forward_url: z
                                .string()
                                .meta({
                                  description: 'URL that the connected node forwards to.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              github_repo: z
                                .string()
                                .meta({
                                  description:
                                    'The github repository involved with the action represented by this node log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              github_user: z
                                .string()
                                .meta({
                                  description:
                                    'The github user involved with the action represented by this node log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              identifiers: z
                                .string()
                                .meta({
                                  description:
                                    'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              institution: z
                                .string()
                                .meta({
                                  description:
                                    'Dictionary containing the ID and Name of the institution associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              kind: z
                                .string()
                                .meta({
                                  description: 'Kind of the object associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              license: z
                                .string()
                                .meta({
                                  description: 'License for the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              old_page: z
                                .string()
                                .meta({
                                  description:
                                    'Old name of wiki page for a wiki rename log action.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              page: z
                                .string()
                                .meta({
                                  description: 'Current name of wiki page for rename log action.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              page_id: z
                                .string()
                                .meta({
                                  description:
                                    'Primary key of the wiki page associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              params_node: z
                                .string()
                                .meta({
                                  description: 'Node that is refered to in the params of the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              params_project: z
                                .string()
                                .meta({
                                  description:
                                    'Project that is refered to in the params of the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              path: z
                                .string()
                                .meta({
                                  description: 'Path for a file associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              pointer: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary with information about the node that is linked to the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              preprint: z
                                .string()
                                .meta({
                                  description: 'Preprint related to the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              preprint_provider: z
                                .string()
                                .meta({
                                  description: 'Preprint provider for the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              previous_institution: z
                                .string()
                                .meta({
                                  description:
                                    'If a primary institution for the associated node is changed, this will show the previous institution.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              source: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              study: z
                                .string()
                                .meta({
                                  description: 'Dataverse study linked to the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              tag: z
                                .string()
                                .meta({
                                  description: 'Tag associated with the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              tags: z
                                .string()
                                .meta({
                                  description: 'Tags associated with the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              target: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              template_node: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary containing information about the node that was used as a template for the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              title_new: z
                                .string()
                                .meta({
                                  description: 'The new title for the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              title_original: z
                                .string()
                                .meta({
                                  description: 'The original title for the associated node',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              updated_fields: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary containing all of the fields updated on the associated node.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              urls: z
                                .string()
                                .meta({
                                  description:
                                    'Links to access information about the file associated with this log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({
                                  description: 'Version of the wiki page associated with this log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                              wiki: z
                                .string()
                                .meta({
                                  description:
                                    'A dictionary with information about the wiki page associated with the log.',
                                  readOnly: true,
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'The type of action performed on the OSF. See description for full list of possible actions.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The properties of the log.', readOnly: true }),
                      id: z
                        .string()
                        .meta({ description: 'The identifier of the log.', readOnly: true }),
                      links: z
                        .object({
                          self: z
                            .url()
                            .meta({
                              description: 'A link to the detail page for the log.',
                              readOnly: true,
                            }),
                        })
                        .meta({
                          description: 'URLs to alternative representations of the log entity.',
                          readOnly: true,
                        }),
                      relationships: z
                        .object({
                          linked_node: z
                            .string()
                            .meta({
                              description: 'A relationship to the node linked to this log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          node: z
                            .string()
                            .meta({
                              description: 'A relationship to the node associated with this log.',
                              readOnly: true,
                            }),
                          original_node: z
                            .string()
                            .meta({
                              description:
                                'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_node: z
                            .string()
                            .meta({
                              description:
                                'A relationship to the node used as a template for this log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          user: z
                            .string()
                            .meta({
                              description:
                                'A relationship to the user who performed the log action.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'URLs to other entities or entity collections that have a relationship to the log.',
                          readOnly: true,
                        }),
                      type: z
                        .string()
                        .meta({
                          description: 'The type identifier of the log (`logs`)',
                          readOnly: true,
                        }),
                    })
                    .meta({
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
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          action: 'osf_storage_file_updated',
                          date: '2016-05-23T14:22:20.142000',
                          params: {
                            contributors: [],
                            params_node: {
                              id: '7eshv',
                              title: 'Full Questionnaire [in original language]',
                            },
                            params_project: { id: '5wprs', title: 'Full Project Description' },
                            path: '/StudyMaterials_UEH1.pdf',
                            preprint_provider: null,
                            urls: {
                              download:
                                '/project/7eshv/files/osfstorage/5742f41c6c613b01de5b15dd/?action=download',
                              view: '/project/7eshv/files/osfstorage/5742f41c6c613b01de5b15dd/',
                            },
                          },
                        },
                        id: '57431299594d9001ead7174f',
                        links: { self: 'https://api.osf.io/v2/logs/57431299594d9001ead7174f/' },
                        relationships: {
                          node: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/n32tp/',
                                meta: {},
                              },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/7eshv/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                      {
                        attributes: {
                          action: 'project_created',
                          date: '2016-05-23T12:13:58.371000',
                          params: {
                            contributors: [],
                            params_node: {
                              id: '7eshv',
                              title: 'Full Questionnaire [in original language]',
                            },
                            params_project: null,
                            preprint_provider: null,
                          },
                        },
                        id: '57431299594d9001ead7174d',
                        links: { self: 'https://api.osf.io/v2/logs/57431299594d9001ead7174d/' },
                        relationships: {
                          node: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/n32tp/',
                                meta: {},
                              },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/7eshv/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                      {
                        attributes: {
                          action: 'project_created',
                          date: '2016-05-23T12:11:14.853000',
                          params: {
                            contributors: [],
                            params_node: { id: '5wprs', title: 'Full Project Description' },
                            params_project: null,
                            preprint_provider: null,
                          },
                        },
                        id: '57431299594d9001ead71746',
                        links: { self: 'https://api.osf.io/v2/logs/57431299594d9001ead71746/' },
                        relationships: {
                          node: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/4cmnz/',
                                meta: {},
                              },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/5wprs/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                      {
                        attributes: {
                          action: 'project_created',
                          date: '2016-05-23T12:10:48.868000',
                          params: {
                            contributors: [],
                            params_node: {
                              id: '6gbkh',
                              title:
                                'Investigating fluctuations in cooperative preferences across the natural female menstrual cycle in a within-subjects-design',
                            },
                            params_project: null,
                            preprint_provider: null,
                          },
                        },
                        id: '57431299594d9001ead71742',
                        links: { self: 'https://api.osf.io/v2/logs/57431299594d9001ead71742/' },
                        relationships: {
                          node: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wucr8/',
                                meta: {},
                              },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/6gbkh/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/7xea5/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 5 },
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
      summary: 'List all logs',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    describeRoute({
      description:
        "A paginated list of view only links created for this registration.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 view only links. Each resource in the array is a view only link object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.\n\n#### Filtering\n\nYou can optionally request that the response only include view only links that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/registrations/wu3a4/view_only_links/?filter[anonymous]=true.\n\nView Only Links may be filtered based on their `name`, `anonymous` and `date_created` fields. Possible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
      operationId: 'registrations_view_only_links_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        anonymous: z
                          .boolean()
                          .default(true)
                          .meta({
                            description:
                              'Whether or not the view only link has anonymized contributors',
                            readOnly: false,
                          })
                          .exactOptional(),
                        date_created: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The time at which the view only link was created, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        key: z
                          .string()
                          .meta({ description: 'The view only key', readOnly: true })
                          .exactOptional(),
                        name: z
                          .string()
                          .default('Shared project link')
                          .meta({ description: 'The name of the view only link', readOnly: false })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The properties of the view only link entity.',
                        readOnly: true,
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the view only link.',
                        readOnly: true,
                      }),
                    relationships: z
                      .object({
                        creator: z
                          .string()
                          .meta({
                            description:
                              'A relationship to the user who created this view only link.',
                            readOnly: true,
                          }),
                        nodes: z
                          .url()
                          .meta({
                            description:
                              'A relationship to the nodes which this view only link gives read-only access to.',
                            readOnly: false,
                          }),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the view only link entity.',
                        readOnly: true,
                      }),
                    type: z
                      .string()
                      .meta({
                        description:
                          "The type identifier of the view only link ('view-only-links').",
                        readOnly: true,
                      }),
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
      summary: 'List all view only links',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    describeRoute({
      description:
        'Retrieves the details of a view only link created from this registration.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Permissions\n\nView only links on a registration, public or private, are readable and writeable only by users that are administrators on the registration.',
      operationId: 'registrations_view_only_links_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.object({
                  attributes: z
                    .object({
                      anonymous: z
                        .boolean()
                        .default(true)
                        .meta({
                          description:
                            'Whether or not the view only link has anonymized contributors',
                          readOnly: false,
                        })
                        .exactOptional(),
                      date_created: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The time at which the view only link was created, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      key: z
                        .string()
                        .meta({ description: 'The view only key', readOnly: true })
                        .exactOptional(),
                      name: z
                        .string()
                        .default('Shared project link')
                        .meta({ description: 'The name of the view only link', readOnly: false })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The properties of the view only link entity.',
                      readOnly: true,
                    }),
                  id: z
                    .string()
                    .meta({
                      description: 'The unique identifier of the view only link.',
                      readOnly: true,
                    }),
                  relationships: z
                    .object({
                      creator: z
                        .string()
                        .meta({
                          description:
                            'A relationship to the user who created this view only link.',
                          readOnly: true,
                        }),
                      nodes: z
                        .url()
                        .meta({
                          description:
                            'A relationship to the nodes which this view only link gives read-only access to.',
                          readOnly: false,
                        }),
                    })
                    .meta({
                      description:
                        'URLs to other entities or entity collections that have a relationship to the view only link entity.',
                      readOnly: true,
                    }),
                  type: z
                    .string()
                    .meta({
                      description: "The type identifier of the view only link ('view-only-links').",
                      readOnly: true,
                    }),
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
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string(), link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/wikis/',
    describeRoute({
      description:
        "A paginated list of the registration's wiki pages\n#### Returns\nA list of all registration's current wiki page versions ordered by their date_modified. Each resource contains the full representation of the wiki, meaning additional requests to an individual wiki's detail view are not necessary.\n\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n#### Filtering\nWiki pages can be filtered based on their `name` and `date_modified` fields.\n+ `filter[name]=<Str>` -- filter wiki pages by name\n+ `filter[date_modified][comparison_operator]=YYYY-MM-DDTH:M:S` -- filter wiki pages based on date modified.\n\nPossible comparison operators include 'gt' (greater than), 'gte'(greater than or equal to), 'lt' (less than) and 'lte' (less than or equal to). The date must be in the format YYYY-MM-DD and the time is optional.",
      operationId: 'registrations_wikis_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                z.array(
                  z.object({
                    attributes: z
                      .object({
                        content_type: z
                          .string()
                          .meta({
                            description: 'Content type of the wiki (`text/markdown`).',
                            readOnly: true,
                          }),
                        current_user_can_comment: z
                          .string()
                          .meta({
                            description:
                              'Whether the current user is allowed to post comments on this wiki.',
                            readOnly: true,
                          }),
                        date_modified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time at which the wiki was last modified, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                        extra: z
                          .string()
                          .meta({
                            description:
                              'A dictionary containing additional metadata about this wiki, including version information.',
                            readOnly: true,
                          }),
                        kind: z
                          .string()
                          .meta({ description: 'The type of object.', readOnly: true }),
                        materialized_path: z
                          .string()
                          .meta({
                            description: 'Materialized path to the wiki object.',
                            readOnly: true,
                          }),
                        name: z
                          .string()
                          .meta({
                            description: 'The name/title of the wiki page.',
                            readOnly: true,
                          }),
                        path: z
                          .string()
                          .meta({ description: 'Path to the wiki object.', readOnly: true }),
                        size: z.string().meta({ description: 'Size of the wiki.', readOnly: true }),
                      })
                      .meta({ description: 'The properties of the wiki.', readOnly: false })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'The identifier of the wiki.', readOnly: true })
                      .exactOptional(),
                    links: z
                      .object({
                        download: z
                          .url()
                          .meta({
                            description: 'The URL to download the content of the wiki.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        info: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the wiki.',
                            readOnly: true,
                          })
                          .exactOptional(),
                        self: z
                          .url()
                          .meta({
                            description: 'A link to the detail page for the wiki.',
                            readOnly: true,
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'URLs to alternative representations of the wiki.',
                        readOnly: true,
                      })
                      .exactOptional(),
                    relationships: z
                      .object({
                        comments: z
                          .string()
                          .meta({
                            description: 'A relationship to the comments related to this wiki.',
                            readOnly: false,
                          }),
                        node: z
                          .string()
                          .meta({
                            description: 'A relationship to the associated node.',
                            readOnly: false,
                          }),
                        user: z
                          .string()
                          .meta({
                            description: 'A relationship to the user associated with this wiki.',
                            readOnly: false,
                          }),
                      })
                      .meta({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the wiki.',
                        readOnly: false,
                      }),
                    type: z
                      .string()
                      .meta({
                        description: 'The type identifier of the wiki (`wikis`).',
                        readOnly: false,
                      }),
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
                          current_user_can_comment: false,
                          date_modified: '2015-02-11T21:16:50.918000',
                          extra: { version: 1 },
                          kind: 'file',
                          materialized_path: '/9rb7g',
                          name: 'home',
                          path: '/9rb7g',
                          size: 1544,
                        },
                        id: '9rb7g',
                        links: {
                          download: 'https://api.osf.io/v2/wikis/9rb7g/content/',
                          info: 'https://api.osf.io/v2/wikis/9rb7g/',
                          self: 'https://api.osf.io/v2/wikis/9rb7g/',
                        },
                        relationships: {
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wu3a4/comments/?filter%5Btarget%5D=9rb7g',
                                meta: {},
                              },
                            },
                          },
                          node: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/wu3a4/',
                                meta: {},
                              },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/edb8y/', meta: {} },
                            },
                          },
                        },
                        type: 'wikis',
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
      summary: 'List all wikis',
      tags: ['Registrations'],
    }),
    validator('param', z.object({ registration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
