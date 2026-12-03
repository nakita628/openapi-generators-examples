import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const contactsHandler = new Hono().get(
  '/contacts',
  describeRoute({
    description:
      "A user under an organization's Zoom account has internal users listed under Company Contacts in the Zoom Client. Use this API to search users that are in the company contacts of a Zoom account. Using the `search_key` query parameter, provide either first name, last name or the email address of the user that you would like to search for. Optionally, set `query_presence_status` to `true` in order to include the presence status of a contact. <br><br>\n\n**Scopes:** `contact:read:admin`, `contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ",
    operationId: 'searchCompanyContacts',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  contacts: [
                    {
                      direct_numbers: [111111, 222222],
                      email: 'qui@djfsd.sdfjhdf',
                      extension_number: '010',
                      first_name: 'John',
                      id: 'isds324bdfsf',
                      im_group_id: 'fhksdhfew34hjds',
                      im_group_name: 'Engineering',
                      last_name: 'Doe',
                      phone_number: '00000000',
                      presence_status: 'Offline',
                      sip_phone_number: '11111111',
                    },
                  ],
                  next_page_token: ' ',
                  page_size: 1,
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  contacts: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        dept: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Department of the contact as provided in the user's Zoom profile.",
                          }),
                        ),
                        direct_numbers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Direct Number(s) of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Email address of the contact.' }),
                        ),
                        extension_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Extension Number of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        first_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'First name of the contact.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'User ID of the contact.' }),
                        ),
                        im_group_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        im_group_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        job_title: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Department of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        last_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Last name of the contact.' }),
                        ),
                        location: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Location of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        phone_number: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Phone number of the user.' }),
                        ),
                        presence_status: Schema.optionalKey(
                          Schema.Literals([
                            'Do_Not_Disturb',
                            'Away',
                            'Available',
                            'Offline',
                          ]).annotate({
                            description:
                              'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                          }),
                        ),
                        sip_phone_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(25)).annotate({
                      description:
                        'The number of records returned with a single API call. Default value is `1`.',
                    }),
                  ),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  contacts: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        dept: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Department of the contact as provided in the user's Zoom profile.",
                          }),
                        ),
                        direct_numbers: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Direct Number(s) of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        email: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Email address of the contact.' }),
                        ),
                        extension_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Extension Number of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        first_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'First name of the contact.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'User ID of the contact.' }),
                        ),
                        im_group_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        im_group_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        job_title: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Department of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        last_name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Last name of the contact.' }),
                        ),
                        location: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Location of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        phone_number: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Phone number of the user.' }),
                        ),
                        presence_status: Schema.optionalKey(
                          Schema.Literals([
                            'Do_Not_Disturb',
                            'Away',
                            'Available',
                            'Offline',
                          ]).annotate({
                            description:
                              'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                          }),
                        ),
                        sip_phone_number: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(25)).annotate({
                      description:
                        'The number of records returned with a single API call. Default value is `1`.',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: '**HTTP Status Code:** `200`<br>\nContact returned successfully.',
      },
    },
    summary: 'Search company contacts',
    tags: ['Contacts'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        search_key: Schema.String,
        query_presence_status: Schema.optionalKey(Schema.String),
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(25))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        next_page_token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
