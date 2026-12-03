import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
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
            'contactInformation?': type(
              type({
                'emailAddress?': type('string')
                  .and(
                    /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The e-mail address of the user.'),
                'phoneNumber?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                    ),
                )
                  .or('null')
                  .describe('The phone number of the user.'),
                'placeOfEmployment?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                    ),
                )
                  .or('null')
                  .describe('The place of employment (standplaats) for the user.'),
              }),
            ).or('null'),
            'personalDetails?': type(
              type({
                'firstName?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'),
                  ),
                )
                  .or('null')
                  .describe('The first name of the user'),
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
            ).or('null'),
            'photo?': type('string.url | null').describe(
              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
            ),
            'user?': type(
              type({
                'userCustomSpecifiedRole?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  ),
                )
                  .or('null')
                  .describe('Further specification of the user role.\n'),
                'userSpecifiedRole?': type(
                  type({
                    'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'value?': type('string').narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    ),
                  }),
                )
                  .or('null')
                  .describe('The Role which the user has specified.'),
              }),
            ).or('null'),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      type({
        'contactInformation?': type(
          type({
            'emailAddress?': type('string')
              .and(
                /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
              )
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('The e-mail address of the user.'),
            'phoneNumber?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                ),
            )
              .or('null')
              .describe('The phone number of the user.'),
            'placeOfEmployment?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                ),
            )
              .or('null')
              .describe('The place of employment (standplaats) for the user.'),
          }),
        ).or('null'),
        'personalDetails?': type(
          type({
            'firstName?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'),
              ),
            )
              .or('null')
              .describe('The first name of the user'),
            'initials?': type('string')
              .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
              .describe('The initials of the user'),
            'lastName?': type('string')
              .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
              .describe('The last name of the user'),
            'prefix?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
              ),
            )
              .or('null')
              .describe('The prefix of the user'),
          }),
        ).or('null'),
        'photo?': type('string.url | null').describe(
          'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
        ),
        'user?': type(
          type({
            'userCustomSpecifiedRole?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            )
              .or('null')
              .describe('Further specification of the user role.\n'),
            'userSpecifiedRole?': type(
              type({
                'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                'value?': type('string').narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                ),
              }),
            )
              .or('null')
              .describe('The Role which the user has specified.'),
          }),
        ).or('null'),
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
          'content?': type({
            'contactInformation?': type(
              type({
                'emailAddress?': type('string')
                  .and(
                    /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-||_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+([a-z]+|\d|-|\.{0,1}|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])?([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/,
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('The e-mail address of the user.'),
                'phoneNumber?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                    ),
                )
                  .or('null')
                  .describe('The phone number of the user.'),
                'placeOfEmployment?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                    ),
                )
                  .or('null')
                  .describe('The place of employment (standplaats) for the user.'),
              }),
            ).or('null'),
            'personalDetails?': type(
              type({
                'firstName?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'),
                  ),
                )
                  .or('null')
                  .describe('The first name of the user'),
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
            ).or('null'),
            'photo?': type('string.url | null').describe(
              'A photo of the user to use as a avatar/profile picture. The last part of the returned endpoint is the version of the logo this allows users to cache the image. Changing the value of the version will not influence the output.',
            ),
            'user?': type(
              type({
                'userCustomSpecifiedRole?': type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  ),
                )
                  .or('null')
                  .describe('Further specification of the user role.\n'),
                'userSpecifiedRole?': type(
                  type({
                    'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    'value?': type('string').narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    ),
                  }),
                )
                  .or('null')
                  .describe('The Role which the user has specified.'),
              }),
            ).or('null'),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFiltersettingsEmployerId: t.procedure
    .input(type({ employerId: 'string' }))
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
            'employmentFilter?': type({
              'filterOnAdministrations?': type(
                type(
                  type({
                    'key?': type('string.uuid')
                      .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                      .describe('The unique identifier of an object (GUID/UUID)'),
                  }),
                ).or('null'),
              ).array(),
              'filterOnDepartments?': type(
                type(
                  type({
                    'key?': type('string.uuid')
                      .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                      .describe('The unique identifier of an object (GUID/UUID)'),
                  }),
                ).or('null'),
              ).array(),
              'filterOnEmployedStatus?': type(
                "'AllEmployments' | 'ActiveEmployments' | 'ActiveAndFutureEmployments' | 'ActiveAndHistoricEmployments'",
              ).describe(
                'Filter on the employedStatus, based on the start and end date of the employment.',
              ),
              'filterOnOnCallEmployment?': type('boolean | null').describe(
                'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFiltersettingsEmployerId: t.procedure
    .input(
      type({
        employerId: 'string',
        'employmentFilter?': type({
          'filterOnAdministrations?': type(
            type(
              type({
                'key?': type('string.uuid')
                  .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .describe('The unique identifier of an object (GUID/UUID)'),
              }),
            ).or('null'),
          ).array(),
          'filterOnDepartments?': type(
            type(
              type({
                'key?': type('string.uuid')
                  .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .describe('The unique identifier of an object (GUID/UUID)'),
              }),
            ).or('null'),
          ).array(),
          'filterOnEmployedStatus?': type(
            "'AllEmployments' | 'ActiveEmployments' | 'ActiveAndFutureEmployments' | 'ActiveAndHistoricEmployments'",
          ).describe(
            'Filter on the employedStatus, based on the start and end date of the employment.',
          ),
          'filterOnOnCallEmployment?': type('boolean | null').describe(
            'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
          ),
        }),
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
          'content?': type({
            'employmentFilter?': type({
              'filterOnAdministrations?': type(
                type(
                  type({
                    'key?': type('string.uuid')
                      .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                      .describe('The unique identifier of an object (GUID/UUID)'),
                  }),
                ).or('null'),
              ).array(),
              'filterOnDepartments?': type(
                type(
                  type({
                    'key?': type('string.uuid')
                      .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                      .describe('The unique identifier of an object (GUID/UUID)'),
                  }),
                ).or('null'),
              ).array(),
              'filterOnEmployedStatus?': type(
                "'AllEmployments' | 'ActiveEmployments' | 'ActiveAndFutureEmployments' | 'ActiveAndHistoricEmployments'",
              ).describe(
                'Filter on the employedStatus, based on the start and end date of the employment.',
              ),
              'filterOnOnCallEmployment?': type('boolean | null').describe(
                'Filter on the on-call status of an employment. A null value will result in the on-call employment filter not being active and therefore returning employments regardless of their on-call employment status.',
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPhoto: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserPhoto: t.procedure
    .input(
      type({
        'data?': type('string').describe('base64 encoded document file.'),
        'mimeType?': type('string').describe('The mimetype of the data.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserPhoto: t.procedure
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
})
