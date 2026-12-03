import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const usersHandler = new Hono()
  .get(
    '/users/',
    describeRoute({
      description:
        "\nA paginated list of all users registered on the OSF. The returned users are sorted by their `date_registered`, with the most recently registered users appearing first.\n\nThe subroute `/users/me/` is a special endpoint that always points to the currently logged-in user.\n#### Versioning\nAs of version `2.3`, merged users will not be returned from this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 users. Each resource in the array is a separate users object and contains the full representation of the user, meaning additional requests to a user's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/?filter[family_name]=Nosek.\n\nUsers may be filtered by their `id`, `full_name`, `given_name`, `middle_name`, or `family_name`.",
      operationId: 'users_list',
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
                          date_registered: '2014-06-15T17:39:06.701000',
                          family_name: 'Rollins',
                          full_name: 'Casey Rollins',
                          given_name: 'Casey',
                          locale: 'en_US',
                          middle_names: '',
                          suffix: '',
                          timezone: 'America/New_York',
                        },
                        id: 'q7fts',
                        links: {
                          html: 'https://osf.io/q7fts/',
                          profile_image:
                            'https://secure.gravatar.com/avatar/e9d9311ab2f5ab7492a86ac9adb5c8e9?d=identicon',
                          self: 'https://api.osf.io/v2/users/q7fts/',
                        },
                        relationships: {
                          institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/users/q7fts/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/users/q7fts/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/users/q7fts/nodes/',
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
                      last: 'https://api.osf.io/v2/users/?page=4337',
                      meta: { per_page: 10, total: 43370 },
                      next: 'https://api.osf.io/v2/users/?page=2',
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
      summary: 'List all users',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/',
    describeRoute({
      description:
        "Retrieves the details of a given users.\n\nThe returned information includes the user's bibliographic information and the date the user was registered.\n\nAdditionally, relationships to the list of institutions with which the user is affiliated, and to the list of nodes which the user contributes to (that the requesting user has permission to see) are returned.\n\nIf `me` is given as the `user_id` in the request path, the record of the currently logged-in user will be returned.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'users_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                          description: 'The suffix of the user, used for bibliographic citations.',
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
                          description: 'A link to the list of nodes the user is a contributor to.',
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
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        active: true,
                        date_registered: '2014-06-15T17:39:06.701000',
                        family_name: 'Rollins',
                        full_name: 'Casey Rollins',
                        given_name: 'Casey',
                        locale: 'en_US',
                        middle_names: '',
                        suffix: '',
                        timezone: 'America/New_York',
                      },
                      id: 'q7fts',
                      links: {
                        html: 'https://osf.io/q7fts/',
                        profile_image:
                          'https://secure.gravatar.com/avatar/e9d9311ab2f5ab7492a86ac9adb5c8e9?d=identicon',
                        self: 'https://api.osf.io/v2/users/q7fts/',
                      },
                      relationships: {
                        institutions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/users/q7fts/institutions/',
                              meta: {},
                            },
                            self: {
                              href: 'https://api.osf.io/v2/users/q7fts/relationships/institutions/',
                              meta: {},
                            },
                          },
                        },
                        nodes: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/users/q7fts/nodes/', meta: {} },
                          },
                        },
                      },
                      type: 'users',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/',
    describeRoute({
      description:
        'Updates a user by setting the values of the attributes specified in the request body. Any unspecified attributes will be left unchanged.\n\nUsers can be updated with either a **PUT** or **PATCH** request. The `full_name` field is mandatory in a **PUT** request, and optional in a **PATCH**.\n\n**Note**: if you make a PUT/PATCH request to the `/users/me/` endpoint, you must still provide your full user ID in the ID field of the request. We do not support using the `me` alias in request bodies at this time.\n#### Returns\nReturns a JSON object with a `data` key containing the new representation of the updated node, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'users_partial_update',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
                description: 'The family name of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            full_name: Schema.String.annotate({
              description: 'The full name of the user, used for display on the OSF.',
              readOnly: false,
            }),
            given_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The given name of the user, used for bibliographic citations.',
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
                description: 'The middle names of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            suffix: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The suffix of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description: "The user's timezone, e.g. 'Etc/UTC'.",
                readOnly: false,
              }),
            ),
          }).annotate({ description: 'The properties of the user entity.', readOnly: false }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the user entity.',
            readOnly: true,
          }),
          links: Schema.Struct({
            html: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "A link to the user's profile page on the OSF.",
                readOnly: true,
              }),
            ),
            profile_image: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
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
                description: 'A link to the list of institutions the user is affiliated with.',
                readOnly: true,
              }),
            ),
            nodes: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes the user is a contributor to.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/',
    describeRoute({
      description:
        '\nA paginated list of authorized user addons\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
      operationId: 'users_addons_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.Struct({
                        user_has_auth: Schema.Boolean.annotate({
                          description: 'Whether or not the user has access to this user addon.',
                          readOnly: true,
                        }),
                      }).annotate({
                        description: 'The properties of the user addon entity.',
                        readOnly: true,
                      }),
                      id: Schema.String.annotate({
                        description: 'The unique identifier of the user addon entity.',
                        readOnly: true,
                      }),
                      links: Schema.Struct({
                        accounts: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'A dictionary with addon_account id as key, an array of connected nodes and link to user account as value',
                            readOnly: true,
                          }),
                        ),
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'The canonical API endpoint to this user addon.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs to alternative representations of the user addon entity.',
                        readOnly: true,
                      }),
                      type: Schema.String.annotate({
                        description:
                          'The type identifier of the user addon entity (`user_addons`).',
                        readOnly: true,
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
                        attributes: { user_has_auth: true },
                        id: 'box',
                        links: {
                          accounts: {
                            '562d9acf8c5e4a14112e489e': {
                              account:
                                'https://api.osf.io/v2/users/q7fts/addons/box/accounts/562d9acf8c5e4a14112e489e/',
                              nodes_connected: ['https://api.osf.io/v2/nodes/t3y58/'],
                            },
                          },
                          self: 'https://api.osf.io/v2/users/me/addons/box/',
                        },
                        type: 'user_addons',
                      },
                      {
                        attributes: { user_has_auth: true },
                        id: 'dropbox',
                        links: {
                          accounts: {
                            '56742db88c5e4a396d689e3e': {
                              account:
                                'https://api.osf.io/v2/users/q7fts/addons/dropbox/accounts/56742db88c5e4a396d689e3e/',
                              nodes_connected: [],
                            },
                          },
                          self: 'https://api.osf.io/v2/users/me/addons/dropbox/',
                        },
                        type: 'user_addons',
                      },
                      {
                        attributes: { user_has_auth: true },
                        id: 'github',
                        links: {
                          accounts: {
                            '570edf7f9ad5a101f90030f6': {
                              account:
                                'https://api.osf.io/v2/users/q7fts/addons/github/accounts/570edf7f9ad5a101f90030f6/',
                              nodes_connected: ['https://api.osf.io/v2/nodes/t3y58/'],
                            },
                          },
                          self: 'https://api.osf.io/v2/users/me/addons/github/',
                        },
                        type: 'user_addons',
                      },
                      {
                        attributes: { user_has_auth: true },
                        id: 'googledrive',
                        links: {
                          accounts: {
                            '563c1c518c5e4a36e7dc5450': {
                              account:
                                'https://api.osf.io/v2/users/q7fts/addons/googledrive/accounts/563c1c518c5e4a36e7dc5450/',
                              nodes_connected: [
                                'https://api.osf.io/v2/nodes/6y5jf/',
                                'https://api.osf.io/v2/nodes/t3y58/',
                              ],
                            },
                            '58fe1cb59ad5a1025c8ae281': {
                              account:
                                'https://api.osf.io/v2/users/q7fts/addons/googledrive/accounts/58fe1cb59ad5a1025c8ae281/',
                              nodes_connected: [],
                            },
                          },
                          self: 'https://api.osf.io/v2/users/me/addons/googledrive/',
                        },
                        type: 'user_addons',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 4 },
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
      summary: 'List all user addons',
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/',
    describeRoute({
      description:
        'Retrieves the details of an authorized user addon\n\n#### Permissions\n\nUser addons are visible only to the user that authorized the addon.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested user addon, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n\nAttempting to request the accounts for an addon that is not enabled will result in a **404 Not Found** response.',
      operationId: 'users_addons_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Struct({
                      user_has_auth: Schema.Boolean.annotate({
                        description: 'Whether or not the user has access to this user addon.',
                        readOnly: true,
                      }),
                    }).annotate({
                      description: 'The properties of the user addon entity.',
                      readOnly: true,
                    }),
                    id: Schema.String.annotate({
                      description: 'The unique identifier of the user addon entity.',
                      readOnly: true,
                    }),
                    links: Schema.Struct({
                      accounts: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'A dictionary with addon_account id as key, an array of connected nodes and link to user account as value',
                          readOnly: true,
                        }),
                      ),
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The canonical API endpoint to this user addon.',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description: 'URLs to alternative representations of the user addon entity.',
                      readOnly: true,
                    }),
                    type: Schema.String.annotate({
                      description: 'The type identifier of the user addon entity (`user_addons`).',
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
                    data: {
                      attributes: { user_has_auth: true },
                      id: 'dropbox',
                      links: {
                        accounts: {
                          '58d16ece9ad5a10201025eb4': {
                            account:
                              'https://api.osf.io/v2/users/f542f/addons/dropbox/accounts/58d16ece9ad5a10201025eb4/',
                            nodes_connected: [],
                          },
                        },
                        self: 'https://api.osf.io/v2/users/me/addons/dropbox/',
                      },
                      type: 'user_addons',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a user addon',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/',
    describeRoute({
      description:
        '\nA paginated list of addon accounts authorized by this user.\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of at most 10 addon account objects. Each resource in the array is a separate  addon account object and contains the full representation of the addon account.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'Users_addon_accounts_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.Struct({
                        display_name: Schema.String.annotate({
                          description: "The user's display name on the third-party service",
                          readOnly: true,
                        }),
                        profile_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The link to user's profile on third-party service",
                            readOnly: true,
                          }),
                        ),
                        provider: Schema.String.annotate({
                          description: 'The short name of the third-party service',
                          readOnly: true,
                        }),
                      }).annotate({
                        description: 'The properties of the addon account entity.',
                        readOnly: true,
                      }),
                      id: Schema.String.annotate({
                        description: 'The unique identifier of the addon account entity.',
                        readOnly: true,
                      }),
                      links: Schema.Struct({
                        self: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => URL.canParse(input)),
                          ).annotate({
                            description: 'The canonical api endpoint of this addon account',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'URLs to alternative representations of the addon account entity.',
                        readOnly: true,
                      }),
                      type: Schema.String.annotate({
                        description:
                          'The type identifier of the addon account entity (`external_accounts`).',
                        readOnly: true,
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
                          display_name: 'Fabrice Mizero',
                          profile_url: null,
                          provider: 'dropbox',
                        },
                        id: '58d16ece9ad5a10201027eb4',
                        links: {
                          self: 'https://api.osf.io/v2/users/me/addons/dropbox/accounts/58d16ece9ad5a10201027eb4/',
                        },
                        type: 'external_accounts',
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
      summary: 'List all addon accounts',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/addons/:provider/accounts/:account_id/',
    describeRoute({
      description:
        'Retrieves the details of an addon account\n\n#### Permissions\n\nAddon accounts are visible only to the user that authorized the account.\n\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested addon account, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'Users_addon_accounts_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Struct({
                      display_name: Schema.String.annotate({
                        description: "The user's display name on the third-party service",
                        readOnly: true,
                      }),
                      profile_url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The link to user's profile on third-party service",
                          readOnly: true,
                        }),
                      ),
                      provider: Schema.String.annotate({
                        description: 'The short name of the third-party service',
                        readOnly: true,
                      }),
                    }).annotate({
                      description: 'The properties of the addon account entity.',
                      readOnly: true,
                    }),
                    id: Schema.String.annotate({
                      description: 'The unique identifier of the addon account entity.',
                      readOnly: true,
                    }),
                    links: Schema.Struct({
                      self: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The canonical api endpoint of this addon account',
                          readOnly: true,
                        }),
                      ),
                    }).annotate({
                      description:
                        'URLs to alternative representations of the addon account entity.',
                      readOnly: true,
                    }),
                    type: Schema.String.annotate({
                      description:
                        'The type identifier of the addon account entity (`external_accounts`).',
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
                    data: {
                      data: {
                        attributes: {
                          display_name: 'Fabrice Mizero',
                          profile_url: null,
                          provider: 'dropbox',
                        },
                        id: '58d16ece9ad5a10201027eb4',
                        links: {
                          self: 'https://api.osf.io/v2/users/me/addons/dropbox/accounts/58d16ece9ad5a10201027eb4/',
                        },
                        type: 'external_accounts',
                      },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve an addon account',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          provider: Schema.String,
          account_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/institutions/',
    describeRoute({
      description:
        "A paginated list of institutions that the user is affiliated with.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 institutions. Each resource in the array is a complete institution object and contains the full representation of the institution, meaning additional requests to a institution's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).",
      operationId: 'users_institutions_list',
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
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/nodes/',
    describeRoute({
      description:
        "A paginated list of nodes that the user is a contributor to. The returned nodes are sorted by their `date_modified`, with the most recently updated nodes appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all nodes will be returned. Otherwise, only the user's public nodes will be returned.\n\nUser registrations are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include nodes that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/nodes/?filter[title]=open.\n\nNodes may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, `preprint`, and `contributors`.",
      operationId: 'users_nodes_list',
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
                          current_user_can_comment: false,
                          current_user_permissions: ['read'],
                          date_created: '2013-10-22T20:07:57.674000',
                          date_modified: '2017-02-09T20:37:49.060000',
                          description: null,
                          fork: false,
                          node_license: null,
                          preprint: false,
                          public: true,
                          registration: false,
                          tags: [],
                          title: 'Study 8: Replication of Hatzivassiliou et al., 2010 (Nature)',
                        },
                        id: '0hezb',
                        links: {
                          html: 'https://osf.io/0hezb/',
                          self: 'https://api.osf.io/v2/nodes/0hezb/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/institutions/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/relationships/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/comments/?filter%5Btarget%5D=0hezb',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/contributors/',
                                meta: {},
                              },
                            },
                          },
                          draft_registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/draft_registrations/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/logs/',
                                meta: {},
                              },
                            },
                          },
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/node_links/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/p7ayb/', meta: {} },
                            },
                          },
                          preprints: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/preprints/',
                                meta: {},
                              },
                            },
                          },
                          registrations: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/registrations/',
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
                                href: 'https://api.osf.io/v2/nodes/0hezb/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/nodes/0hezb/wikis/',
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
                      last: 'https://api.osf.io/v2/users/alh38/nodes/?page=23',
                      meta: { per_page: 10, total: 224 },
                      next: 'https://api.osf.io/v2/users/alh38/nodes/?page=2',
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
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/preprints/',
    describeRoute({
      description:
        "A paginated list of preprints that the user contributes to. The returned preprints are sorted by their creation date, with the most recent preprints appearing first.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 preprints. Each resource in the array is a complete preprint object and contains the full representation of the preprint, meaning additional requests to a preprint's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include preprints that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/preprints/?filter[provider]=psyarxiv.\n\nPreprints may be filtered by their `id`, `is_published`, `date_created`, `date_modified`, and `provider`.",
      operationId: 'users_preprints_list',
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
                      meta: { per_page: 10, total: 4 },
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
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/registrations/',
    describeRoute({
      description:
        "A paginated list of registrations that the user is a contributor to. The returned registrations are sorted by their `date_modified`, with the most recently updated registrations appearing first.\n\nIf the user ID in the path is the same as the logged-in user, all registrations will be returned. Otherwise, only the user's public registrations will be returned.\n\nUser nodes are not available at this endpoint.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 registrations. Each resource in the array is a separate registration object and contains the full representation of the registration, meaning additional requests to a registration's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Filtering\nYou can optionally request that the response only include registrations that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/users/cdi38/registrations/?filter[title]=replication.\n\nRegistrations may be filtered by their `id`, `title`, `category`, `description`, `public`, `tags`, `date_created`, `date_modified`, `root`, `parent`, and `contributors`.",
      operationId: 'users_registrations_list',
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
                          category: 'communication',
                          collection: false,
                          current_user_can_comment: true,
                          current_user_permissions: ['read'],
                          date_created: '2016-09-27T01:12:42.135000',
                          date_modified: '2016-11-18T19:14:42.873000',
                          date_registered: '2016-11-18T19:16:56.962000',
                          description: '',
                          embargo_end_date: null,
                          fork: false,
                          node_license: null,
                          node_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/node_links/',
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
                            comments: { comments: [], extra: [], value: '' },
                            datacompletion: {
                              comments: [],
                              extra: [],
                              value: 'No, data collection has not begun',
                            },
                            looked: { comments: [], extra: [], value: 'No' },
                          },
                          registration: true,
                          registration_supplement: 'OSF-Standard Pre-Data Collection Registration',
                          tags: [],
                          title: 'Replication Reports',
                          withdrawal_justification: null,
                          withdrawn: false,
                        },
                        id: 'd5r99',
                        links: {
                          html: 'https://osf.io/d5r99/',
                          self: 'https://api.osf.io/v2/registrations/d5r99/',
                        },
                        relationships: {
                          affiliated_institutions: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/institutions/',
                                meta: {},
                              },
                            },
                          },
                          children: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/children/',
                                meta: {},
                              },
                            },
                          },
                          citation: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/citation/',
                                meta: {},
                              },
                            },
                          },
                          comments: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/comments/?filter%5Btarget%5D=d5r99',
                                meta: {},
                              },
                            },
                          },
                          contributors: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/contributors/',
                                meta: {},
                              },
                            },
                          },
                          files: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/files/',
                                meta: {},
                              },
                            },
                          },
                          forks: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/forks/',
                                meta: {},
                              },
                            },
                          },
                          identifiers: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/identifiers/',
                                meta: {},
                              },
                            },
                          },
                          linked_nodes: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/linked_nodes/',
                                meta: {},
                              },
                              self: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/relationships/linked_nodes/',
                                meta: {},
                              },
                            },
                          },
                          logs: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/logs/',
                                meta: {},
                              },
                            },
                          },
                          parent: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/sdbdx/',
                                meta: {},
                              },
                            },
                          },
                          registered_by: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/dnhrw/', meta: {} },
                            },
                          },
                          registered_from: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/qce75/', meta: {} },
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
                                href: 'https://api.osf.io/v2/registrations/sdbdx/',
                                meta: {},
                              },
                            },
                          },
                          view_only_links: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/view_only_links/',
                                meta: {},
                              },
                            },
                          },
                          wikis: {
                            links: {
                              related: {
                                href: 'https://api.osf.io/v2/registrations/d5r99/wikis/',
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
                      last: 'https://api.osf.io/v2/users/cdi38/registrations/?page=17',
                      meta: { per_page: 10, total: 170 },
                      next: 'https://api.osf.io/v2/users/cdi38/registrations/?page=2',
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
      tags: ['Users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
