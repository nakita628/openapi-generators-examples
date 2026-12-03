import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  contacts: Type.Optional(
                    Type.Array(
                      Type.Object({
                        dept: Type.Optional(
                          Type.String({
                            description:
                              "Department of the contact as provided in the user's Zoom profile.",
                          }),
                        ),
                        direct_numbers: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Direct Number(s) of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        email: Type.Optional(
                          Type.String({ description: 'Email address of the contact.' }),
                        ),
                        extension_number: Type.Optional(
                          Type.String({
                            description:
                              'Extension Number of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        first_name: Type.Optional(
                          Type.String({ description: 'First name of the contact.' }),
                        ),
                        id: Type.Optional(Type.String({ description: 'User ID of the contact.' })),
                        im_group_id: Type.Optional(
                          Type.String({
                            description:
                              'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        im_group_name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        job_title: Type.Optional(
                          Type.String({
                            description:
                              "Department of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        last_name: Type.Optional(
                          Type.String({ description: 'Last name of the contact.' }),
                        ),
                        location: Type.Optional(
                          Type.String({
                            description:
                              "Location of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        phone_number: Type.Optional(
                          Type.String({ description: 'Phone number of the user.' }),
                        ),
                        presence_status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('Do_Not_Disturb'),
                              Type.Literal('Away'),
                              Type.Literal('Available'),
                              Type.Literal('Offline'),
                            ],
                            {
                              description:
                                'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                            },
                          ),
                        ),
                        sip_phone_number: Type.Optional(
                          Type.String({
                            description:
                              'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Type.Optional(
                    Type.String({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Type.Optional(
                    Type.Integer({
                      maximum: 25,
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
              toStandardSchemaV1(
                Type.Object({
                  contacts: Type.Optional(
                    Type.Array(
                      Type.Object({
                        dept: Type.Optional(
                          Type.String({
                            description:
                              "Department of the contact as provided in the user's Zoom profile.",
                          }),
                        ),
                        direct_numbers: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Direct Number(s) of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        email: Type.Optional(
                          Type.String({ description: 'Email address of the contact.' }),
                        ),
                        extension_number: Type.Optional(
                          Type.String({
                            description:
                              'Extension Number of a user who has Zoom Phone license assigned.',
                          }),
                        ),
                        first_name: Type.Optional(
                          Type.String({ description: 'First name of the contact.' }),
                        ),
                        id: Type.Optional(Type.String({ description: 'User ID of the contact.' })),
                        im_group_id: Type.Optional(
                          Type.String({
                            description:
                              'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        im_group_name: Type.Optional(
                          Type.String({
                            description:
                              'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                          }),
                        ),
                        job_title: Type.Optional(
                          Type.String({
                            description:
                              "Department of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        last_name: Type.Optional(
                          Type.String({ description: 'Last name of the contact.' }),
                        ),
                        location: Type.Optional(
                          Type.String({
                            description:
                              "Location of the user as provided in the user's Zoom profile.",
                          }),
                        ),
                        phone_number: Type.Optional(
                          Type.String({ description: 'Phone number of the user.' }),
                        ),
                        presence_status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('Do_Not_Disturb'),
                              Type.Literal('Away'),
                              Type.Literal('Available'),
                              Type.Literal('Offline'),
                            ],
                            {
                              description:
                                'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                            },
                          ),
                        ),
                        sip_phone_number: Type.Optional(
                          Type.String({
                            description:
                              'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Type.Optional(
                    Type.String({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Type.Optional(
                    Type.Integer({
                      maximum: 25,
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
    toStandardSchemaV1(
      Type.Object({
        search_key: Type.String(),
        query_presence_status: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_page_token: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
