import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                contacts: z
                  .array(
                    z.object({
                      dept: z
                        .string()
                        .meta({
                          description:
                            "Department of the contact as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      direct_numbers: z
                        .array(z.string())
                        .meta({
                          description:
                            'Direct Number(s) of a user who has Zoom Phone license assigned.',
                        })
                        .exactOptional(),
                      email: z
                        .string()
                        .meta({ description: 'Email address of the contact.' })
                        .exactOptional(),
                      extension_number: z
                        .string()
                        .meta({
                          description:
                            'Extension Number of a user who has Zoom Phone license assigned.',
                        })
                        .exactOptional(),
                      first_name: z
                        .string()
                        .meta({ description: 'First name of the contact.' })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ description: 'User ID of the contact.' })
                        .exactOptional(),
                      im_group_id: z
                        .string()
                        .meta({
                          description:
                            'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                        })
                        .exactOptional(),
                      im_group_name: z
                        .string()
                        .meta({
                          description:
                            'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                        })
                        .exactOptional(),
                      job_title: z
                        .string()
                        .meta({
                          description:
                            "Department of the user as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      last_name: z
                        .string()
                        .meta({ description: 'Last name of the contact.' })
                        .exactOptional(),
                      location: z
                        .string()
                        .meta({
                          description:
                            "Location of the user as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      phone_number: z
                        .string()
                        .meta({ description: 'Phone number of the user.' })
                        .exactOptional(),
                      presence_status: z
                        .enum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'])
                        .meta({
                          description:
                            'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                        })
                        .exactOptional(),
                      sip_phone_number: z
                        .string()
                        .meta({
                          description:
                            'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                next_page_token: z
                  .string()
                  .meta({
                    description:
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  })
                  .exactOptional(),
                page_size: z
                  .int()
                  .max(25)
                  .meta({
                    description:
                      'The number of records returned with a single API call. Default value is `1`.',
                  })
                  .exactOptional(),
              }),
            ),
          },
          'application/xml': {
            schema: resolver(
              z.object({
                contacts: z
                  .array(
                    z.object({
                      dept: z
                        .string()
                        .meta({
                          description:
                            "Department of the contact as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      direct_numbers: z
                        .array(z.string())
                        .meta({
                          description:
                            'Direct Number(s) of a user who has Zoom Phone license assigned.',
                        })
                        .exactOptional(),
                      email: z
                        .string()
                        .meta({ description: 'Email address of the contact.' })
                        .exactOptional(),
                      extension_number: z
                        .string()
                        .meta({
                          description:
                            'Extension Number of a user who has Zoom Phone license assigned.',
                        })
                        .exactOptional(),
                      first_name: z
                        .string()
                        .meta({ description: 'First name of the contact.' })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({ description: 'User ID of the contact.' })
                        .exactOptional(),
                      im_group_id: z
                        .string()
                        .meta({
                          description:
                            'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                        })
                        .exactOptional(),
                      im_group_name: z
                        .string()
                        .meta({
                          description:
                            'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
                        })
                        .exactOptional(),
                      job_title: z
                        .string()
                        .meta({
                          description:
                            "Department of the user as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      last_name: z
                        .string()
                        .meta({ description: 'Last name of the contact.' })
                        .exactOptional(),
                      location: z
                        .string()
                        .meta({
                          description:
                            "Location of the user as provided in the user's Zoom profile.",
                        })
                        .exactOptional(),
                      phone_number: z
                        .string()
                        .meta({ description: 'Phone number of the user.' })
                        .exactOptional(),
                      presence_status: z
                        .enum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'])
                        .meta({
                          description:
                            'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
                        })
                        .exactOptional(),
                      sip_phone_number: z
                        .string()
                        .meta({
                          description:
                            'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                next_page_token: z
                  .string()
                  .meta({
                    description:
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                  })
                  .exactOptional(),
                page_size: z
                  .int()
                  .max(25)
                  .meta({
                    description:
                      'The number of records returned with a single API call. Default value is `1`.',
                  })
                  .exactOptional(),
              }),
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
    z.object({
      search_key: z.string(),
      query_presence_status: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(25),
        )
        .default(1)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
