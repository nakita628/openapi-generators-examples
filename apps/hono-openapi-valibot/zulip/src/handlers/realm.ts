import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CustomProfileFieldSchema,
  CustomProfileFieldHintSchemaSchema,
  CustomProfileFieldDataSchemaSchema,
  RealmEmojiSchema,
  RealmDomainSchema,
  LegacyPresenceFormatSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  LinkifierPatternSchema,
  LinkifierURLTemplateSchema,
  SimpleSuccessResponse,
  SuccessIgnoredParametersResponse,
} from '../components'

export const realmHandler = new Hono()
  .post(
    '/realm/emoji/:emoji_name',
    describeRoute({
      operationId: 'upload-custom-emoji',
      summary: 'Upload custom emoji',
      tags: ['server_and_organizations'],
      description:
        "This endpoint is used to upload a custom emoji for use in the user's\norganization. Access to this endpoint depends on the\n[organization's configuration](https://zulip.com/help/custom-emoji#change-who-can-add-custom-emoji).\n",
      responses: { '200': SimpleSuccessResponse },
    }),
    validator('param', v.object({ emoji_name: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({ filename: v.pipe(v.file(), v.metadata({ examples: ['/path/to/img.png'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/realm/emoji/:emoji_name',
    describeRoute({
      operationId: 'deactivate-custom-emoji',
      summary: 'Deactivate custom emoji',
      tags: ['server_and_organizations'],
      description:
        "[Deactivate a custom emoji](/help/custom-emoji#deactivate-custom-emoji) from\nthe user's organization.\n\nUsers can only deactivate custom emoji that they added themselves except for\norganization administrators, who can deactivate any custom emoji.\n\nNote that deactivated emoji will still be visible in old messages, reactions,\nuser statuses and channel descriptions.\n\n**Changes**: Before Zulip 8.0 (feature level 190), this endpoint returned an\nHTTP status code of 400 when the emoji did not exist, instead of 404.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An example JSON response for when no emoji exists with the provided name:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          result: 'error',
                          msg: "Emoji 'green_tick' does not exist",
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ emoji_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/realm/emoji',
    describeRoute({
      operationId: 'get-custom-emoji',
      summary: 'Get all custom emoji',
      tags: ['server_and_organizations'],
      description: "Get all the custom emoji in the user's organization.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        emoji: v.pipe(
                          v.record(v.string(), RealmEmojiSchema),
                          v.description(
                            'An object in which keys are RealmEmoji ids, and the\nvalues describe the custom emoji for that id.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          emoji: {
                            '1': {
                              id: '1',
                              name: 'green_tick',
                              source_url: '/user_avatars/1/emoji/images/1.png',
                              deactivated: false,
                              author_id: 5,
                            },
                          },
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/realm/presence',
    describeRoute({
      operationId: 'get-presence',
      summary: 'Get presence of all users',
      tags: ['server_and_organizations'],
      description:
        'Get the presence information of all the users in an organization.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, presence information of only accessible\nusers are returned.\n\nComplete Zulip apps are recommended to fetch presence\ninformation when they post their own state using the [`POST\n/presence`](/api/update-presence) API endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        server_timestamp: v.pipe(
                          v.number(),
                          v.description(
                            'The time when the server fetched the `presences` data included\nin the response.\n',
                          ),
                        ),
                        presences: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.record(v.string(), LegacyPresenceFormatSchema),
                              v.description(
                                "`{user_email}`: Object containing the details of a user's presence.\nThe object's key is the user's Zulip API email.\n",
                              ),
                            ),
                          ),
                          v.description(
                            'A dictionary where each entry describes the presence details\nof a user in the Zulip organization.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          msg: '',
                          presences: {
                            'iago@zulip.com': {
                              website: {
                                client: 'website',
                                pushable: false,
                                status: 'active',
                                timestamp: 1656958485,
                              },
                              aggregated: {
                                client: 'website',
                                status: 'active',
                                timestamp: 1656958485,
                              },
                            },
                          },
                          result: 'success',
                          server_timestamp: 1656958539.6287155,
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/realm/domains',
    describeRoute({
      operationId: 'get-realm-domains',
      summary: 'Get allowed domains',
      tags: ['server_and_organizations'],
      description:
        'Get the set of allowed domains configured in the organization for user\naccount email addresses.\n\nAs each Zulip user account is associated with an email address, organization\nowners can [restrict new account creation (and email\nchanges)](/help/restrict-account-creation) to email addresses with these\ndomains.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        domains: v.pipe(
                          v.array(RealmDomainSchema),
                          v.description(
                            'A list of objects containing details of each domain allowed\nfor user account email addresses.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          domains: [{ domain: 'example.com', allow_subdomains: false }],
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/domains',
    describeRoute({
      operationId: 'add-realm-domain',
      summary: 'Add an allowed domain',
      tags: ['server_and_organizations'],
      description:
        'Add a domain to the set of allowed domains configured in the organization\nfor [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        new_domain: v.pipe(
                          v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
                          v.description(
                            'An array containing the ID of the newly added domain\nand the submitted domain name string.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [{ result: 'success', msg: '', new_domain: [1, 'example.com'] }],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description(
            'The new domain.\n\n**Changes**: In Zulip 4.0 (feature level 63), the unnecessary\nJSON-encoding of this parameter was removed.\n',
          ),
          v.metadata({ examples: ['example.com'] }),
        ),
        allow_subdomains: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether subdomains are allowed for this domain.\n'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/realm/domains/:domain',
    describeRoute({
      operationId: 'delete-realm-domain',
      summary: 'Remove an allowed domain',
      tags: ['server_and_organizations'],
      description:
        'Remove the specified domain from the set of allowed domains configured in\nthe organization for [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/domains/:domain',
    describeRoute({
      operationId: 'patch-realm-domain',
      summary: 'Update an allowed domain',
      tags: ['server_and_organizations'],
      description:
        'Update whether subdomains are allowed in [user account email\naddresses](/help/restrict-account-creation) for the specified domain.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
    ),
    validator(
      'form',
      v.object({
        allow_subdomains: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether subdomains are allowed for this domain.\n'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/deactivate',
    describeRoute({
      operationId: 'deactivate-realm',
      summary: 'Deactivate an organization',
      tags: ['server_and_organizations'],
      description:
        '[Deactivate an organization](/help/deactivate-your-organization) on the\nZulip server. Deactivating an organization immediately logs out all of\nits users and prevents them from logging in again.\n\nA deactivated organization can be reactivated via a [management\ncommand](https://zulip.readthedocs.io/en/latest/production/management-commands.html),\nunless its data has been permanently deleted (see the\n[`deletion_delay_days` parameter](/api/deactivate-realm#parameter-deletion_delay_days)\nbelow).\n\nThis endpoint is primarily useful for Zulip servers that host\n[multiple organizations](https://zulip.readthedocs.io/en/latest/production/multiple-organizations.html).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response for when the current user is\nnot an organization owner:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'UNAUTHORIZED_PRINCIPAL',
                            msg: 'Must be an organization owner',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response for when `deletion_delay_days`\nis below the minimum permitted by the server:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Data deletion time must be at least 14 days in the future.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response for when `deletion_delay_days`\nexceeds the maximum permitted by the server:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Data deletion time must be at most 30 days in the future.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON response for when an invalid\n`deletion_delay_days` is given for a\n[Zulip Cloud demo organization](/help/demo-organizations):\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Invalid data deletion time for demo organization.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(
        v.strictObject({
          deletion_delay_days: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              "The number of days to wait before permanently deleting all\nof the deactivated organization's data (users, channels,\nmessages, etc.).\n\nA value of `0` will delete the organization's data\nimmediately, which means that the organization cannot be\nreactivated. A `null` value indicates that the organization's\ndata will not be deleted, but rather retained indefinitely.\n\nValid values for this parameter are limited to the range\npermitted by the server, indicated by the\n`server_min_deactivated_realm_deletion_days` and\n`server_max_deactivated_realm_deletion_days` fields in the\n[`POST /register`](/api/register-queue) response. A value of\n`null` is only permitted when\n`server_max_deactivated_realm_deletion_days` is `null`. A\nvalue of `0` is only permitted when\n`server_min_deactivated_realm_deletion_days` is `null`.\n\nThese limits do not apply to\n[Zulip Cloud demo organizations](/help/demo-organizations),\nfor which this parameter is instead required: it must be `0`\nwhen the organization owner has not configured an email\naddress, and otherwise must not exceed the number of days\nremaining before the demo organization's scheduled deletion.\n\n**Changes**: New in Zulip 10.0 (feature level 332).\n",
            ),
            v.metadata({ examples: [30] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/realm/profile_fields',
    describeRoute({
      operationId: 'get-custom-profile-fields',
      summary: 'Get all custom profile fields',
      tags: ['server_and_organizations'],
      description:
        "Get all the [custom profile fields](/help/custom-profile-fields)\nconfigured for the user's organization.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        custom_fields: v.pipe(
                          v.array(CustomProfileFieldSchema),
                          v.description(
                            'An array containing all the custom profile fields defined in this\nZulip organization.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          custom_fields: [
                            {
                              id: 1,
                              name: 'Phone number',
                              type: 1,
                              hint: '',
                              field_data: '',
                              order: 1,
                              required: true,
                              editable_by_user: false,
                            },
                            {
                              id: 2,
                              name: 'Biography',
                              type: 2,
                              hint: 'What are you known for?',
                              field_data: '',
                              order: 2,
                              required: true,
                              editable_by_user: true,
                            },
                            {
                              id: 3,
                              name: 'Favorite food',
                              type: 1,
                              hint: "Or drink, if you'd prefer",
                              field_data: '',
                              order: 3,
                              required: false,
                              editable_by_user: true,
                            },
                            {
                              id: 4,
                              name: 'Favorite editor',
                              type: 3,
                              hint: '',
                              field_data:
                                '{"0":{"text":"Vim","order":"1"},"1":{"text":"Emacs","order":"2"}}',
                              order: 4,
                              display_in_profile_summary: true,
                              required: true,
                              editable_by_user: true,
                            },
                            {
                              id: 5,
                              name: 'Birthday',
                              type: 4,
                              hint: '',
                              field_data: '',
                              order: 5,
                              required: false,
                              editable_by_user: false,
                            },
                            {
                              id: 6,
                              name: 'Favorite website',
                              type: 5,
                              hint: "Or your personal blog's URL",
                              field_data: '',
                              order: 6,
                              display_in_profile_summary: true,
                              required: false,
                              editable_by_user: true,
                            },
                            {
                              id: 7,
                              name: 'Mentor',
                              type: 6,
                              hint: '',
                              field_data: '',
                              order: 7,
                              required: true,
                              editable_by_user: false,
                            },
                            {
                              id: 8,
                              name: 'GitHub',
                              type: 7,
                              hint: 'Enter your GitHub username',
                              field_data: '{"subtype":"github"}',
                              order: 8,
                              required: true,
                              editable_by_user: true,
                              use_for_user_matching: true,
                            },
                            {
                              id: 9,
                              name: 'Pronouns',
                              type: 8,
                              hint: 'What pronouns should people use to refer to you?',
                              order: 9,
                              required: false,
                              editable_by_user: true,
                            },
                          ],
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/profile_fields',
    describeRoute({
      operationId: 'create-custom-profile-field',
      summary: 'Create a custom profile field',
      tags: ['server_and_organizations'],
      description:
        "[Create a custom profile field](/help/custom-profile-fields#add-a-custom-profile-field) in the user's organization.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The ID for the custom profile field.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ result: 'success', msg: '', id: 9 }] }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the custom profile field, which appears both in\nthe user-facing settings UI for configuring the custom profile\nfields and in the UI displaying a user's profile.\n",
            ),
            v.metadata({ examples: ['Favorite programming language'] }),
          ),
        ),
        field_type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The field type can be any of the supported custom profile field types. See the\n[custom profile fields documentation](/help/custom-profile-fields)\nfor more details on what each type means.\n\n- **1**: Short text\n- **2**: Paragraph\n- **3**: Dropdown\n- **4**: Date\n- **5**: Link\n- **6**: Users\n- **7**: External account\n- **8**: Pronouns\n\n**Changes**: Field type `8` added in Zulip 6.0 (feature level 151).\n',
          ),
          v.metadata({ examples: [3] }),
        ),
        hint: v.optional(CustomProfileFieldHintSchemaSchema),
        field_data: v.optional(CustomProfileFieldDataSchemaSchema),
        display_in_profile_summary: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        editable_by_user: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        use_for_user_matching: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/profile_fields',
    describeRoute({
      operationId: 'reorder-custom-profile-fields',
      summary: 'Reorder custom profile fields',
      tags: ['server_and_organizations'],
      description:
        "Reorder the custom profile fields in the user's organization.\n\nCustom profile fields are displayed in Zulip UI widgets in order; this\nendpoint allows administrative settings UI to change the field ordering.\n\nThis endpoint is used to implement the dragging feature described in the\n[custom profile fields documentation](/help/custom-profile-fields).\n",
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'form',
      v.object({
        order: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'A list of the IDs of all the custom profile fields defined in this\norganization, in the desired new order.\n',
          ),
          v.metadata({ examples: [[11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/realm/profile_fields/:field_id',
    describeRoute({
      operationId: 'delete-custom-profile-field',
      summary: 'Delete a custom profile field',
      tags: ['server_and_organizations'],
      description:
        "Delete a [custom profile field](/help/custom-profile-fields) in\nthe user's organization.\n\nThis will also permanently delete any value configured for the\ncustom profile field from every user profile in the database.\nTherefore, it's recommended that clients warn the active user of\nthe related data removal before submitting the request, e.g.,\nnotify them of how many users will have their profile data\ndeleted as a result of deleting the custom profile field.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when there is no custom profile\nfield with the requested ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Field id 4 not found.', result: 'error' },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        field_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/profile_fields/:field_id',
    describeRoute({
      operationId: 'update-custom-profile-field',
      summary: 'Update a custom profile field',
      tags: ['server_and_organizations'],
      description:
        "Update the configuration of a\n[custom profile field](/help/custom-profile-fields) in the user's\norganization.\n\nThe [type](/api/create-custom-profile-field#parameter-field_type)\nof a custom profile field cannot be changed.\n\nAt most, 2 custom profile fields can have\n[`display_in_profile_summary`](/api/update-custom-profile-field#parameter-display_in_profile_summary)\nset to `true` in an organization.\n\nFor custom profile fields with type 7 (External account) that use\none of Zulip's configured default external account providers\n(e.g., GitHub, LinkedIn, etc.), the field's\n[`name`](/api/update-custom-profile-field#parameter-name),\n[`hint`](/api/update-custom-profile-field#parameter-hint), and\n[`field_data`](/api/update-custom-profile-field#parameter-field_data)\ncannot be changed, and attempting to do so will return an error.\n\n**Changes**: Before Zulip 9.0 (feature level 252), the `name`,\n`hint`, `field_data`, `required` and `display_in_profile_summary`\nparameters were all required in every request, even when their\nvalues were unchanged.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when there is no custom profile\nfield with the requested ID:\n',
                      ),
                      v.metadata({
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Field id 4 not found.', result: 'error' },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when another custom profile field\nalready uses the requested name:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'A field with that label already exists.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "A typical failed JSON response for when setting\n`display_in_profile_summary` to `true` would exceed the\norganization's limit of 2 such fields:\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Only 2 custom profile fields can be displayed in the profile summary.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when attempting to change the\n`name`, `hint`, or `field_data` of a default external account field:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Default custom field cannot be updated.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        field_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              "The name of the custom profile field, which appears both in\nthe user-facing settings UI for configuring the custom profile\nfields and in the UI displaying a user's profile.\n",
            ),
            v.metadata({ examples: ['Programming language'] }),
          ),
          hint: CustomProfileFieldHintSchemaSchema,
          field_data: CustomProfileFieldDataSchemaSchema,
          display_in_profile_summary: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          required: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          editable_by_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          use_for_user_matching: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/user_settings_defaults',
    describeRoute({
      operationId: 'update-realm-user-settings-defaults',
      summary: 'Update realm-level defaults of user settings',
      tags: ['server_and_organizations'],
      description:
        "Change the [default values of settings][new-user-defaults] for new users\njoining the organization. Essentially all\n[personal preference settings](/api/update-settings) are supported.\n\nThis feature can be invaluable for customizing Zulip's default\nsettings for notifications or UI to be appropriate for how the\norganization is using Zulip. (Note that this only supports\npersonal preference settings, like when to send push\nnotifications or what emoji set to use, not profile or\nidentity settings that naturally should be different for each user).\n\nNote that this endpoint cannot, at present, be used to modify\nsettings for existing users in any way.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nNew in Zulip 5.0 (feature level 96). If any parameters sent in the\nrequest are not supported by this endpoint, an\n[`ignored_parameters_unsupported`][ignored-parameters] array will\nbe returned in the JSON success response.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      responses: { '200': SuccessIgnoredParametersResponse },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          starred_message_counts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether clients should display the [number of starred\nmessages](/help/star-a-message#display-the-number-of-starred-messages).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          receives_typing_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the user is configured to receive typing notifications from other users.\nThe server will only deliver typing notifications events to users who for whom this\nis enabled.\n\n**Changes**: New in Zulip 9.0 (feature level 253). Previously, there were\nonly options to disable sending typing notifications.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          web_suggest_update_timezone: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the user should be shown an alert, offering to update their\n[profile time zone](/help/change-your-timezone), when the time displayed\nfor the profile time zone differs from the current time displayed by the\ntime zone configured on their device.\n\n**Changes**: New in Zulip 10.0 (feature level 329).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          fluid_layout_width: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Whether to use the [maximum available screen width](/help/enable-full-width-display)\nfor the web app's center panel (message feed, recent conversations) on wide screens.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          high_contrast_mode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "This setting is reserved for use to control variations in Zulip's design\nto help visually impaired users.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          web_mark_read_on_scroll_policy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Whether or not to mark messages as read when the user scrolls through their\nfeed.\n\n- 1 - Always\n- 2 - Only in conversation views\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 175). Previously, there was no\nway for the user to configure this behavior on the web, and the Zulip web and\ndesktop apps behaved like the "Always" setting when marking messages as read.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          web_channel_default_view: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Web/desktop app setting controlling the default navigation\nbehavior when clicking on a channel link.\n\n- 1 - Top topic in the channel\n- 2 - Channel feed\n- 3 - List of topics\n- 4 - Top unread topic in channel\n\n**Changes**: The "Top unread topic in channel" is new in Zulip 11.0\n(feature level 401).\n\nThe "List of topics" option is new in Zulip 11.0 (feature level 383).\n\nNew in Zulip 9.0 (feature level 269). Previously, this\nwas not configurable, and every user had the "Channel feed" behavior.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          web_font_size_px: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'User-configured primary `font-size` for the web application, in pixels.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, font size was\nonly adjustable via browser zoom. Note that this setting was not fully\nimplemented at this feature level.\n',
            ),
            v.metadata({ examples: [14] }),
          ),
          web_line_height_percent: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'User-configured primary `line-height` for the web application, in percent, so a\nvalue of 120 represents a `line-height` of 1.2.\n\n**Changes**: New in Zulip 9.0 (feature level 245). Previously, line height was\nnot user-configurable. Note that this setting was not fully implemented at this\nfeature level.\n',
            ),
            v.metadata({ examples: [122] }),
          ),
          color_scheme: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Controls which [color theme](/help/dark-theme) to use.\n\n- 1 - Automatic\n- 2 - Dark theme\n- 3 - Light theme\n\nAutomatic detection is implementing using the standard `prefers-color-scheme`\nmedia query.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          enable_drafts_synchronization: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'A boolean parameter to control whether synchronizing drafts is enabled for\nthe user. When synchronization is disabled, all drafts stored in the server\nwill be automatically deleted from the server.\n\nThis does not do anything (like sending events) to delete local copies of\ndrafts stored in clients.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          translate_emoticons: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to [translate emoticons to emoji](/help/configure-emoticon-translations)\nin messages the user sends.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          display_emoji_reaction_users: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to display the names of reacting users on a message.\n\nWhen enabled, clients should display the names of reacting users, rather than\na count, for messages with few total reactions. The ideal cutoff may depend on\nthe space available for displaying reactions; the official web application\ndisplays names when 3 or fewer total reactions are present with this setting\nenabled.\n\n**Changes**: New in Zulip 6.0 (feature level 125).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
          web_home_view: v.pipe(
            v.string(),
            v.description(
              'The [home view](/help/configure-home-view) used when opening a new\nZulip web app window or hitting the `Esc` keyboard shortcut repeatedly.\n\n- "recent" - Recent conversations view\n- "inbox" - Inbox view\n- "all_messages" - Combined feed view\n\n**Changes**: Before Zulip 12.0 (feature level 454), the Recent\nview had `"recent_topics"` as its string encoding.\n\nNew in Zulip 8.0 (feature level 219). Previously, this was\ncalled `default_view`, which was new in Zulip 4.0 (feature level 42).\n',
            ),
            v.metadata({ examples: ['all_messages'] }),
          ),
          web_escape_navigates_to_home_view: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the escape key navigates to the\n[configured home view](/help/configure-home-view).\n\n**Changes**: New in Zulip 8.0 (feature level 219). Previously, this was called\n`escape_navigates_to_default_view`, which was new in Zulip 5.0 (feature level 107).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          left_side_userlist: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the users list on left sidebar in narrow windows.\n\nThis feature is not heavily used and is likely to be reworked.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          emojiset: v.pipe(
            v.string(),
            v.description(
              'The user\'s configured [emoji set](/help/emoji-and-emoticons#use-emoticons),\nused to display emoji to the user everywhere they appear in the UI.\n\n- "google" - Google\n- "twitter" - Twitter\n- "text" - Plain text\n',
            ),
            v.metadata({ examples: ['google'] }),
          ),
          demote_inactive_streams: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Whether to [hide inactive channels](/help/manage-inactive-channels) in the left sidebar.\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          user_list_style: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'The style selected by the user for the right sidebar user list.\n\n- 1 - Compact\n- 2 - With status\n- 3 - With avatar and status\n\n**Changes**: New in Zulip 6.0 (feature level 141).\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          web_animate_image_previews: v.pipe(
            v.picklist(['always', 'on_hover', 'never']),
            v.description(
              'Controls how animated images should be played in the message feed in the web/desktop application.\n\n- "always" - Always play the animated images in the message feed.\n- "on_hover" - Play the animated images on hover over them in the message feed.\n- "never" - Never play animated images in the message feed.\n\n**Changes**: New in Zulip 9.0 (feature level 275). Previously, animated images\nalways used to play in the message feed by default. This setting controls this\nbehaviour.\n',
            ),
            v.metadata({ examples: ['on_hover'] }),
          ),
          web_stream_unreads_count_display_policy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Configuration for which channels should be displayed with a numeric unread count in the left sidebar.\nChannels that do not have an unread count will have a simple dot indicator for whether there are any\nunread messages.\n\n- 1 - All channels\n- 2 - Unmuted channels and topics\n- 3 - No channels\n\n**Changes**: New in Zulip 8.0 (feature level 210).\n',
            ),
            v.metadata({ examples: [2] }),
          ),
          hide_ai_features: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Controls whether user wants AI features like topic summarization to\nbe hidden in all Zulip clients.\n\n**Changes**: New in Zulip 10.0 (feature level 350).\n',
            ),
          ),
          web_inbox_show_channel_folders: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how conversations with unread messages\nare displayed in the web/desktop application's Inbox view.\n\n**Changes**: New in Zulip 12.0 (feature level 431).\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          web_left_sidebar_topics_order: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2)]),
            ),
            v.description(
              "Whether the web/desktop application's left sidebar lists a\nchannel's resolved topics after its unresolved ones.\nSubscriptions can override this per channel with the\nsubscription property of the same name.\n\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
            ),
            v.metadata({ examples: [1] }),
          ),
          web_left_sidebar_show_channel_folders: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Determines whether [channel folders](/help/channel-folders)\nare used to organize how channels are displayed in the\nweb/desktop application's left sidebar.\n\n**Changes**: New in Zulip 11.0 (feature level 411).\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          web_left_sidebar_unreads_count_summary: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Determines whether the web/desktop application's left sidebar displays\nthe unread message count summary.\n\n**Changes**: New in Zulip 11.0 (feature level 398).\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_stream_desktop_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable visual desktop notifications for channel messages.\n'),
            v.metadata({ examples: [true] }),
          ),
          enable_stream_email_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable email notifications for channel messages.\n'),
            v.metadata({ examples: [true] }),
          ),
          enable_stream_push_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable mobile notifications for channel messages.\n'),
            v.metadata({ examples: [true] }),
          ),
          enable_stream_audible_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable audible desktop notifications for channel messages.\n'),
            v.metadata({ examples: [true] }),
          ),
          notification_sound: v.pipe(
            v.string(),
            v.description('Notification sound name.\n'),
            v.metadata({ examples: ['ding'] }),
          ),
          enable_desktop_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable visual desktop notifications for direct messages and @-mentions.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_sounds: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable audible desktop notifications for direct messages and\n@-mentions.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_followed_topic_desktop_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable visual desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_followed_topic_email_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable email notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_followed_topic_push_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable push notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
          enable_followed_topic_audible_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable audible desktop notifications for messages sent to followed topics.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
            ),
            v.metadata({ examples: [false] }),
          ),
          email_notifications_batching_period_seconds: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The duration (in seconds) for which the server should wait to batch\nemail notifications before sending them.\n',
            ),
            v.metadata({ examples: [120] }),
          ),
          enable_offline_email_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable email notifications for direct messages and @-mentions received\nwhen the user is offline.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_offline_push_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is offline.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_online_push_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable mobile notification for direct messages and @-mentions received\nwhen the user is online.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_digest_emails: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable digest emails when the user is away.\n'),
            v.metadata({ examples: [true] }),
          ),
          message_content_in_email_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Include the message's content in email notifications for new messages.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          pm_content_in_desktop_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include content of direct messages in desktop notifications.\n'),
            v.metadata({ examples: [true] }),
          ),
          wildcard_mentions_notify: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether wildcard mentions (E.g. @**all**) should send notifications\nlike a personal mention.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          enable_followed_topic_wildcard_mentions_notify: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether wildcard mentions (e.g., @**all**) in messages sent to followed topics\nshould send notifications like a personal mention.\n\n**Changes**: New in Zulip 8.0 (feature level 189).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          desktop_icon_count_display: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Unread count badge (appears in desktop sidebar and browser tab)\n\n- 1 - All unread messages\n- 2 - DMs, mentions, and followed topics\n- 3 - DMs and mentions\n- 4 - None\n\n**Changes**: In Zulip 8.0 (feature level 227), added `DMs, mentions, and followed\ntopics` option, renumbering the options to insert it in order.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          realm_name_in_email_notifications_policy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Whether to [include organization name in subject of message notification\nemails](/help/email-notifications#include-organization-name-in-subject-line).\n\n- 1 - Automatic\n- 2 - Always\n- 3 - Never\n\n**Changes**: New in Zulip 7.0 (feature level 168), replacing the\nprevious `realm_name_in_notifications` boolean;\n`true` corresponded to `Always`, and `false` to `Never`.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          automatically_follow_topics_policy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Which [topics to follow automatically](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          automatically_unmute_topics_in_muted_streams_policy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Which [topics to unmute automatically in muted channels](/help/mute-a-topic).\n\n- 1 - Topics the user participates in\n- 2 - Topics the user sends a message to\n- 3 - Topics the user starts\n- 4 - Never\n\n**Changes**: New in Zulip 8.0 (feature level 214).\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          automatically_follow_topics_where_mentioned: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the server will automatically mark the user as following\ntopics where the user is mentioned.\n\n**Changes**: New in Zulip 8.0 (feature level 235).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          resolved_topic_notice_auto_read_policy: v.pipe(
            v.picklist(['always', 'except_followed', 'never']),
            v.description(
              'Controls whether the resolved-topic notices are marked as read.\n\n- "always" - Always mark resolved-topic notices as read.\n- "except_followed" - Mark resolved-topic notices as read in topics not followed by the user.\n- "never" - Never mark resolved-topic notices as read.\n\n**Changes**: New in Zulip 11.0 (feature level 385).\n',
            ),
            v.metadata({ examples: ['except_followed'] }),
          ),
          presence_enabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Display the presence status to other users when online.\n'),
            v.metadata({ examples: [true] }),
          ),
          enter_sends: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether pressing Enter in the compose box sends a message\n(or saves a message edit).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          twenty_four_hour_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether time should be [displayed in 24-hour notation](/help/change-the-time-format).\n\n**Changes**: New in Zulip 5.0 (feature level 99).\nPreviously, this default was edited using the\n`default_twenty_four_hour_time` parameter to the `PATCH /realm` endpoint.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          send_private_typing_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether [typing notifications](/help/typing-notifications) be sent when composing\ndirect messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          send_stream_typing_notifications: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether [typing notifications](/help/typing-notifications) be sent when composing\nchannel messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          send_read_receipts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Whether other users are allowed to see whether you've\nread messages.\n\n**Changes**: New in Zulip 5.0 (feature level 105).\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          email_address_visibility: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              "The [policy][permission-level] for [which other users][help-email-visibility]\nin this organization can see the user's real email address.\n\n- 1 = Everyone\n- 2 = Members only\n- 3 = Administrators only\n- 4 = Nobody\n- 5 = Moderators only\n\n**Changes**: New in Zulip 7.0 (feature level 163), replacing the\nrealm-level setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[help-email-visibility]: /help/configure-email-visibility\n",
            ),
            v.metadata({ examples: [1] }),
          ),
          web_navigate_to_sent_message: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Web/desktop app setting for whether the user's view should\nautomatically go to the conversation where they sent a message.\n\n**Changes**: New in Zulip 9.0 (feature level 268). Previously,\nthis behavior was not configurable.\n",
            ),
            v.metadata({ examples: [true] }),
          ),
          web_right_click_opens_message_actions_menu: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Web/desktop app setting for whether right-clicking on a message\nopens the message actions menu instead of the browser's context menu.\n\n**Changes**: New in Zulip 14.0 (feature level 526).\n",
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/realm/linkifiers',
    describeRoute({
      operationId: 'get-linkifiers',
      summary: 'Get linkifiers',
      tags: ['server_and_organizations'],
      description:
        "List all of an organization's configured\n[linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 54). On older versions,\na similar `GET /realm/filters` endpoint was available with each entry in\na `[pattern, url_format, id]` tuple format.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        linkifiers: v.pipe(
                          v.array(
                            v.partial(
                              v.strictObject({
                                pattern: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The string regex pattern which represents the pattern that\nshould be linkified by this linkifier.\n',
                                  ),
                                ),
                                url_template: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html) compliant\nURL template to be used for linkifying matches.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced `url_format`,\nwhich contained a URL format string.\n',
                                  ),
                                ),
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The ID of the linkifier.\n'),
                                ),
                                example_input: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
                                  ),
                                ),
                                reverse_template: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
                                  ),
                                ),
                                alternative_url_templates: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'An ordered array of objects, where each object\ndescribes a linkifier.\n\nClients should always process linkifiers in the order given;\nthis is important if the realm has linkifiers with overlapping\npatterns. The order can be modified using [`PATCH\n/realm/linkifiers`](/api/reorder-linkifiers).\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          msg: '',
                          linkifiers: [
                            {
                              pattern: '#(?P<id>[0-9]+)',
                              url_template: 'https://github.com/zulip/zulip/issues/{id}',
                              id: 1,
                              example_input: '#1234',
                              reverse_template: '#{id}',
                              alternative_url_templates: [
                                'https://github.com/zulip/zulip/pull/{id}',
                              ],
                            },
                          ],
                          result: 'success',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/linkifiers',
    describeRoute({
      operationId: 'reorder-linkifiers',
      summary: 'Reorder linkifiers',
      tags: ['server_and_organizations'],
      description:
        "Change the order that the regular expression patterns in the organization's\n[linkifiers](/help/add-a-custom-linkifier) are matched in messages and topics.\nUseful when defining linkifiers with overlapping patterns.\n\n**Changes**: New in Zulip 8.0 (feature level 202). Before this feature level,\nlinkifiers were always processed in order by ID, which meant users would\nneed to delete and recreate them to reorder the list of linkifiers.\n",
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'form',
      v.object({
        ordered_linkifier_ids: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'A list of the IDs of all the linkifiers defined in this\norganization, in the desired new order.\n',
          ),
          v.metadata({ examples: [[3, 2, 1, 5]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/filters',
    describeRoute({
      operationId: 'add-linkifier',
      summary: 'Add a linkifier',
      tags: ['server_and_organizations'],
      description:
        'Configure [linkifiers](/help/add-a-custom-linkifier),\nregular expression patterns that are automatically linkified when they\nappear in messages and topics.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The numeric ID assigned to this filter.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ id: 42, result: 'success', msg: '' }] }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        pattern: LinkifierPatternSchema,
        url_template: LinkifierURLTemplateSchema,
        example_input: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
            ),
            v.metadata({ examples: ['#1234'] }),
          ),
        ),
        reverse_template: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\nServer verifies that variables extracted from example_input using\nurl_pattern when passed to reverse_template returns example_input\nback to us.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
            ),
            v.metadata({ examples: ['#{id}'] }),
          ),
        ),
        alternative_url_templates: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
            ),
            v.metadata({ examples: [['https://github.com/zulip/zulip/pull/{id}']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/realm/filters/:filter_id',
    describeRoute({
      operationId: 'remove-linkifier',
      summary: 'Remove a linkifier',
      tags: ['server_and_organizations'],
      description:
        'Remove [linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      v.object({
        filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/realm/filters/:filter_id',
    describeRoute({
      operationId: 'update-linkifier',
      summary: 'Update a linkifier',
      tags: ['server_and_organizations'],
      description:
        'Update a [linkifier](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 57).\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      v.object({
        filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        pattern: LinkifierPatternSchema,
        url_template: LinkifierURLTemplateSchema,
        example_input: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "An example input string that matches the linkifier's pattern.\nThis is required for reverse linkifiers. Passing an empty string\nwill set this field back to null.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n",
            ),
            v.metadata({ examples: ['#1234'] }),
          ),
        ),
        reverse_template: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A simple template using `{variable}` for variables that can\nbe used to generate the Markdown linkifier syntax, given a\nURL matching the URL template. Passing an empty string\nwill set this field back to null.\n\nServer verifies that variables extracted from example_input using\nurl_pattern when passed to reverse_template returns example_input\nback to us.\n\n`{{ "{{/}}" }}` can be used for literal `{/}` characters.\n\n**Changes**: New in Zulip 12.0 (feature level 471).\n',
            ),
            v.metadata({ examples: ['#{id}'] }),
          ),
        ),
        alternative_url_templates: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of additional [RFC 6570][rfc6570] compliant URL\ntemplate strings that are used for reverse linkification\n(converting pasted URLs to linkifier pattern text). These\ntemplates have no effect on forward linkification.\n\n[rfc6570]: https://www.rfc-editor.org/rfc/rfc6570.html\n\n**Changes**: New in Zulip 12.0 (feature level e2b257).\n',
            ),
            v.metadata({ examples: [['https://github.com/zulip/zulip/pull/{id}']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/playgrounds',
    describeRoute({
      operationId: 'add-code-playground',
      summary: 'Add a code playground',
      tags: ['server_and_organizations'],
      description:
        'Configure [code playgrounds](/help/code-blocks#code-playgrounds) for the organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49). A parameter encoding bug was\nfixed in Zulip 4.0 (feature level 57).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The numeric ID assigned to this playground.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ id: 1, result: 'success', msg: '' }] }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The user-visible display name of the playground which can be\nused to pick the target playground, especially when multiple\nplayground options exist for that programming language.\n',
          ),
          v.metadata({ examples: ['Python playground'] }),
        ),
        pygments_language: v.pipe(
          v.string(),
          v.description(
            'The name of the Pygments language lexer for that\nprogramming language.\n',
          ),
          v.metadata({ examples: ['Python'] }),
        ),
        url_template: v.pipe(
          v.string(),
          v.description(
            'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template for the playground. The template should\ncontain exactly one variable named `code`, which determines how the\nextracted code should be substituted in the playground URL.\n\n**Changes**: New in Zulip 8.0 (feature level 196). This replaced the\n`url_prefix` parameter, which was used to construct URLs by just\nconcatenating `url_prefix` and `code`.\n',
          ),
          v.metadata({ examples: ['https://python.example.com?code={code}'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/realm/playgrounds/:playground_id',
    describeRoute({
      operationId: 'remove-code-playground',
      summary: 'Remove a code playground',
      tags: ['server_and_organizations'],
      description:
        'Remove a [code playground](/help/code-blocks#code-playgrounds) previously\nconfigured for an organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
      responses: { '200': SimpleSuccessResponse },
    }),
    validator(
      'param',
      v.object({
        playground_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/realm/test_welcome_bot_custom_message',
    describeRoute({
      operationId: 'test-welcome-bot-custom-message',
      summary: 'Test welcome bot custom message',
      tags: ['server_and_organizations'],
      description:
        'Sends a test Welcome Bot custom message to the acting administrator.\nThis allows administrators to preview how the custom welcome message will\nappear when received by new users upon joining the organization.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        message_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The message_id of the test welcome bot custom message.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ result: 'success', msg: '', message_id: 1 }] }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        welcome_message_custom_text: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(8000)),
          v.description(
            'Custom message text, in Zulip Markdown format, to be used for\nthis test message.\n\nMaximum length is 8000 Unicode code points.\n',
          ),
          v.metadata({ examples: ["Welcome to Zulip! We're excited to have you on board."] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
