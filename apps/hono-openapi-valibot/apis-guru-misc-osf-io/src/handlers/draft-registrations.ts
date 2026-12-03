import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const draftRegistrationsHandler = new Hono()
  .get(
    '/draft_registrations/',
    describeRoute({
      description:
        'Retrieve a list of all currently available Draft Registrations for that user.\n#### Permissions\nOnly Draft Registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'draft_registrations_read',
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
                          category: '',
                          current_user_permissions: ['admin', 'write', 'read'],
                          datetime_initiated: '2022-04-21T14:56:05.674349Z',
                          datetime_updated: '2022-04-21T14:56:05.908546Z',
                          description: 'Test',
                          has_project: false,
                          node_license: null,
                          registration_metadata: {},
                          registration_responses: {},
                          tags: [],
                          title: 'Test Draft',
                        },
                        id: '626170854968470203611e2c',
                        links: {
                          self: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          bibliographic_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/bibliographic_contributors/',
                                meta: {},
                              },
                            },
                          },
                          branched_from: {
                            data: { id: 'yt5fw', type: 'draft_nodes' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_nodes/yt5fw/',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/contributors/',
                                meta: {},
                              },
                            },
                          },
                          initiator: {
                            data: { id: 'gyht4', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/gyht4/', meta: {} },
                            },
                          },
                          license: { data: null },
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
                            data: { id: '5e795fc0d2833800195735d0', type: 'registration-schemas' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/5e795fc0d2833800195735d0/',
                                meta: {},
                              },
                            },
                          },
                          subjects: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/subjects/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/relationships/subjects/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'draft-registrations',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/draft_registrations/',
                    },
                    meta: { per_page: 10, total: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a list of Draft Registrations',
      tags: ['Draft Registrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/',
    describeRoute({
      description:
        "This creates a Draft Registration that can be used to edit and register research.\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\nA Draft Registration created by this endpoint will not have a Project linked with it by default, but if the user includes a `branched_from` attribute in their Draft Registration creation payload with the value of the `branched_from` being guid of a Project they have permissions for the Draft Registration will be linked to the Project. If you linked your Draft Registration on a Project, your original Project remains editable and will now have the Draft Registration linked to it. \n#### Permissions\nAny user can create a Draft Registration. If the `branched_from` attribute is provided, then the user must be an ADMIN contributor on the Project being registered.\n#### Required\nRequired fields for creating a Draft Registration include:\n\n&nbsp;&nbsp;&nbsp;&nbsp;`schema_id`\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created Draft Registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'draft_registrations_create',
      responses: {
        '201': {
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
                    data: {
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
                            related: { href: 'https://api.osf.io/v2/draft_nodes/nmj5w/', meta: {} },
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
                    meta: { version: '2.0' },
                  },
                },
              },
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create a Draft Registration',
      tags: ['Draft Registrations'],
    }),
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
    '/draft_registrations/:draft_id/',
    describeRoute({
      description:
        "Retrieve the details of a given Draft Registration\nDraft Registrations contain Registration questions that will become part of the Registration. A Registration is a frozen version of the project that can never be deleted, but can be withdrawn and have it's metadata edited.\n\nIf you based your Draft Registration on a Project, your original Project remains editable but will now have the Draft Registration linked to it.\n#### Permissions\nOnly draft registration contributors may view draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested draft registration, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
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
                    data: {
                      attributes: {
                        category: '',
                        datetime_initiated: '2022-05-02T15:43:22.981108Z',
                        datetime_updated: '2022-05-03T13:08:47.334711Z',
                        description: '',
                        node_license: null,
                        registration_metadata: {},
                        registration_responses: {},
                        tags: [],
                        title: 'Untitled',
                      },
                      id: '626ffc1ad90ebe0011fc7601',
                      links: {
                        self: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/',
                      },
                      relationships: {
                        affiliated_institutions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/institutions/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/relationships/institutions/',
                              meta: {},
                            },
                          },
                        },
                        branched_from: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/draft_nodes/ng4w2/', meta: {} },
                          },
                        },
                        contributors: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/contributors/',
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
                        license: { data: null },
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
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/subjects/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/relationships/subjects/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'draft-registrations',
                    },
                    meta: { version: '2.20' },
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
    validator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/draft_registrations/:draft_id/',
    describeRoute({
      description:
        'Permanently deletes a draft registration. A draft that has already been registered cannot be deleted.\n#### Permissions\nOnly draft registration contributors with ADMIN permissions may delete draft registrations\n#### Returns\nIf the request is successful, no content is returned.\nIf the request is unsuccessful, a JSON object with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a draft registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/draft_registrations/:draft_id/',
    describeRoute({
      description:
        "Updates a Draft Registration by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged. Note this will not register or change the machine state of a Draft Registration, it can only edit the Draft Registration's attributes prior to its registration.\n#### Permissions\nOnly draft registration contributors may view draft registrations and only draft registration contributors with WRITE or ADMIN permissions may update draft registrations.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated draft registration, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        category: '',
                        datetime_initiated: '2022-05-02T15:43:22.981108',
                        datetime_updated: '2022-05-03T18:34:29.504428',
                        description: '',
                        node_license: 'None',
                        registration_metadata: {
                          summary: { comments: [], extra: [], value: 'Test' },
                          uploader: { comments: [], extra: [], value: '' },
                        },
                        registration_responses: { summary: 'Test Value' },
                        tags: [],
                        title: 'test title change',
                      },
                      id: '626ffc1ad90ebe0011fc7601',
                      links: {
                        self: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/',
                      },
                      relationships: {
                        affiliated_institutions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/institutions/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/relationships/institutions/',
                              meta: {},
                            },
                          },
                        },
                        branched_from: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/draft_nodes/ng4w2/', meta: {} },
                          },
                        },
                        contributors: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/contributors/',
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
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/subjects/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/relationships/subjects/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'draft_registrations',
                    },
                    meta: { version: '2.0' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {
                  registration_responses: { summary: 'Test Value' },
                  title: 'test title change',
                },
                id: '626ffc1ad90ebe0011fc7601',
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
    '/draft_registrations/:draft_id/contributors/',
    describeRoute({
      description:
        'Retrieves the details of all given Contributors for a Draft Registration.\nContributors are users who can make changes to the Draft Registration.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      operationId: 'draft_registration_contributors_list',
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
                          bibliographic: true,
                          index: 0,
                          permission: 'admin',
                          unregistered_contributor: null,
                        },
                        embeds: {
                          users: {
                            data: {
                              attributes: {
                                accepted_terms_of_service: true,
                                active: true,
                                can_view_reviews: [],
                                date_registered: '2017-04-26T15:39:29.779518Z',
                                education: [],
                                employment: [],
                                family_name: 'Tordoff',
                                full_name: 'John Tordoff',
                                given_name: 'John',
                                locale: 'en_US',
                                middle_names: '',
                                social: {
                                  academiaInstitution: '',
                                  academiaProfileID: '',
                                  baiduScholar: '',
                                  github: ['Johnetordoff'],
                                  impactStory: '',
                                  linkedIn: [],
                                  orcid: '0000-0001-8693-9390',
                                  profileWebsites: ['https://test.com'],
                                  researchGate: '',
                                  researcherId: '',
                                  scholar: '',
                                  ssrn: '',
                                  twitter: [],
                                },
                                suffix: '',
                                timezone: 'America/New_York',
                              },
                              id: 'gyht4',
                              links: {
                                html: 'https://osf.io/gyht4/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/a61b3827662ddbc604c78e1c8f6a3636?d=identicon',
                                self: 'https://api.osf.io/v2/users/gyht4/',
                              },
                              relationships: {
                                default_region: {
                                  data: { id: 'us', type: 'regions' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/regions/us/',
                                      meta: {},
                                    },
                                  },
                                },
                                emails: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/settings/emails/',
                                      meta: {},
                                    },
                                  },
                                },
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/gyht4/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                                settings: {
                                  data: { id: 'gyht4', type: 'user-settings' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/gyht4/settings/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: '626170854968470203611e2c-gyht4',
                        links: {
                          self: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/contributors/gyht4/',
                        },
                        relationships: {
                          draft_registration: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/',
                                meta: {},
                              },
                            },
                          },
                          users: {
                            data: { id: 'gyht4', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/gyht4/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/contributors/',
                    },
                    meta: { per_page: 10, total: 1, total_bibliographic: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'Success',
        },
      },
      summary: 'Retreive a list Contributors from a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    describeRoute({
      description:
        'Adds a contributor to a Draft Registration, contributors can view, edit, register or delete a Draft Registration depending on their permissions.\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Draft Registration.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\nAll attributes describing the relationship between the node and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'draft_registration_contributors_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        bibliographic: true,
                        index: 2,
                        permission: 'write',
                        unregistered_contributor: null,
                      },
                      embeds: {
                        users: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2022-03-04T20:13:35.594990',
                              education: [],
                              employment: [],
                              family_name: 'Dominguez',
                              full_name: 'Paul Dominguez',
                              given_name: 'Paul',
                              locale: 'en_US',
                              middle_names: '',
                              social: {},
                              suffix: '',
                              timezone: 'Etc/UTC',
                            },
                            id: 'tmxzg',
                            links: {
                              html: 'http://localhost:5000/tmxzg/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/c16b8f65c6ac5dc8511fbffab8ef8918?d=identicon',
                              self: 'http://localhost:8000/v2/users/tmxzg/',
                            },
                            relationships: {
                              groups: {
                                links: {
                                  related: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'http://localhost:8000/v2/users/tmxzg/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: '62718748d90ebe0012c38815-tmxzg',
                      links: {
                        self: 'http://localhost:8000/v2/draft_registrations/62718748d90ebe0012c38815/contributors/tmxzg/',
                      },
                      relationships: {
                        draft_registration: {
                          links: {
                            related: {
                              href: 'http://localhost:8000/v2/draft_registrations/62718748d90ebe0012c38815/',
                              meta: {},
                            },
                          },
                        },
                        users: {
                          data: { id: 'tmxzg', type: 'users' },
                          links: {
                            related: { href: 'http://localhost:8000/v2/users/tmxzg/', meta: {} },
                          },
                        },
                      },
                      type: 'contributors',
                    },
                    meta: { version: '2.0' },
                  },
                },
              },
            },
          },
          description: 'Success',
        },
      },
      summary: 'Add a contributor to a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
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
    '/draft_registrations/:draft_id/contributors/:user_id/',
    describeRoute({
      description:
        'Retrieves the details of a given contributor.\n\nContributors are users who can view or edit to the Draft Registrations.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.',
      responses: {
        '200': {
          content: {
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
                              accepted_terms_of_service: true,
                              active: true,
                              can_view_reviews: [],
                              date_registered: '2017-04-26T15:39:29.779518Z',
                              education: [],
                              employment: [],
                              family_name: 'Tordoff',
                              full_name: 'John Tordoff',
                              given_name: 'John',
                              locale: 'en_US',
                              middle_names: '',
                              social: {
                                academiaInstitution: '',
                                academiaProfileID: '',
                                baiduScholar: '',
                                github: ['Johnetordoff'],
                                impactStory: '',
                                linkedIn: [],
                                orcid: '0000-0001-8693-9390',
                                profileWebsites: ['https://test.com'],
                                researchGate: '',
                                researcherId: '',
                                scholar: '',
                                ssrn: '',
                                twitter: [],
                              },
                              suffix: '',
                              timezone: 'America/New_York',
                            },
                            id: 'gyht4',
                            links: {
                              html: 'https://osf.io/gyht4/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/a61b3827662ddbc604c78e1c8f6a3636?d=identicon',
                              self: 'https://api.osf.io/v2/users/gyht4/',
                            },
                            relationships: {
                              default_region: {
                                data: { id: 'us', type: 'regions' },
                                links: {
                                  related: { href: 'https://api.osf.io/v2/regions/us/', meta: {} },
                                },
                              },
                              emails: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/settings/emails/',
                                    meta: {},
                                  },
                                },
                              },
                              groups: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/gyht4/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                              settings: {
                                data: { id: 'gyht4', type: 'user-settings' },
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/gyht4/settings/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: '626170854968470203611e2c-gyht4',
                      links: {
                        self: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/contributors/gyht4/',
                      },
                      relationships: {
                        draft_registration: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/draft_registrations/626170854968470203611e2c/',
                              meta: {},
                            },
                          },
                        },
                        users: {
                          data: { id: 'gyht4', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/gyht4/', meta: {} },
                          },
                        },
                      },
                      type: 'contributors',
                    },
                    meta: { version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'Success',
        },
      },
      summary: 'Retreive a Contributor from a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    describeRoute({
      description:
        'Once a properly authenticated user has marked their registration as affiliated with an institution, that institution and any others added will appear in this list.',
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
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          assets: {
                            logo: '/static/img/institutions/shields/lab-shield.png',
                            logo_rounded:
                              '/static/img/institutions/shields-rounded-corners/lab-shield-rounded-corners.png',
                          },
                          description: 'Lab test',
                          name: 'Lab [Test]',
                        },
                        id: 'lab',
                        links: {
                          html: 'http://localhost:5000/institutions/lab/',
                          self: 'https://api.osf.io/v2/institutions/lab/',
                        },
                        relationships: {
                          department_metrics: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/metrics/departments/',
                                meta: {},
                              },
                            },
                          },
                          nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/nodes/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/registrations/',
                                meta: {},
                              },
                            },
                          },
                          summary_metrics: {
                            data: { id: 'a2jlab', type: 'institution-summary-metrics' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/metrics/summary/',
                                meta: {},
                              },
                            },
                          },
                          user_metrics: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/metrics/users/',
                                meta: {},
                              },
                            },
                          },
                          users: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/institutions/lab/users/',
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
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/institutions/',
                    },
                    meta: { per_page: 10, total: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Institutions afilliated with a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    describeRoute({
      description:
        'This retrieves a list of subjects associated with a Draft Registration. Subjects are formatted here in a flat paginated list, but are hierarchical and nested by specificity of subject matter.',
      operationId: 'nodes_draft_registrations_subjects',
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
                          taxonomy_name: v.pipe(
                            v.string(),
                            v.description(
                              'The name for the taxonomy used to name subjects (`bepress`)',
                            ),
                            v.metadata({ readOnly: true }),
                          ),
                          text: v.pipe(
                            v.string(),
                            v.description('The name for the subject (`Arts and Humanities`)'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The attributes of the Subject.'),
                      v.metadata({ readOnly: true }),
                    ),
                    embeds: v.pipe(
                      v.partial(
                        v.object({
                          parent: v.pipe(
                            v.partial(
                              v.object({
                                data: v.pipe(
                                  v.partial(
                                    v.object({
                                      attributes: v.pipe(
                                        v.partial(
                                          v.object({
                                            taxonomy_name: v.pipe(
                                              v.string(),
                                              v.description(
                                                'The name for the taxonmy used to name subjects (`bepress`)',
                                              ),
                                              v.metadata({ readOnly: true }),
                                            ),
                                            text: v.pipe(
                                              v.string(),
                                              v.description(
                                                'The name for the subject (`Arts and Humanities`)',
                                              ),
                                              v.metadata({ readOnly: true }),
                                            ),
                                          }),
                                        ),
                                        v.description('The attributes of the Subject.'),
                                        v.metadata({ readOnly: true }),
                                      ),
                                      data: v.pipe(
                                        v.object({}),
                                        v.description(
                                          'A JSON object containing the embedded information.',
                                        ),
                                        v.metadata({ readOnly: true }),
                                      ),
                                      id: v.pipe(
                                        v.string(),
                                        v.description('The unique identifier of the Subject.'),
                                        v.metadata({ readOnly: true }),
                                      ),
                                      relationships: v.pipe(
                                        v.partial(
                                          v.object({
                                            children: v.pipe(
                                              v.pipe(v.string(), v.url()),
                                              v.description(
                                                'A link to the children for this Subject.',
                                              ),
                                              v.metadata({ readOnly: true }),
                                            ),
                                            parent: v.pipe(
                                              v.pipe(v.string(), v.url()),
                                              v.description(
                                                'A link to the parent for this Subject.',
                                              ),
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
                                        v.description(
                                          'The type identifier of the Subject (`subject`).',
                                        ),
                                        v.metadata({ readOnly: true }),
                                      ),
                                    }),
                                  ),
                                  v.metadata({ readOnly: true }),
                                ),
                              }),
                            ),
                            v.description('The parent of the Subject.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('The parent is always embedded in the Subject response.'),
                      v.metadata({ readOnly: true }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier of the Subject.'),
                      v.metadata({ readOnly: true }),
                    ),
                    links: v.pipe(
                      v.partial(
                        v.object({
                          self: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the detail page for a Subject.'),
                            v.metadata({ readOnly: true }),
                          ),
                        }),
                      ),
                      v.description('URLs to alternative representations of the Subject entity.'),
                      v.metadata({ readOnly: true }),
                    ),
                    relationships: v.pipe(
                      v.partial(
                        v.object({
                          children: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the children for this Subject.'),
                            v.metadata({ readOnly: true }),
                          ),
                          parent: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description('A link to the parent for this Subject.'),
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
                      v.description('The type identifier of the Subject (`subject`).'),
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
                        attributes: { taxonomy_name: '', text: 'Philosophy' },
                        embeds: {
                          parent: {
                            data: {
                              attributes: { taxonomy_name: '', text: 'Arts and Humanities' },
                              embeds: { parent: { errors: [{ detail: 'Not found.' }] } },
                              id: '61e02bee90de34000ae344b5',
                              links: {
                                self: 'https://api.osf.io/v2/subjects/61e02bee90de34000ae344b5/',
                              },
                              relationships: {
                                children: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/subjects/61e02bee90de34000ae344b5/children/',
                                      meta: {},
                                    },
                                  },
                                },
                                parent: { data: null },
                              },
                              type: 'subjects',
                            },
                          },
                        },
                        id: '61e02bee90de34000ae3449e',
                        links: { self: 'https://api.osf.io/v2/subjects/61e02bee90de34000ae3449e/' },
                        relationships: {
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/subjects/61e02bee90de34000ae3449e/children/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            data: { id: '61e02bee90de34000ae344b5', type: 'subjects' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/subjects/61e02bee90de34000ae344b5/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'subjects',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/draft_registrations/626ffc1ad90ebe0011fc7601/subjects/',
                    },
                    meta: { per_page: 10, total: 1, version: '2.20' },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Subjects associated with a Draft Registration',
      tags: ['Draft Registrations'],
    }),
    validator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
