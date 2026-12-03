import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersApplicationsetsApplicationSetId: t.procedure
    .input(
      type({
        applicationSetId: 'string.uuid',
        'applicationSetType?': type("'Products' | 'ExportDataTemplate' | 'Rights'").describe(
          'The type of the set \n',
        ),
        'data?': type('string').describe('Contains an array of objects in json structure.\n'),
        'id?': type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier of an object (GUID/UUID)'),
        'name?': type('string').describe('Name of the exportset\n'),
      }),
    )
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          'content?': type(
            type({
              'applicationSetType?': type("'Products' | 'ExportDataTemplate' | 'Rights'").describe(
                'The type of the set \n',
              ),
              'data?': type('string').describe('Contains an array of objects in json structure.\n'),
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'name?': type('string').describe('Name of the exportset\n'),
            }),
          ).or('null'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersApplicationsetsApplicationSetId: t.procedure
    .input(type({ applicationSetId: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe('a broken business rule indacateds that the given payload is not valide'),
        ),
      ).and(type({ 'content?': type({}) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersInitiatedworkflows: t.procedure
    .input(
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              'currentPage?': type('number.integer').describe(
                'Current page returned in the response',
              ),
              'pageSize?': type('number.integer').describe('Number of records in the response'),
              'totalPages?': type('number.integer').describe('Number of pages available'),
              'totalSize?': type('number.integer').describe(
                'Total number of records, taking into account the given filter.',
              ),
            }).describe('data to be used for paging'),
          ).and(
            type({
              'version?': type({
                'obsoleteDate?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                )
                  .or('null')
                  .describe(
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  ),
                'resourceVersion?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe('The resource version of the object in the response'),
              }),
            }).describe('The version of the resource'),
          ),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          '_embedded?': type(
            type(
              type({
                'allowedTransitions?': type(
                  type(
                    type({
                      'description?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                        ),
                      )
                        .or('null')
                        .describe('The description of the transition (task)'),
                      'href?': 'string',
                      'httpVerb?': "'POST' | 'PATCH' | 'PUT'",
                      'transitions?': type(
                        type({
                          'action?': type('string.uuid')
                            .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                            .describe('The unique identifier for the action to be taken'),
                          'description?': type('string').describe('Description of the action'),
                        }),
                      ).array(),
                    }),
                  ).array(),
                )
                  .or('null')
                  .describe(
                    'In this object the posible transitions are returned.\nBy sending a request to the `href` with the given `httpVerb` and one of the options given in `transitions` in the body. The workflow is transitioned to the given state.',
                  ),
                'assignee?': type(
                  type({
                    'role?': type(
                      type({
                        'description?': type('string').describe('A description of the role.'),
                        'id?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe('The unique identifier of an object (GUID/UUID)'),
                      }),
                    ).or('null'),
                    'user?': type(
                      type({
                        'formattedName?': type('string').describe(
                          'preformatted user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                        ),
                        'id?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe('The unique identifier of an object (GUID/UUID)'),
                        'initials?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                          )
                          .describe('The initials of the user'),
                        'lastName?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
                          )
                          .describe('The last name of the user'),
                        'prefix?': type(
                          type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                          ),
                        )
                          .or('null')
                          .describe('The prefix of the user'),
                      }),
                    ).or('null'),
                  }),
                )
                  .or('null')
                  .describe(
                    'A workflow is either assigned to a user or a role. A role can be filled by multiple users.',
                  ),
                'data?': type('string').describe(
                  'A JSON representation of the mutation/data regarding this workflow',
                ),
                'id?': type('string.uuid')
                  .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .describe('The unique identifier of an object (GUID/UUID)'),
                'initiatedBy?': type({
                  'formattedName?': type('string').describe(
                    'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                  ),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                  'initials?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                    )
                    .describe('The initials of the user'),
                  'lastName?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
                    )
                    .describe('The last name of the user'),
                  'prefix?': type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                    ),
                  )
                    .or('null')
                    .describe('The prefix of the user'),
                }),
                'initiatedOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'lastModifiedBy?': type({
                  'formattedName?': type('string').describe(
                    'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                  ),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                  'initials?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
                    )
                    .describe('The initials of the user'),
                  'lastName?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
                    )
                    .describe('The last name of the user'),
                  'prefix?': type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
                    ),
                  )
                    .or('null')
                    .describe('The prefix of the user'),
                }),
                'lastModifiedOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'date and time on which the last modification on the workflow was performed. This can be either by the system or a user.',
                ),
                'status?': type({
                  'key?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('The unique identifier'),
                  'value?': 'string',
                }).describe('Indicates the status of the workflow as a whole.'),
                'trigger?': type({
                  'description?': 'string',
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                }).describe(
                  'Indicates the trigger that started the workflow.\n\n`trigger` is a metadata field within the employer context. Possible values can be managed by the user. ',
                ),
                'workflowTemplate?': type({
                  'description?': type('string').narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  ),
                  'id?': type('string.uuid')
                    .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                    .describe('The unique identifier of an object (GUID/UUID)'),
                  'version?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe(
                    'The version of the workflow template this workflow was based on. Changes to a workflow template do not affect existing workflows.',
                  ),
                }).describe(
                  'Indicates what workflow template was used to initiate the workflow.\n\n`workflowTemplate` is a metadata field within the employer context. Possible values can be managed by the user. ',
                ),
              }),
            ).or('null'),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIntegrations: t.procedure
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          '_embedded?': type({
            'application?': type({
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'isBlocked?': type('boolean').describe(
                'Indicates whether the application as a whole is blocked (for all users)',
              ),
              'logo?': type('string | null').describe('An URI to the logo of the client'),
              'name?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
            }),
            'createdOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the integration was succesfully initiated'),
            'isBlocked?': type('boolean').describe(
              'Indicates whether the application user combination is blocked (for this single user)',
            ),
            'lastLogin?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('The time the integration was last active'),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdApplicationsets: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              'currentPage?': type('number.integer').describe(
                'Current page returned in the response',
              ),
              'pageSize?': type('number.integer').describe('Number of records in the response'),
              'totalPages?': type('number.integer').describe('Number of pages available'),
              'totalSize?': type('number.integer').describe(
                'Total number of records, taking into account the given filter.',
              ),
            }).describe('data to be used for paging'),
          ).and(
            type({
              'version?': type({
                'obsoleteDate?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                )
                  .or('null')
                  .describe(
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  ),
                'resourceVersion?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe('The resource version of the object in the response'),
              }),
            }).describe('The version of the resource'),
          ),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          '_embedded?': type(
            type(
              type({
                'applicationSetType?': type(
                  "'Products' | 'ExportDataTemplate' | 'Rights'",
                ).describe('The type of the set \n'),
                'data?': type('string').describe(
                  'Contains an array of objects in json structure.\n',
                ),
                'id?': type('string.uuid')
                  .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .describe('The unique identifier of an object (GUID/UUID)'),
                'name?': type('string').describe('Name of the exportset\n'),
              }),
            ).or('null'),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApplicationsets: t.procedure
    .input(
      type({
        userId: 'string.uuid',
        'applicationSetType?': type("'Products' | 'ExportDataTemplate' | 'Rights'").describe(
          'The type of the set \n',
        ),
        'data?': type('string').describe('Contains an array of objects in json structure.\n'),
        'id?': type('string.uuid')
          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
          .describe('The unique identifier of an object (GUID/UUID)'),
        'name?': type('string').describe('Name of the exportset\n'),
      }),
    )
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          'content?': type(
            type({
              'applicationSetType?': type("'Products' | 'ExportDataTemplate' | 'Rights'").describe(
                'The type of the set \n',
              ),
              'data?': type('string').describe('Contains an array of objects in json structure.\n'),
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'name?': type('string').describe('Name of the exportset\n'),
            }),
          ).or('null'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdYourcampusurl: t.procedure
    .input(type({ userId: 'string.uuid' }))
    .output(
      type(
        type(
          type({
            'version?': type({
              'obsoleteDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                ),
              'resourceVersion?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The resource version of the object in the response'),
            }),
          }).describe('The version of the resource'),
        ).and(
          type({
            'messages?': type(
              type({
                'code?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe('Identifying code for the message'),
                'description?': type('string').describe('Describes the message'),
                'id?': type('string.uuid | null').describe(
                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                ),
                'properties?': type('string[]').describe(
                  'An array that can contain additional information',
                ),
                'type?': type('string').describe(
                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                ),
              }),
            ).array(),
          }).describe(
            'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
          ),
        ),
      ).and(
        type({
          'content?': type({
            'url?': type('string.url').describe('The URL to access the Benify portal'),
            'validUntilDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which the validity of the url ends'),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
