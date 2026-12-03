import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const preprintProvidersHandler = new Hono()
  .get(
    '/preprint_providers/',
    describeRoute({
      description:
        '\nA paginated list of all preprint providers. The returned preprint providers are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprint providers that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/?filter[id]=osf.\n\nPreprint Providers may be filtered by their `id`, `name`,  and `description`',
      operationId: 'preprint_provider_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        advisory_board: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The HTML representation of the preprint provider's advisory board.",
                            readOnly: true,
                          }),
                        ),
                        banner_path: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A static path to the preprint provider's banner image. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The description of the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        domain: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's domain, if the provider is using a domain to for their preprint service.",
                            readOnly: true,
                          }),
                        ),
                        domain_redirect_enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether or not redirects are enabled for the provider's domain.",
                            readOnly: true,
                          }),
                        ),
                        email_contact: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's contact email address. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        email_support: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The preprint providers's support email address.",
                            readOnly: true,
                          }),
                        ),
                        example: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The GUID for an example preprint from this preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        logo_path: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A static path to the preprint provider's logo image. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        social_facebook: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's Facebook account ID. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        social_instagram: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's Instagram account ID. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        subjects_acceptable: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A nested array structure defining allowed subjects for this preprint provider, in the BePress taxonomy.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the preprint provider entity.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The identifier of the preprint provider entity.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        external_url: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the external website for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        preprints: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the preprint list page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'Links to alternative representations of the preprint entity.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.optionalKey(
                      Schema.Struct({
                        licenses_acceptable: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to licenses the preprint provider allows.',
                            readOnly: true,
                          }),
                        ),
                        preprints: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A link to the preprint list page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        taxonomies: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the taxonomies the preprint provider allows.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'Links to other entities or entity collections that have a relationship to the preprint provider.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The type identifier of the preprint provider entity (`preprint_providers`).',
                        readOnly: true,
                      }),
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
                          advisory_board: '',
                          banner_path: '/static/img/preprint_providers/cos-logo.png',
                          description: 'A scholarly commons to connect the entire research cycle',
                          domain: 'osf.io',
                          email_contact: '',
                          email_support: '',
                          example: 'khbvy',
                          header_text: '',
                          logo_path: '/static/img/preprint_providers/cos-logo.png',
                          name: 'Open Science Framework',
                          social_facebook: '',
                          social_instagram: '',
                          social_twitter: '',
                          subjects_acceptable: [],
                        },
                        id: 'osf',
                        links: {
                          external_url: 'https://osf.io/preprints/',
                          preprints: 'https://api.osf.io/v2/preprint_providers/osf/preprints/',
                          self: 'https://api.osf.io/v2/preprint_providers/osf/',
                        },
                        relationships: {
                          licenses_acceptable: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprint_providers/osf/licenses/',
                                meta: {},
                              },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprint_providers/osf/preprints/',
                                meta: {},
                              },
                            },
                          },
                          taxonomies: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprint_providers/osf/taxonomies/',
                                meta: {},
                              },
                            },
                          },
                        },
                        type: 'preprint_providers',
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
      summary: 'List all preprint providers',
      tags: ['Preprint Providers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/',
    describeRoute({
      description:
        'Retrieves the details of a preprint provider.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint provider, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Acceptable Subjects Structure\nEach preprint provider specifies acceptable subjects.\n`subjects_acceptable` is an array found in `attributes`.\nSubjects consist of general parent subjects (e.g., Engineering), more specific child subjects (e.g., Aerospace Engineering), and even more specific grandchild subjects (e.g., Aerodynamics and Fluid Mechanics). Subjects can only be nested 3 deep.\n\n\n    "subjects_acceptable": [\n        [\n            [\n                # Parent Subject:\n                # Architecture\n                "584240d954be81056ceca9e5",\n\n                # Child Subject:\n                # Architectural Engineering\n                "584240da54be81056cecac87"\n            ],\n            # Include all Architectural Engineering\'s children:\n            true\n        ],\n        [\n            [\n                # Parent Subject:\n                # Engineering\n                "584240da54be81056cecaca9",\n\n                # Child Subject:\n                # Aerospace Engineering\n                "584240db54be81056cecacd6",\n\n                # Grandchild Subject:\n                # Aerodynamics and Fluid Mechanics\n                "584240da54be81056cecaa74"\n            ],\n            # All nestings 3 deep must be false\n            false\n        ]\n    ]\n\nThe above structure would allow Architecture, Architectural Engineering, all of Architectural Engineering\'s children, Engineering, Aerospace Engineering, and Aerodynamics and Fluid Mechanics.',
      operationId: 'preprint_provider_detail',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        advisory_board: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The HTML representation of the preprint provider's advisory board.",
                            readOnly: true,
                          }),
                        ),
                        banner_path: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A static path to the preprint provider's banner image. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The description of the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        domain: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's domain, if the provider is using a domain to for their preprint service.",
                            readOnly: true,
                          }),
                        ),
                        domain_redirect_enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether or not redirects are enabled for the provider's domain.",
                            readOnly: true,
                          }),
                        ),
                        email_contact: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's contact email address. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        email_support: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The preprint providers's support email address.",
                            readOnly: true,
                          }),
                        ),
                        example: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The GUID for an example preprint from this preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        logo_path: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A static path to the preprint provider's logo image. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        social_facebook: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's Facebook account ID. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        social_instagram: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The preprint provider's Instagram account ID. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        subjects_acceptable: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A nested array structure defining allowed subjects for this preprint provider, in the BePress taxonomy.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the preprint provider entity.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The identifier of the preprint provider entity.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        external_url: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the external website for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        preprints: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description:
                              'A link to the preprint list page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'Links to alternative representations of the preprint entity.',
                        readOnly: true,
                      }),
                    ),
                    relationships: Schema.optionalKey(
                      Schema.Struct({
                        licenses_acceptable: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to licenses the preprint provider allows.',
                            readOnly: true,
                          }),
                        ),
                        preprints: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A link to the preprint list page for the preprint provider.',
                            readOnly: true,
                          }),
                        ),
                        taxonomies: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the taxonomies the preprint provider allows.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'Links to other entities or entity collections that have a relationship to the preprint provider.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The type identifier of the preprint provider entity (`preprint_providers`).',
                        readOnly: true,
                      }),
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
                        advisory_board: '',
                        banner_path: '/static/img/preprint_providers/cos-logo.png',
                        description: 'A scholarly commons to connect the entire research cycle',
                        domain: 'osf.io',
                        email_contact: '',
                        email_support: '',
                        example: 'khbvy',
                        header_text: '',
                        logo_path: '/static/img/preprint_providers/cos-logo.png',
                        name: 'Open Science Framework',
                        social_facebook: '',
                        social_instagram: '',
                        social_twitter: '',
                        subjects_acceptable: [],
                      },
                      id: 'osf',
                      links: {
                        external_url: 'https://osf.io/preprints/',
                        preprints: 'https://api.osf.io/v2/preprint_providers/osf/preprints/',
                        self: 'https://api.osf.io/v2/preprint_providers/osf/',
                      },
                      relationships: {
                        licenses_acceptable: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprint_providers/osf/licenses/',
                              meta: {},
                            },
                          },
                        },
                        preprints: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprint_providers/osf/preprints/',
                              meta: {},
                            },
                          },
                        },
                        taxonomies: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprint_providers/osf/taxonomies/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'preprint_providers',
                    },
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
      summary: 'Retrieve a preprint provider',
      tags: ['Preprint Providers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    describeRoute({
      description:
        '\nA paginated list of the licenses allowed by a preprint provider.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprint_provider_licenses_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Name of the license.',
                            readOnly: true,
                          }),
                        ),
                        required_fields: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({
                              description: 'Individual fields required by this license.',
                              readOnly: true,
                            }),
                          ).annotate({
                            description:
                              'Fields required for this license (provided to help front-end validators). Maps to properties on the NodeLicense model.',
                            readOnly: true,
                          }),
                        ),
                        text: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Full text of the license.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the license.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The identifier of the license.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the license.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'URLs to alternative representations of the license.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The type identifier of the license (`license`).',
                        readOnly: true,
                      }),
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
                          name: 'No license',
                          required_fields: ['year', 'copyrightHolders'],
                          text: 'Copyright {{year}} {{copyrightHolders}}',
                        },
                        id: '563c1cf88c5e4a3877f9e965',
                        links: { self: 'https://api.osf.io/v2/licenses/563c1cf88c5e4a3877f9e965/' },
                        type: 'licenses',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 3 },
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
      summary: 'List all licenses',
      tags: ['Preprint Providers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    describeRoute({
      description:
        '\nA paginated list of preprints from the specified preprint provider. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary with keys that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprint_providers/osf/preprints/?filter[is_published]=true.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
      operationId: 'preprint_providers_preprints_list',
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
                          date_created: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time at which the preprint was created, as an iso8601 formatted timestamp.',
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
                                'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          date_published: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          doi: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                              readOnly: false,
                            }),
                          ),
                          is_preprint_orphan: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                              readOnly: true,
                            }),
                          ),
                          license_record: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                              readOnly: false,
                            }),
                          ),
                          subjects: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                              readOnly: false,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the preprint entity.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the preprint entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          doi: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'The URL representation of the DOI entered by the user for the preprint manuscript.',
                              readOnly: true,
                            }),
                          ),
                          html: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                              readOnly: true,
                            }),
                          ),
                          preprint_doi: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'The URL representation of the OSF assigned DOI for the preprint.',
                              readOnly: true,
                            }),
                          ),
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for the preprint.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'URLs to alternative representations of the preprint entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.Struct({
                        bibliographic_contributors: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                            readOnly: false,
                          }),
                        ),
                        citation: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'A relationship to the citation of the preprint.',
                            readOnly: true,
                          }),
                        ),
                        identifiers: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A relationship to the identifiers associated with the preprint.',
                            readOnly: true,
                          }),
                        ),
                        license: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A relationship to the license that has been applied to the preprint.',
                            readOnly: false,
                          }),
                        ),
                        node: Schema.String.annotate({
                          description:
                            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                          readOnly: false,
                        }),
                        primary_file: Schema.String.annotate({
                          description:
                            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                          readOnly: false,
                        }),
                        provider: Schema.String.annotate({
                          description:
                            'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                          readOnly: false,
                        }),
                      }).annotate({
                        description:
                          'URLs to other entities or entity collections that have a relationship to the preprint entity.',
                        readOnly: false,
                      }),
                      type: Schema.String.annotate({
                        description: 'The type identifier of the preprint entity (`preprints`).',
                        readOnly: false,
                      }),
                    }).annotate({
                      jsonSchemaExamples: [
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
                          date_created: '2017-02-03T06:16:57.129000',
                          date_modified: '2017-02-03T06:19:00.158000',
                          date_published: '2017-02-03T06:18:59.788000',
                          doi: null,
                          is_preprint_orphan: false,
                          is_published: true,
                          license_record: { copyright_holders: [], year: '2017' },
                          subjects: [
                            [
                              {
                                id: '584240da54be81056cecac48',
                                text: 'Social and Behavioral Sciences',
                              },
                              { id: '584240da54be81056cecac1a', text: 'Political Science' },
                            ],
                          ],
                        },
                        id: 'hqb2p',
                        links: {
                          html: 'https://osf.io/preprints/socarxiv/hqb2p/',
                          self: 'https://api.osf.io/v2/preprints/hqb2p/',
                        },
                        relationships: {
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/hqb2p/citation/',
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
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/5xuck/', meta: {} },
                            },
                          },
                          primary_file: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/files/5894204f594d900200ed23f2/',
                                meta: {},
                              },
                            },
                          },
                          provider: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprint_providers/socarxiv/',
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
                      last: 'https://api.osf.io/v2/preprints/?page=172',
                      meta: { per_page: 10, total: 1720 },
                      next: 'https://api.osf.io/v2/preprints/?page=2',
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
      tags: ['Preprint Providers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    describeRoute({
      description:
        '\nA paginated list of the taxonomies for a preprint provider. The returned preprint providers taxonomies are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprint providers. Each resource in the array is a separate preprint provider object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprint_provider_taxonomies_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.optionalKey(
                      Schema.Struct({
                        child_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The number of children this taxonomy contains.',
                            readOnly: true,
                          }),
                        ),
                        parents: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              "An array of JSON objects containing keys for `text` (name) and `id` (unique identifier) of this taxonomy's parents",
                            readOnly: true,
                          }),
                        ),
                        text: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The text name of the taxonomy',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'The properties of the taxonomy entity.',
                        readOnly: true,
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The identifier of the taxonomy entity.',
                        readOnly: true,
                      }),
                    ),
                    links: Schema.optionalKey(
                      Schema.Struct({
                        parents: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              "An array of links to to this taxonomy's parents. This field is deprecated as of verson 2.4.",
                            readOnly: true,
                          }),
                        ),
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'A link to the detail page for the taxonomy.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description: 'URLs to alternative representations of the taxonomy entity.',
                        readOnly: true,
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The type identifier of the taxonomy entity (`taxonomies`).',
                        readOnly: true,
                      }),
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
                          child_count: 0,
                          parents: [{ id: '584240d954be81056ceca97a', text: 'Philosophy' }],
                          text: 'History of Philosophy',
                        },
                        id: '584240d854be81056ceca838',
                        links: {
                          parents: ['https://api.osf.io/v2/taxonomies/584240d954be81056ceca97a/'],
                          self: 'https://api.osf.io/v2/taxonomies/584240d854be81056ceca838/',
                        },
                        type: 'taxonomies',
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/preprint_providers/osf/taxonomies/?page=122',
                      meta: { per_page: 10, total: 1217 },
                      next: 'https://api.osf.io/v2/preprint_providers/osf/taxonomies/?page=2',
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
      summary: 'List all taxonomies',
      tags: ['Preprint Providers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
