import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const collectionsHandler = new Hono()
  .get(
    '/collections/',
    describeRoute({
      description:
        'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_list',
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
                          bookmarks: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This attribute indicates if a collection is being used as part of the bookmarking feature that allows each user to create a personal collection.',
                              readOnly: true,
                            }),
                          ),
                          collected_type_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `collected_type` metadata options acceptable for entities in the a collection. This indicates the collected types of entities within a collection.',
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
                                'The time at which the collection was created, as an iso8601 formatted timestamp.',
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
                                'The time at which the collection was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          is_promoted: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '???', readOnly: true }),
                          ),
                          is_public: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This attribute indicates if a collection is viewable to a user with no special permissions.',
                              readOnly: true,
                            }),
                          ),
                          issue_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `issue` metadata options acceptable for entities in the a collection.  This indicates what issues exist of a multi-issue collection.',
                              readOnly: true,
                            }),
                          ),
                          program_area_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `program_area` metadata options acceptable for entities in the a collection.  This indicates what program areas a collection is composed of .',
                              readOnly: true,
                            }),
                          ),
                          status_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `status` metadata options acceptable for entities in the a collection. This indicates the status of a entity within a collection.',
                              readOnly: true,
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The title of the collection.',
                              readOnly: false,
                            }),
                          ),
                          volume_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `volume` metadata options acceptable for entities in the a collection.  This indicates what volumes exist of a multi-volume collection.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the collection.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The unique identifier of the collection.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A link to the canonical API endpoint of this collection.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'URLs to alternative representations of the entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          collected_metadata: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of metadata entries that are linked to the current collections.',
                              readOnly: true,
                            }),
                          ),
                          linked_nodes: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          linked_preprints: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of preprints that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          linked_registrations: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of registrations that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          node_links: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          provider: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of preprints that this node relates to.',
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
                        description: 'The type identifier of the entity (`collections`).',
                        readOnly: false,
                      }),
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
                          'bookmarks"': false,
                          collected_type_choices: [
                            'Research',
                            'Teaching',
                            'Community Activity',
                            'Meeting',
                            'Other',
                          ],
                          date_created: '2019-09-18T19:24:28.751486Z',
                          date_modified: '2019-09-18T19:24:28.886438Z',
                          'is_promoted"': true,
                          is_public: true,
                          'issue_choices"': [],
                          program_area_choices: [],
                          status_choices: ['Proposed', 'Active', 'Completed', 'Archived'],
                          title: "Metascience's Collection",
                          volume_choices: [],
                        },
                        links: { self: 'https://api.osf.io/v2/collections/' },
                        relationships: {
                          collected_metadata: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/collected_metadata/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          linked_preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/linked_preprints/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_preprints/',
                                meta: {},
                              },
                            },
                          },
                          linked_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/linked_registrations/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_registrations/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ezcuj/node_links/',
                                meta: {},
                              },
                            },
                          },
                          provider: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/providers/collections/metascience/',
                                meta: {},
                              },
                            },
                          },
                        },
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/collections/?page=2',
                      next: 'https://api.osf.io/v2/collections/?page=2',
                      prev: null,
                      self: 'https://api.osf.io/v2/collections/',
                    },
                    meta: { per_page: 10, total: 11, version: 2.2 },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all Collections',
      tags: ['Collections'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/',
    describeRoute({
      description:
        'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_create',
      responses: {
        '201': {
          content: { 'application/json': { examples: { response: { value: null } } } },
          description: 'Created',
        },
      },
      summary: 'Create a Collection',
      tags: ['Collections'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/',
    describeRoute({
      description:
        'Retrieves a collection, if the user has appropriate permissions.\n\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_detail',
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
                          bookmarks: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This attribute indicates if a collection is being used as part of the bookmarking feature that allows each user to create a personal collection.',
                              readOnly: true,
                            }),
                          ),
                          collected_type_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `collected_type` metadata options acceptable for entities in the a collection. This indicates the collected types of entities within a collection.',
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
                                'The time at which the collection was created, as an iso8601 formatted timestamp.',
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
                                'The time at which the collection was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          is_promoted: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: '???', readOnly: true }),
                          ),
                          is_public: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'This attribute indicates if a collection is viewable to a user with no special permissions.',
                              readOnly: true,
                            }),
                          ),
                          issue_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `issue` metadata options acceptable for entities in the a collection.  This indicates what issues exist of a multi-issue collection.',
                              readOnly: true,
                            }),
                          ),
                          program_area_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `program_area` metadata options acceptable for entities in the a collection.  This indicates what program areas a collection is composed of .',
                              readOnly: true,
                            }),
                          ),
                          status_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `status` metadata options acceptable for entities in the a collection. This indicates the status of a entity within a collection.',
                              readOnly: true,
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The title of the collection.',
                              readOnly: false,
                            }),
                          ),
                          volume_choices: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of the acceptable entity `volume` metadata options acceptable for entities in the a collection.  This indicates what volumes exist of a multi-volume collection.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the collection.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The unique identifier of the collection.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A link to the canonical API endpoint of this collection.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'URLs to alternative representations of the entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          collected_metadata: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of metadata entries that are linked to the current collections.',
                              readOnly: true,
                            }),
                          ),
                          linked_nodes: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          linked_preprints: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of preprints that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          linked_registrations: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of registrations that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          node_links: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of nodes that are linked to the current collection.',
                              readOnly: true,
                            }),
                          ),
                          provider: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'A link to the list of preprints that this node relates to.',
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
                        description: 'The type identifier of the entity (`collections`).',
                        readOnly: false,
                      }),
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
                        'bookmarks"': false,
                        collected_type_choices: [
                          'Research',
                          'Teaching',
                          'Community Activity',
                          'Meeting',
                          'Other',
                        ],
                        date_created: '2019-09-18T19:24:28.751486Z',
                        date_modified: '2019-09-18T19:24:28.886438Z',
                        'is_promoted"': true,
                        is_public: true,
                        'issue_choices"': [],
                        program_area_choices: [],
                        status_choices: ['Proposed', 'Active', 'Completed', 'Archived'],
                        title: "Metascience's Collection",
                        volume_choices: [],
                      },
                      links: { self: 'https://api.osf.io/v2/collections/' },
                      relationships: {
                        collected_metadata: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/collected_metadata/',
                              meta: {},
                            },
                          },
                        },
                        linked_nodes: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/linked_nodes/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_nodes/',
                              meta: {},
                            },
                          },
                        },
                        linked_preprints: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/linked_preprints/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_preprints/',
                              meta: {},
                            },
                          },
                        },
                        linked_registrations: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/linked_registrations/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/relationships/linked_registrations/',
                              meta: {},
                            },
                          },
                        },
                        node_links: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/collections/ezcuj/node_links/',
                              meta: {},
                            },
                          },
                        },
                        provider: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/providers/collections/metascience/',
                              meta: {},
                            },
                          },
                        },
                      },
                    },
                    meta: { version: 2.2 },
                    type: 'collections',
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/',
    describeRoute({
      description:
        'Deletes a collection, if the user has appropriate permissions.\n#### Permissions\nUsers must have write permissions on a collection in order to delete it\n#### Returns\nNothing is returned in the body',
      operationId: 'collections_delete',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    describeRoute({
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'collections_metadata_registrations_list',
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
                          collected_type: 'Document Analysis',
                          issue: '',
                          program_area: 'N/A',
                          status: '',
                          subjects: [],
                          volume: '',
                        },
                        embeds: {
                          guid: {
                            data: {
                              attributes: {
                                access_requests_enabled: true,
                                analytics_key:
                                  'c438e67a7680113ee310cad8121e520bab632f3df95d443a4fadb0cbf3af890acc0d91ab6499297ec622bb827979c6005f13a80b3eddcf87a081667e6b2ac3da6eff414dc659b19e3a473f8bf7ef295bff3c036c955c8313fa6ce1da1253e74592e0b399940ca9f099b36923df8c11622d0a1768ae53f79a6061da76007061207f299a0e507f1ff47baeb902f2c403f0',
                                category: 'project',
                                collection: false,
                                current_user_can_comment: false,
                                current_user_is_contributor: false,
                                current_user_is_contributor_or_group_member: false,
                                current_user_permissions: ['read'],
                                custom_citation: null,
                                date_created: '2020-05-11T17:57:58.725950',
                                date_modified: '2020-11-20T14:31:59.946554',
                                description: 'A Good Node Description',
                                fork: false,
                                node_license: { copyright_holders: ['Test User'], year: '2020' },
                                preprint: false,
                                public: true,
                                registration: false,
                                subjects: [],
                                tags: [],
                                title: 'A Good Node Title',
                                wiki_enabled: true,
                              },
                              id: '2vewn',
                              links: {
                                html: 'https://osf.io/2vewn/',
                                self: 'https://api.osf.io/v2/nodes/2vewn/',
                              },
                              relationships: {
                                affiliated_institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/institutions/?format=json',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/relationships/institutions/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                bibliographic_contributors: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/bibliographic_contributors/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                children: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/children/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                citation: {
                                  data: { id: '2vewn', type: 'nodes' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/citation/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                comments: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/comments/?format=json&filter%5Btarget%5D=2vewn',
                                      meta: {},
                                    },
                                  },
                                },
                                contributors: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/contributors/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                draft_registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/draft_registrations/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                files: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/files/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                forks: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/forks/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/groups/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                identifiers: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/identifiers/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                implicit_contributors: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/implicit_contributors/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                license: {
                                  data: { id: '563c1cf88c5e4a3877f9e965', type: 'licenses' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e965/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                linked_by_nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/linked_by_nodes/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                linked_by_registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/linked_by_registrations/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                linked_nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/linked_nodes/?format=json',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/relationships/linked_nodes/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                linked_registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/linked_registrations/?format=json',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/relationships/linked_registrations/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                logs: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/logs/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                node_links: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/node_links/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/preprints/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                region: {
                                  data: { id: 'us', type: 'regions' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/regions/us/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/registrations/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                root: {
                                  data: { id: '2vewn', type: 'nodes' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                settings: {
                                  data: { id: '2vewn', type: 'nodes' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/settings/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                storage: {
                                  data: { id: '2vewn', type: 'nodes' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/storage/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                view_only_links: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/view_only_links/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                                wikis: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/nodes/2vewn/wikis/?format=json',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'nodes',
                            },
                          },
                        },
                        id: '2vewn',
                        links: {},
                        relationships: {
                          collection: {
                            data: { id: 'ux3nq', type: 'collections' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/collections/ux3nq/?format=json',
                                meta: {},
                              },
                            },
                          },
                          creator: {
                            data: { id: '794j8', type: 'users' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/users/794j8/?format=json',
                                meta: {},
                              },
                            },
                          },
                          guid: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/guids/2vewn/?format=json',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'collected-metadata',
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
      summary: 'Retrieve a list of collected metadata for a collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    describeRoute({
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_add_metadata',
      responses: { '201': { description: 'OK' } },
      summary: 'Add Metadata or Subjects to a Entity in a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              'application/json': {
                data: {
                  attributes: {
                    guid: 'test0',
                    subjects: '5fd228b7e64e1300aa99ee15',
                    volume: 'test',
                  },
                  type: 'collected-metadata',
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    describeRoute({
      description:
        '\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'collections_metadata_registrations_detail',
      responses: {
        '200': {
          content: {
            data: {
              examples: {
                response: {
                  value: {
                    attributes: {
                      collected_type: 'Action Research',
                      issue: '',
                      program_area: 'Child Welfare',
                      status: '',
                      volume: '',
                    },
                    embeds: {
                      guid: {
                        data: {
                          attributes: {
                            analytics_key: '',
                            category: 'project',
                            collection: false,
                            current_user_can_comment: false,
                            current_user_is_contributor: false,
                            current_user_is_contributor_or_group_member: false,
                            current_user_permissions: [],
                            custom_citation: null,
                            date_created: '2020-06-05T18:02:28.254638Z',
                            date_modified: '2020-10-21T15:47:17.646448Z',
                            description: 'flaksdjfasdlkfj lkjdf aslkdfj sdlfkj',
                            fork: false,
                            node_license: { copyright_holders: [], year: null },
                            preprint: false,
                            public: false,
                            registration: false,
                            tags: [],
                            title: 'test',
                            wiki_enabled: true,
                          },
                          id: 'zw4sh',
                          links: {
                            html: 'https://osf.io/zw4sh/',
                            self: 'https://api.osf.io/v2/nodes/zw4sh/',
                          },
                          relationships: {
                            affiliated_institutions: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/institutions/',
                                  meta: {},
                                },
                                self: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/relationships/institutions/',
                                  meta: {},
                                },
                              },
                            },
                            bibliographic_contributors: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/bibliographic_contributors/',
                                  meta: {},
                                },
                              },
                            },
                            children: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/children/',
                                  meta: {},
                                },
                              },
                            },
                            citation: {
                              data: { id: 'zw4sh', type: 'nodes' },
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/citation/',
                                  meta: {},
                                },
                              },
                            },
                            comments: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/comments/?filter%5Btarget%5D=zw4sh',
                                  meta: {},
                                },
                              },
                            },
                            contributors: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/contributors/',
                                  meta: {},
                                },
                              },
                            },
                            draft_registrations: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/draft_registrations/',
                                  meta: {},
                                },
                              },
                            },
                            files: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/files/',
                                  meta: {},
                                },
                              },
                            },
                            forked_from: { data: null },
                            forks: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/forks/',
                                  meta: {},
                                },
                              },
                            },
                            groups: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/groups/',
                                  meta: {},
                                },
                              },
                            },
                            identifiers: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/identifiers/',
                                  meta: {},
                                },
                              },
                            },
                            implicit_contributors: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/implicit_contributors/',
                                  meta: {},
                                },
                              },
                            },
                            license: {
                              data: { id: '563c1cf88c5e4a3877f9e96a', type: 'licenses' },
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e96a/',
                                  meta: {},
                                },
                              },
                            },
                            linked_by_nodes: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/linked_by_nodes/',
                                  meta: {},
                                },
                              },
                            },
                            linked_by_registrations: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/linked_by_registrations/',
                                  meta: {},
                                },
                              },
                            },
                            linked_nodes: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/linked_nodes/',
                                  meta: {},
                                },
                                self: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/relationships/linked_nodes/',
                                  meta: {},
                                },
                              },
                            },
                            linked_registrations: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/linked_registrations/',
                                  meta: {},
                                },
                                self: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/relationships/linked_registrations/',
                                  meta: {},
                                },
                              },
                            },
                            logs: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/logs/',
                                  meta: {},
                                },
                              },
                            },
                            parent: { data: null },
                            preprints: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/preprints/',
                                  meta: {},
                                },
                              },
                            },
                            region: {
                              data: { id: 'us', type: 'regions' },
                              links: {
                                related: { href: 'https://api.osf.io/v2/regions/us/', meta: {} },
                              },
                            },
                            registrations: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/registrations/',
                                  meta: {},
                                },
                              },
                            },
                            root: {
                              data: { id: 'zw4sh', type: 'nodes' },
                              links: {
                                related: { href: 'https://api.osf.io/v2/nodes/zw4sh/', meta: {} },
                              },
                            },
                            settings: {
                              data: { id: 'zw4sh', type: 'nodes' },
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/settings/',
                                  meta: {},
                                },
                              },
                            },
                            storage: {
                              data: { id: 'zw4sh', type: 'nodes' },
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/storage/',
                                  meta: {},
                                },
                              },
                            },
                            subjects: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/subjects/',
                                  meta: {},
                                },
                                self: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/relationships/subjects/',
                                  meta: {},
                                },
                              },
                            },
                            template_node: { data: null },
                            view_only_links: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/view_only_links/',
                                  meta: {},
                                },
                              },
                            },
                            wikis: {
                              links: {
                                related: {
                                  href: 'https://api.osf.io/v2/nodes/zw4sh/wikis/',
                                  meta: {},
                                },
                              },
                            },
                          },
                          type: 'nodes',
                        },
                      },
                    },
                    id: 'zw4sh',
                    links: {},
                    relationships: {
                      collection: {
                        data: { id: 'ux3nq', type: 'collections' },
                        links: {
                          related: { href: 'https://api.osf.io/v2/collections/ux3nq/', meta: {} },
                        },
                      },
                      creator: {
                        data: { id: 'nsx26', type: 'users' },
                        links: {
                          related: { href: 'https://api.osf.io/v2/users/nsx26/', meta: {} },
                        },
                      },
                      guid: {
                        links: {
                          related: { href: 'https://api.osf.io/v2/guids/zw4sh/', meta: {} },
                        },
                      },
                      subjects: {
                        links: {
                          related: {
                            href: 'https://api.osf.io/v2/collections/ux3nq/collected_metadata/zw4sh/subjects/',
                            meta: {},
                          },
                          self: {
                            href: 'https://api.osf.io/v2/collections/ux3nq/collected_metadata/zw4sh/relationships/subjects/',
                            meta: {},
                          },
                        },
                      },
                    },
                    type: 'collected-metadata',
                  },
                },
              },
            },
            meta: { examples: { response: { value: { version: '2.20' } } } },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Specific Metadata for a Collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    describeRoute({
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_detail',
      responses: { '201': { description: 'OK' } },
      summary: 'Add Metadata or Subjects to an Entity in a Collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              'application/json': {
                data: {
                  attributes: {
                    guid: 'test0',
                    subjects: '5fd228b7e64e1300aa99ee15',
                    volume: 'test',
                  },
                  type: 'collected-metadata',
                },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    describeRoute({
      description:
        '\n#### Permissions\nOnly a user with collection admin permissions can delete collected metadata\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_delete',
      responses: { '204': { description: 'NO CONTENT' } },
      summary: 'Delete Collection Metadata from entitiy',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    describeRoute({
      description:
        '\n#### Permissions\nThis is public for a logged out user when an entity is public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_subjects_relationships',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [{ id: '5fd228b7e64e1300aa99ee15', type: 'subjects' }],
                    links: {
                      html: 'https://api.osf.io/v2/collections/nywr6/collected_metadata/zjxhs/subjects/',
                      self: 'https://api.osf.io/v2/collections/nywr6/collected_metadata/zjxhs/relationships/subjects/',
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
      summary: 'Retrieve subject metadata for a specific piece of metadata in a collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    describeRoute({
      description:
        '\n#### Permissions\nThis is editable for a user with a write permission for this collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_subjects_relationships_update',
      responses: { '201': { description: 'OK' } },
      summary: 'Update subjects for a specific piece of metadata in a collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { 'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    describeRoute({
      description:
        '\n#### Permissions\nIn order to view these subject it must be a public collection or a user must have read permissions for collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error, other then permissions errors.',
      operationId: 'collections_collected_metadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: { taxonomy_name: '', text: 'Example Subject #0' },
                        embeds: { parent: { errors: [{ detail: 'Not found.' }] } },
                        id: '5fd228b7e64e1300aa99ee15',
                        links: { self: 'https://api.osf.io/v2/subjects/5fd228b7e64e1300aa99ee15/' },
                        relationships: {
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/subjects/5fd228b7e64e1300aa99ee15/children/',
                                meta: {},
                              },
                            },
                          },
                          parent: { data: null },
                        },
                        type: 'subjects',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/collections/nywr6/collected_metadata/zjxhs/subjects/',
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
      summary: 'Retrieve subject data for a specific piece of metadata info for a collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, cgm_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    describeRoute({
      description:
        'List of all nodes linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_list',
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
                          analytics_key:
                            'c438e67a7680113ee310cad8121e520bab632f3df95d443a4fadb0cbf3af890acc0d91ab6499297ec622bb827979c6005f13a80b3eddcf87a081667e6b2ac3da6eff414dc659b19e3a473f8bf7ef295bff3c036c955c8313fa6ce1da1253e74592e0b399940ca9f099b36923df8c11622d0a1768ae53f79a6061da76007061207f299a0e507f1ff47baeb902f2c403f0',
                          category: 'project',
                          collection: false,
                          current_user_can_comment: false,
                          current_user_is_contributor: false,
                          current_user_is_contributor_or_group_member: false,
                          current_user_permissions: [],
                          custom_citation: null,
                          date_created: '2020-05-11T17:57:58.725950Z',
                          date_modified: '2020-11-20T14:31:59.946554Z',
                          description: 'A good Node description.',
                          fork: false,
                          node_license: { copyright_holders: ['Test User'], year: '2020' },
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [],
                          title: 'A Good Node Title',
                          wiki_enabled: true,
                        },
                        id: '2vewn',
                        links: {
                          html: 'https://osf.io/2vewn/',
                          self: 'https://api.osf.io/v2/nodes/2vewn/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          bibliographic_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/bibliographic_contributors/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            data: { id: '2vewn', type: 'nodes' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/comments/?filter%5Btarget%5D=2vewn',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/files/',
                                meta: {},
                              },
                            },
                          },
                          forked_from: { data: null },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/forks/',
                                meta: {},
                              },
                            },
                          },
                          groups: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/groups/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          implicit_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/implicit_contributors/',
                                meta: {},
                              },
                            },
                          },
                          license: {
                            data: { id: '563c1cf88c5e4a3877f9e965', type: 'licenses' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e965/',
                                meta: {},
                              },
                            },
                          },
                          linked_by_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/linked_by_nodes/',
                                meta: {},
                              },
                            },
                          },
                          linked_by_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/linked_by_registrations/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          linked_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/linked_registrations/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/relationships/linked_registrations/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/logs/',
                                meta: {},
                              },
                            },
                          },
                          parent: { data: null },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/preprints/',
                                meta: {},
                              },
                            },
                          },
                          region: {
                            data: { id: 'us', type: 'regions' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/regions/us/', meta: {} },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/registrations/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            data: { id: '2vewn', type: 'nodes' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/2vewn/', meta: {} },
                            },
                          },
                          settings: {
                            data: { id: '2vewn', type: 'nodes' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/settings/',
                                meta: {},
                              },
                            },
                          },
                          storage: {
                            data: { id: '2vewn', type: 'nodes' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/storage/',
                                meta: {},
                              },
                            },
                          },
                          subjects: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/subjects/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/relationships/subjects/',
                                meta: {},
                              },
                            },
                          },
                          template_node: { data: null },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/2vewn/wikis/',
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
                      next: null,
                      prev: null,
                      self: 'https://api.osf.io/v2/collections/ux3nq/linked_nodes/',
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
      summary: 'List All Linked Nodes for a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    describeRoute({
      description:
        'List of all the node ids linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_relationships_create',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { id: 'guid0', type: 'nodes' },
                      { id: 'newid', type: 'nodes' },
                      { id: 'test2', type: 'nodes' },
                      { id: 'guid4', type: 'nodes' },
                    ],
                    links: {
                      html: 'https://api.osf.io/v2/collections/dse23/linked_nodes/',
                      self: 'https://api.osf.io/v2/collections/dse23/relationships/linked_nodes/',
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
      summary: 'Give a Sparse List of Node Ids',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    describeRoute({
      description:
        'This endpoint allow users to a add a node to a collection by issuing a POST request.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_relationships',
      responses: {
        '201': {
          content: { 'application/json': { examples: { response: { value: null } } } },
          description: 'Created',
        },
      },
      summary: 'Link Nodes to Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_nodes' },
                { id: 'newid', type: 'linked_nodes' },
                { id: 'test2', type: 'linked_nodes' },
                { id: 'guid4', type: 'linked_nodes' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_nodes/relationships/',
    describeRoute({
      description:
        '\nThis removes associated nodes from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove nodes from this collection.\n#### Returns\nNothing in the response body.',
      operationId: 'collections_linked_nodes_relationships_delete',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: null } } } },
          description: 'OK',
        },
      },
      summary: 'Remove Nodes From Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_nodes' },
                { id: 'newid', type: 'linked_nodes' },
                { id: 'test2', type: 'linked_nodes' },
                { id: 'guid4', type: 'linked_nodes' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_preprints/',
    describeRoute({
      description:
        'List of all preprints linked to the given collection.\n#### Permissions\nThis returns all public preprints associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_preprints_list',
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
                          current_user_permissions: [],
                          date_created: '2020-12-10T13:55:03.994648Z',
                          date_last_transitioned: '2020-12-10T13:55:05.046084Z',
                          date_modified: '2020-12-10T13:55:05.252565Z',
                          date_published: '2020-12-10T13:55:05.046084Z',
                          date_withdrawn: null,
                          description:
                            'Research physical language morning consumer front population.',
                          doi: '10.123/0',
                          is_preprint_orphan: false,
                          is_published: true,
                          license_record: null,
                          original_publication_date: null,
                          preprint_doi_created: '2020-12-10T13:55:05.230155Z',
                          public: true,
                          reviews_state: 'accepted',
                          tags: [],
                          title: 'A Good Preprint Title',
                        },
                        id: 'zjxhs',
                        links: {
                          doi: 'https://doi.org/10.123/0',
                          html: 'https://osf.io/preprints/slug1/zjxhs/',
                          preprint_doi: 'https://doi.org/None/FK2osf.io/zjxhs',
                          self: 'https://api.osf.io/v2/preprints/zjxhs/',
                        },
                        relationships: {
                          bibliographic_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/bibliographic_contributors/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            data: { id: 'zjxhs', type: 'preprints' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/citation/',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/files/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          license: { data: null },
                          node: {
                            links: {
                              self: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/relationships/node/',
                                meta: {},
                              },
                            },
                          },
                          primary_file: {
                            data: { id: '5fd228b8e64e1300aa99ee17', type: 'files' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/files/5fd228b8e64e1300aa99ee17/',
                                meta: {},
                              },
                            },
                          },
                          provider: {
                            data: { id: 'slug1', type: 'preprint-providers' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/providers/preprints/slug1/',
                                meta: {},
                              },
                            },
                          },
                          requests: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/requests/',
                                meta: {},
                              },
                            },
                          },
                          review_actions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/review_actions/',
                                meta: {},
                              },
                            },
                          },
                          subjects: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/zjxhs/subjects/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'preprints',
                      },
                    ],
                  },
                },
              },
            },
            links: {
              examples: {
                response: {
                  value: {
                    first: null,
                    last: null,
                    next: null,
                    prev: null,
                    self: 'https://api.osf.io/v2/collections/nywr6/linked_preprints/',
                  },
                },
              },
            },
            meta: {
              examples: { response: { value: { per_page: 10, total: 1, version: '2.20' } } },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List All Linked Preprints for a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    describeRoute({
      description:
        'List of all registrations linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_registrations_list',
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
                          access_requests_enabled: false,
                          analytics_key: null,
                          archiving: false,
                          article_doi: null,
                          category: 'project',
                          collection: false,
                          current_user_can_comment: true,
                          current_user_is_contributor: false,
                          current_user_is_contributor_or_group_member: false,
                          current_user_permissions: [],
                          custom_citation: '',
                          date_created: '2020-12-10T14:36:42.195364Z',
                          date_modified: '2020-12-10T14:36:39.925278Z',
                          date_registered: '2020-12-10T14:36:42.166193Z',
                          date_withdrawn: null,
                          description: 'Half believe though on significant.',
                          embargo_end_date: null,
                          embargoed: false,
                          fork: false,
                          node_license: null,
                          pending_embargo_approval: false,
                          pending_embargo_termination_approval: false,
                          pending_registration_approval: false,
                          pending_withdrawal: false,
                          preprint: false,
                          public: true,
                          registered_meta: {},
                          registration: true,
                          registration_responses: { summary: '' },
                          registration_supplement: 'Open-Ended Registration',
                          reviews_state: 'initial',
                          tags: [],
                          title: 'A Good Registration Title',
                          wiki_enabled: true,
                          withdrawal_justification: null,
                          withdrawn: false,
                        },
                        id: 'qrwhu',
                        links: {
                          html: 'https://osf.io/qrwhu/',
                          self: 'https://api.osf.io/v2/registrations/qrwhu/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          bibliographic_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/bibliographic_contributors/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            data: { id: 'qrwhu', type: 'registrations' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/comments/?filter%5Btarget%5D=qrwhu',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/files/',
                                meta: {},
                              },
                            },
                          },
                          forked_from: { data: null },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          implicit_contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/implicit_contributors/',
                                meta: {},
                              },
                            },
                          },
                          license: { data: null },
                          linked_by_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/linked_by_nodes/',
                                meta: {},
                              },
                            },
                          },
                          linked_by_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/linked_by_registrations/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          linked_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/linked_registrations/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/relationships/linked_registrations/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/logs/',
                                meta: {},
                              },
                            },
                          },
                          parent: { data: null },
                          provider: {
                            data: { id: 'osf', type: 'registration-providers' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/providers/registrations/osf/',
                                meta: {},
                              },
                            },
                          },
                          region: {
                            data: { id: 'us', type: 'regions' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/regions/us/', meta: {} },
                            },
                          },
                          registered_by: {
                            data: { id: '9hr6c', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/9hr6c/', meta: {} },
                            },
                          },
                          registered_from: {
                            data: { id: '4gnbx', type: 'nodes' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/4gnbx/', meta: {} },
                            },
                          },
                          registration_schema: {
                            data: { id: '5fa1bb678ccd39001e96c32b', type: 'registration-schemas' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/schemas/registrations/5fa1bb678ccd39001e96c32b/',
                                meta: {},
                              },
                            },
                          },
                          requests: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/requests/',
                                meta: {},
                              },
                            },
                          },
                          review_actions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/actions/',
                                meta: {},
                              },
                            },
                          },
                          root: {
                            data: { id: 'qrwhu', type: 'registrations' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/',
                                meta: {},
                              },
                            },
                          },
                          storage: {
                            data: { id: 'qrwhu', type: 'nodes' },
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/qrwhu/storage/',
                                meta: {},
                              },
                            },
                          },
                          subjects: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/subjects/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/relationships/subjects/',
                                meta: {},
                              },
                            },
                          },
                          template_node: { data: null },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/qrwhu/wikis/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'registrations',
                      },
                    ],
                  },
                },
              },
            },
            links: {
              examples: {
                response: {
                  value: {
                    first: null,
                    last: null,
                    next: null,
                    prev: null,
                    self: 'https://api.osf.io/v2/collections/nywr6/linked_registrations/',
                  },
                },
              },
            },
            meta: {
              examples: { response: { value: { per_page: 10, total: 1, version: '2.20' } } },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List All Linked Registrations for a Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    describeRoute({
      description:
        'List of all the registration ids linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_registrations_relationships_create',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { id: 'guid0', type: 'registrations' },
                      { id: 'newid', type: 'registrations' },
                      { id: 'test2', type: 'registrations' },
                      { id: 'guid4', type: 'registrations' },
                    ],
                    links: {
                      html: 'https://api.osf.io/v2/collections/dse23/linked_registrations/',
                      self: 'https://api.osf.io/v2/collections/dse23/relationships/linked_registrations/',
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
      summary: 'Give a Sparse List of Registrations Ids',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    describeRoute({
      description:
        'This endpoint allow users to a add a registration to a collection by issuing a POST request.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_registrations_relationships',
      responses: {
        '201': {
          content: { 'application/json': { examples: { response: { value: null } } } },
          description: 'Created',
        },
      },
      summary: 'Link Registrations to Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_registrations' },
                { id: 'newid', type: 'linked_registrations' },
                { id: 'test2', type: 'linked_registrations' },
                { id: 'guid4', type: 'linked_registrations' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships/',
    describeRoute({
      description:
        '\nThis removes associated registrations from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove registrations from this collection.\n#### Returns\nNothing in the response body.',
      operationId: 'collections_linked_registrations_relationships_delete',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: null } } } },
          description: 'OK',
        },
      },
      summary: 'Remove Registrations From Collection',
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: [
                { id: 'guid0', type: 'linked_registrations' },
                { id: 'newid', type: 'linked_registrations' },
                { id: 'test2', type: 'linked_registrations' },
                { id: 'guid4', type: 'linked_registrations' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
