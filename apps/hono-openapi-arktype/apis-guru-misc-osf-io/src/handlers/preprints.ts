import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const preprintsHandler = new Hono()
  .get(
    '/preprints/',
    describeRoute({
      description:
        '\nA paginated list of preprints from all preprint providers. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a separate preprint object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/?filter[provider]=socarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.',
      operationId: 'preprints_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type(
                  type({
                    'attributes?': type({
                      'date_created?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                      ),
                      'date_modified?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                      ),
                      'date_published?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                      ),
                      'doi?': type('string').describe(
                        'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                      ),
                      'is_preprint_orphan?': type('boolean').describe(
                        "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                      ),
                      'license_record?': type('string').describe(
                        'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                      ),
                      'subjects?': type('string[]').describe(
                        'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                      ),
                    }).describe('The properties of the preprint entity.'),
                    'id?': type('string').describe('The identifier of the preprint entity.'),
                    'links?': type({
                      'doi?': type('string.url').describe(
                        'The URL representation of the DOI entered by the user for the preprint manuscript.',
                      ),
                      'html?': type('string.url').describe(
                        'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                      ),
                      'preprint_doi?': type('string.url').describe(
                        'The URL representation of the OSF assigned DOI for the preprint.',
                      ),
                      'self?': type('string.url').describe(
                        'A link to the detail page for the preprint.',
                      ),
                    }).describe('URLs to alternative representations of the preprint entity.'),
                    relationships: type({
                      'bibliographic_contributors?': type('string').describe(
                        'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                      ),
                      'citation?': type('string').describe(
                        'A relationship to the citation of the preprint.',
                      ),
                      'identifiers?': type('string').describe(
                        'A relationship to the identifiers associated with the preprint.',
                      ),
                      'license?': type('string').describe(
                        'A relationship to the license that has been applied to the preprint.',
                      ),
                      node: type('string').describe(
                        'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                      ),
                      primary_file: type('string').describe(
                        "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                      ),
                      provider: type('string').describe(
                        'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                      ),
                    }).describe(
                      'URLs to other entities or entity collections that have a relationship to the preprint entity.',
                    ),
                    type: type('string').describe(
                      'The type identifier of the preprint entity (`preprints`).',
                    ),
                  }),
                ).array(),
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
                          preprint_doi: 'https://dx.doi.org/10.5072/FK2OSF.IO/HQB2P',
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
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/preprints/hqb2p/identifiers/',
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
      tags: ['Preprints'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/preprints/',
    describeRoute({
      description:
        'Creates a new preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the created preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'preprints_create',
      responses: { '201': { description: 'Success' } },
      summary: 'Create a preprint',
      tags: ['Preprints'],
    }),
    validator(
      'json',
      type({
        'attributes?': type({
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
          ),
          'date_published?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was published, as an iso8601 formatted timestamp.',
          ),
          'doi?': type('string').describe(
            'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
          ),
          'is_preprint_orphan?': type('boolean').describe(
            "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
          ),
          'license_record?': type('string').describe(
            'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
          ),
          'subjects?': type('string[]').describe(
            'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
          ),
        }).describe('The properties of the preprint entity.'),
        'id?': type('string').describe('The identifier of the preprint entity.'),
        'links?': type({
          'doi?': type('string.url').describe(
            'The URL representation of the DOI entered by the user for the preprint manuscript.',
          ),
          'html?': type('string.url').describe(
            'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
          ),
          'preprint_doi?': type('string.url').describe(
            'The URL representation of the OSF assigned DOI for the preprint.',
          ),
          'self?': type('string.url').describe('A link to the detail page for the preprint.'),
        }).describe('URLs to alternative representations of the preprint entity.'),
        relationships: type({
          'bibliographic_contributors?': type('string').describe(
            'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
          ),
          'citation?': type('string').describe('A relationship to the citation of the preprint.'),
          'identifiers?': type('string').describe(
            'A relationship to the identifiers associated with the preprint.',
          ),
          'license?': type('string').describe(
            'A relationship to the license that has been applied to the preprint.',
          ),
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          primary_file: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
          provider: type('string').describe(
            'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the preprint entity.',
        ),
        type: type('string').describe('The type identifier of the preprint entity (`preprints`).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/',
    describeRoute({
      description:
        'Retrieves the details of a preprint.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'attributes?': type({
                    'date_created?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                    ),
                    'date_modified?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                    ),
                    'date_published?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                    ),
                    'doi?': type('string').describe(
                      'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                    ),
                    'is_preprint_orphan?': type('boolean').describe(
                      "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                    ),
                    'license_record?': type('string').describe(
                      'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                    ),
                    'subjects?': type('string[]').describe(
                      'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                    ),
                  }).describe('The properties of the preprint entity.'),
                  'id?': type('string').describe('The identifier of the preprint entity.'),
                  'links?': type({
                    'doi?': type('string.url').describe(
                      'The URL representation of the DOI entered by the user for the preprint manuscript.',
                    ),
                    'html?': type('string.url').describe(
                      'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                    ),
                    'preprint_doi?': type('string.url').describe(
                      'The URL representation of the OSF assigned DOI for the preprint.',
                    ),
                    'self?': type('string.url').describe(
                      'A link to the detail page for the preprint.',
                    ),
                  }).describe('URLs to alternative representations of the preprint entity.'),
                  relationships: type({
                    'bibliographic_contributors?': type('string').describe(
                      'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                    ),
                    'citation?': type('string').describe(
                      'A relationship to the citation of the preprint.',
                    ),
                    'identifiers?': type('string').describe(
                      'A relationship to the identifiers associated with the preprint.',
                    ),
                    'license?': type('string').describe(
                      'A relationship to the license that has been applied to the preprint.',
                    ),
                    node: type('string').describe(
                      'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                    ),
                    primary_file: type('string').describe(
                      "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                    ),
                    provider: type('string').describe(
                      'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                    ),
                  }).describe(
                    'URLs to other entities or entity collections that have a relationship to the preprint entity.',
                  ),
                  type: type('string').describe(
                    'The type identifier of the preprint entity (`preprints`).',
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
                        preprint_doi: 'https://dx.doi.org/10.5072/FK2OSF.IO/KHBVY',
                        self: 'https://api.osf.io/v2/preprints/khbvy/',
                      },
                      relationships: {
                        bibliographic_contributors: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprints/khbvy/bibliographic_contributors',
                              meta: {},
                            },
                          },
                        },
                        citation: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprints/khbvy/citation/',
                              meta: {},
                            },
                          },
                        },
                        identifiers: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/preprints/khbvy/identifiers/',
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
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a preprint',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/preprints/:preprint_id/',
    describeRoute({
      description:
        'Updates the specified preprint by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated preprint, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes]() to understand why this request may have failed.',
      operationId: 'preprints_partial_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a preprint',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/bibliographic_contributors/',
    describeRoute({
      description:
        'A paginated list of the Preprint\'s Bibliographic Contributors, sorted by their index.\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'preprints_bibliographic_contributors_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type(
                  type({
                    'attributes?': type({
                      'bibliographic?': type('boolean').describe(
                        'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                      ),
                      'index?': type('number.integer').describe(
                        "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                      ),
                      'permission?': type("'read' | 'write' | 'admin'").describe(
                        "The permission level of the contributor. The default value is 'write'.",
                      ),
                      'unregistered_contributor?': type('string').describe(
                        'The assigned name of the contributor if the contributor has not yet claimed their account.',
                      ),
                    }).describe('The properties of the contributor entity.'),
                    'id?': type('string').describe(
                      'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
                    ),
                    'links?': type({
                      'self?': type('string.url').describe(
                        'A link to the the canonical API endpoint for the contributor.',
                      ),
                    }).describe('URLs to alternative representations of the contributor entity.'),
                    relationships: type({
                      node: type('string').describe(
                        'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                      ),
                      user: type('string').describe(
                        "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                      ),
                    }).describe(
                      'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                    ),
                    type: type('string').describe(
                      'The type identifier of the contributor entity (`contributors`).',
                    ),
                  }),
                ).array(),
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
                                accepted_terms_of_service: true,
                                active: true,
                                can_view_reviews: [],
                                date_registered: '2022-01-13T13:47:07.685511',
                                education: [],
                                employment: [],
                                family_name: 'Mercury0',
                                full_name: 'Freddie Mercury0',
                                given_name: 'Freddie',
                                locale: 'en_US',
                                middle_names: '',
                                social: {},
                                suffix: '',
                                timezone: 'Etc/UTC',
                              },
                              id: 'fgvc6',
                              links: {
                                html: 'https://osf.io/fgvc6/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/a61b3827662ddbc604c78e1c8f6a3636?d=identicon',
                                self: 'https://api.osf.io/v2/users/fgvc6/',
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
                                      href: 'https://api.osf.io/v2/users/fgvc6/settings/emails/',
                                      meta: {},
                                    },
                                  },
                                },
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                                settings: {
                                  data: { id: 'fgvc6', type: 'user-settings' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/settings/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'bg8v7-fgvc6',
                        links: {
                          self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/fgvc6/',
                        },
                        relationships: {
                          preprint: {
                            data: { id: 'bg8v7', type: 'preprints' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                            },
                          },
                          users: {
                            data: { id: 'fgvc6', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/fgvc6/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                      {
                        attributes: {
                          bibliographic: true,
                          index: 1,
                          permission: 'write',
                          unregistered_contributor: null,
                        },
                        embeds: {
                          users: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2022-05-04T19:39:33.138339',
                                education: [],
                                employment: [],
                                family_name: 'Mercury1',
                                full_name: 'Freddie Mercury1',
                                given_name: 'Freddie',
                                locale: 'en_US',
                                middle_names: '',
                                social: {},
                                suffix: '',
                                timezone: 'Etc/UTC',
                              },
                              id: 'faqpw',
                              links: {
                                html: 'https://osf.io/faqpw/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/c9ac5d6cc7964ba7eb2bb96f877bc983?d=identicon',
                                self: 'https://api.osf.io/v2/users/faqpw/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/faqpw/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'bg8v7-faqpw',
                        links: {
                          self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/faqpw/',
                        },
                        relationships: {
                          preprint: {
                            data: { id: 'bg8v7', type: 'preprints' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                            },
                          },
                          users: {
                            data: { id: 'faqpw', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/faqpw/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2, total_bibliographic: 2 },
                      next: null,
                      prev: null,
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
      summary: 'List all Bibliographic Contributors',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/citation/',
    describeRoute({
      description:
        'The citation details for a preprint, in CSL format.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the details necessary for the preprint citation.',
      operationId: 'preprints_citation_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'attributes?': type({
                    'author?': type('string').describe(
                      'The list of bibliographic authors, represented as dictionaries of their given and family names, for the entitiy being cited.',
                    ),
                    'doi?': type('string').describe(
                      'The DOI for the entity being cited, if one exists.',
                    ),
                    'publisher?': type('string').describe(
                      "The publisher of the entity being cited. For nodes and registrations, the publisher is the 'Open Science Framework'. For preprints, the publisher is the same as the preprint provider.",
                    ),
                    'title?': type('string').describe('The title of the entity being cited.'),
                  }).describe('The properties of the citation entity.'),
                  'id?': type('string').describe('The identifier of the entity being cited.'),
                  'links?': type({
                    'self?': type('string.url').describe(
                      'A link to the entity that is being cited.',
                    ),
                  }).describe('URLs to alternative representations of the citation entity.'),
                  'type?': type('string').describe(
                    'The type identifier of the citation entity (either `node-citation`, `preprint-citation`, or `registration-citation`).',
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
                        author: [
                          { family: 'Kidwell', given: 'Mallory' },
                          { family: 'Lazarevic', given: 'Ljiljana B' },
                          { family: 'Baranski', given: 'Erica' },
                          { family: 'Hardwicke', given: 'Tom E' },
                          { family: 'Piechowski', given: 'Sarah' },
                          { family: 'Falkenberg', given: 'Lina-Sophia' },
                          { family: 'Kennett', given: 'Curtis A' },
                          { family: 'Slowik', given: 'Agnieszka' },
                          { family: 'Sonnleitner', given: 'Carina' },
                          { family: 'Hess-Holden', given: 'Chelsey L' },
                          { family: 'Errington', given: 'Timothy M' },
                          { family: 'Fiedler', given: 'Susann' },
                          { family: 'Nosek', given: 'Brian A' },
                        ],
                        publisher: 'Open Science Framework',
                        title:
                          'Badges to Acknowledge Open Practices: A Simple, Low-Cost, Effective Method for Increasing Transparency',
                        type: 'webpage',
                      },
                      id: 'khbvy',
                      links: { self: 'osf.io/khbvy' },
                      type: 'preprint-citation',
                    },
                  },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Retrieve citation details',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/citation/:style_id/',
    describeRoute({
      description:
        'The citation for a preprint in a specific style.\n#### Returns\nReturns a JSON object with a `data` key that contains the representation of the preprint citation, in the requested style.',
      operationId: 'preprints_citation_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'attributes?': type({
                    'citation?': type('string').describe(
                      'The complete entity citation in the requested style.',
                    ),
                  }).describe('The properties of the citation style entity.'),
                  'id?': type('string').describe('The identifier of the citation style, e.g. APA.'),
                  'type?': type('string').describe(
                    'The type identifier of the citation style entity (`styled-citations`).',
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
                        citation:
                          'Kidwell, M., Lazarevic, L. B., Baranski, E., Hardwicke, T. E., Piechowski, S., Falkenberg, L.-S., … Nosek, B. A. (2016, August 29). Badges to Acknowledge Open Practices: A Simple, Low-Cost, Effective Method for Increasing Transparency. http://doi.org/10.1371/journal.pbio.1002456',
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
          description: '',
        },
      },
      summary: 'Retrieve a styled citation',
      tags: ['Preprints'],
    }),
    validator('param', type({ style_id: 'string', preprint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/contributors/',
    describeRoute({
      description:
        'A paginated list of the Preprint\'s Contributors, sorted by their index.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of Contributors, the user relationship will not be exposed and the Contributor ID will be an empty string.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 contributors. Each resource in the array contains the full representation of the contributor, meaning additional requests to a contributor\'s detail view are not necessary. Additionally, the full representation of the user this contributor represents is automatically embedded within the `data` key of the response.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include contributors that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/preprints/y9jdt/contributors/?filter[bibliographic]=true.\n\nContributors may be filtered by their `bibliographic` and `permission` attributes.',
      operationId: 'preprints_contributors_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type(
                  type({
                    'attributes?': type({
                      'bibliographic?': type('boolean').describe(
                        'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                      ),
                      'index?': type('number.integer').describe(
                        "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                      ),
                      'permission?': type("'read' | 'write' | 'admin'").describe(
                        "The permission level of the contributor. The default value is 'write'.",
                      ),
                      'unregistered_contributor?': type('string').describe(
                        'The assigned name of the contributor if the contributor has not yet claimed their account.',
                      ),
                    }).describe('The properties of the contributor entity.'),
                    'id?': type('string').describe(
                      'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
                    ),
                    'links?': type({
                      'self?': type('string.url').describe(
                        'A link to the the canonical API endpoint for the contributor.',
                      ),
                    }).describe('URLs to alternative representations of the contributor entity.'),
                    relationships: type({
                      node: type('string').describe(
                        'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                      ),
                      user: type('string').describe(
                        "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                      ),
                    }).describe(
                      'URLs to other entities or entity collections that have a relationship to the contributor entity.',
                    ),
                    type: type('string').describe(
                      'The type identifier of the contributor entity (`contributors`).',
                    ),
                  }),
                ).array(),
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
                                accepted_terms_of_service: true,
                                active: true,
                                can_view_reviews: [],
                                date_registered: '2022-01-13T13:47:07.685511',
                                education: [],
                                employment: [],
                                family_name: 'Mercury0',
                                full_name: 'Freddie Mercury0',
                                given_name: 'Freddie',
                                locale: 'en_US',
                                middle_names: '',
                                social: {},
                                suffix: '',
                                timezone: 'Etc/UTC',
                              },
                              id: 'fgvc6',
                              links: {
                                html: 'https://osf.io/fgvc6/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/a61b3827662ddbc604c78e1c8f6a3636?d=identicon',
                                self: 'https://api.osf.io/v2/users/fgvc6/',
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
                                      href: 'https://api.osf.io/v2/users/fgvc6/settings/emails/',
                                      meta: {},
                                    },
                                  },
                                },
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                                settings: {
                                  data: { id: 'fgvc6', type: 'user-settings' },
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/fgvc6/settings/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'bg8v7-fgvc6',
                        links: {
                          self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/fgvc6/',
                        },
                        relationships: {
                          preprint: {
                            data: { id: 'bg8v7', type: 'preprints' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                            },
                          },
                          users: {
                            data: { id: 'fgvc6', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/fgvc6/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                      {
                        attributes: {
                          bibliographic: true,
                          index: 1,
                          permission: 'write',
                          unregistered_contributor: null,
                        },
                        embeds: {
                          users: {
                            data: {
                              attributes: {
                                active: true,
                                date_registered: '2022-05-04T19:39:33.138339',
                                education: [],
                                employment: [],
                                family_name: 'Mercury1',
                                full_name: 'Freddie Mercury1',
                                given_name: 'Freddie',
                                locale: 'en_US',
                                middle_names: '',
                                social: {},
                                suffix: '',
                                timezone: 'Etc/UTC',
                              },
                              id: 'faqpw',
                              links: {
                                html: 'https://osf.io/faqpw/',
                                profile_image:
                                  'https://secure.gravatar.com/avatar/c9ac5d6cc7964ba7eb2bb96f877bc983?d=identicon',
                                self: 'https://api.osf.io/v2/users/faqpw/',
                              },
                              relationships: {
                                groups: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/groups/',
                                      meta: {},
                                    },
                                  },
                                },
                                institutions: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/institutions/',
                                      meta: {},
                                    },
                                    self: {
                                      href: 'https://api.osf.io/v2/users/faqpw/relationships/institutions/',
                                      meta: {},
                                    },
                                  },
                                },
                                nodes: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/nodes/',
                                      meta: {},
                                    },
                                  },
                                },
                                preprints: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/preprints/',
                                      meta: {},
                                    },
                                  },
                                },
                                registrations: {
                                  links: {
                                    related: {
                                      href: 'https://api.osf.io/v2/users/faqpw/registrations/',
                                      meta: {},
                                    },
                                  },
                                },
                              },
                              type: 'users',
                            },
                          },
                        },
                        id: 'bg8v7-faqpw',
                        links: {
                          self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/faqpw/',
                        },
                        relationships: {
                          preprint: {
                            data: { id: 'bg8v7', type: 'preprints' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                            },
                          },
                          users: {
                            data: { id: 'faqpw', type: 'users' },
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/faqpw/', meta: {} },
                            },
                          },
                        },
                        type: 'contributors',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 2, total_bibliographic: 2 },
                      next: null,
                      prev: null,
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
      summary: 'List all Contributors for a Preprint',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/preprints/:preprint_id/contributors/',
    describeRoute({
      description:
        'Adds a contributor to a Preprint, effectively creating a relationship between the Preprint and a user.\n\nContributors are users who can make changes to the Preprint. Contributors with WRITE permissions may edit preprint details, and ADMIN Contributors may add or remove other Contributors.\n\nContributors are categorized as either "bibliographic" or "non-bibliographic" contributors. From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n#### Permissions\nOnly project administrators can add contributors to a Preprint.\n#### Required\nA relationship object with a `data` key, containing the `users` type and valid user ID is required.\n\nAll attributes describing the relationship between the Preprint and the user are optional.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the new contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_contributors_create',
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
                        index: 1,
                        permission: 'write',
                        unregistered_contributor: null,
                      },
                      embeds: {
                        users: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2022-05-04T19:39:33.138339',
                              education: [],
                              employment: [],
                              family_name: 'Mercury1',
                              full_name: 'Freddie Mercury1',
                              given_name: 'Freddie',
                              locale: 'en_US',
                              middle_names: '',
                              social: {},
                              suffix: '',
                              timezone: 'Etc/UTC',
                            },
                            id: 'faqpw',
                            links: {
                              html: 'https://osf.io/faqpw/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/c9ac5d6cc7964ba7eb2bb96f877bc983?d=identicon',
                              self: 'https://api.osf.io/v2/users/faqpw/',
                            },
                            relationships: {
                              groups: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/faqpw/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: 'bg8v7-faqpw',
                      links: { self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/faqpw/' },
                      relationships: {
                        preprint: {
                          data: { id: 'bg8v7', type: 'preprints' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                          },
                        },
                        users: {
                          data: { id: 'faqpw', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/faqpw/', meta: {} },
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
      summary: 'Create a Contributor',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string' })),
    validator(
      'json',
      type({
        'attributes?': type({
          'bibliographic?': type('boolean').describe(
            'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
          ),
          'index?': type('number.integer').describe(
            "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
          ),
          'permission?': type("'read' | 'write' | 'admin'").describe(
            "The permission level of the contributor. The default value is 'write'.",
          ),
          'unregistered_contributor?': type('string').describe(
            'The assigned name of the contributor if the contributor has not yet claimed their account.',
          ),
        }).describe('The properties of the contributor entity.'),
        'id?': type('string').describe(
          'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
        ),
        'links?': type({
          'self?': type('string.url').describe(
            'A link to the the canonical API endpoint for the contributor.',
          ),
        }).describe('URLs to alternative representations of the contributor entity.'),
        relationships: type({
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          user: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        type: type('string').describe(
          'The type identifier of the contributor entity (`contributors`).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/contributors/:user_id/',
    describeRoute({
      description:
        'Retrieves the details of a contributor on this Preprint.\nContributors are categorized as either "bibliographic" or "non-bibliographic". From a permissions standpoint, both are the same, but bibliographic contributors are included in citations and are listed on the project overview page on the OSF, while non-bibliographic contributors are not.\n\nNote that if an anonymous view_only key is being used to view the list of contributors, the user relationship will not be exposed and the contributor ID will be an empty string.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested contributor, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'preprints_contributor_read',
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
                        index: 1,
                        permission: 'write',
                        unregistered_contributor: null,
                      },
                      embeds: {
                        users: {
                          data: {
                            attributes: {
                              active: true,
                              date_registered: '2022-05-04T19:39:33.138339',
                              education: [],
                              employment: [],
                              family_name: 'Mercury1',
                              full_name: 'Freddie Mercury1',
                              given_name: 'Freddie',
                              locale: 'en_US',
                              middle_names: '',
                              social: {},
                              suffix: '',
                              timezone: 'Etc/UTC',
                            },
                            id: 'faqpw',
                            links: {
                              html: 'https://osf.io/faqpw/',
                              profile_image:
                                'https://secure.gravatar.com/avatar/c9ac5d6cc7964ba7eb2bb96f877bc983?d=identicon',
                              self: 'https://api.osf.io/v2/users/faqpw/',
                            },
                            relationships: {
                              groups: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/groups/',
                                    meta: {},
                                  },
                                },
                              },
                              institutions: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/institutions/',
                                    meta: {},
                                  },
                                  self: {
                                    href: 'https://api.osf.io/v2/users/faqpw/relationships/institutions/',
                                    meta: {},
                                  },
                                },
                              },
                              nodes: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/nodes/',
                                    meta: {},
                                  },
                                },
                              },
                              preprints: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/preprints/',
                                    meta: {},
                                  },
                                },
                              },
                              registrations: {
                                links: {
                                  related: {
                                    href: 'https://api.osf.io/v2/users/faqpw/registrations/',
                                    meta: {},
                                  },
                                },
                              },
                            },
                            type: 'users',
                          },
                        },
                      },
                      id: 'bg8v7-faqpw',
                      links: { self: 'https://api.osf.io/v2/preprints/bg8v7/contributors/faqpw/' },
                      relationships: {
                        preprint: {
                          data: { id: 'bg8v7', type: 'preprints' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/preprints/bg8v7/', meta: {} },
                          },
                        },
                        users: {
                          data: { id: 'faqpw', type: 'users' },
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/faqpw/', meta: {} },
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
          description: 'OK',
        },
      },
      summary: 'Retrieve a contributor',
      tags: ['Preprints'],
    }),
    validator('param', type({ preprint_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
