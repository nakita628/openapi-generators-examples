import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  searchCompanyContactsQuery: t.Object({
    search_key: t.String(),
    query_presence_status: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 25, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  searchCompanyContactsResponse200: t.Object({
    contacts: t.Optional(
      t.Array(
        t.Object({
          dept: t.Optional(
            t.String({
              description: "Department of the contact as provided in the user's Zoom profile.",
            }),
          ),
          direct_numbers: t.Optional(
            t.Array(t.String(), {
              description: 'Direct Number(s) of a user who has Zoom Phone license assigned.',
            }),
          ),
          email: t.Optional(t.String({ description: 'Email address of the contact.' })),
          extension_number: t.Optional(
            t.String({
              description: 'Extension Number of a user who has Zoom Phone license assigned.',
            }),
          ),
          first_name: t.Optional(t.String({ description: 'First name of the contact.' })),
          id: t.Optional(t.String({ description: 'User ID of the contact.' })),
          im_group_id: t.Optional(
            t.String({
              description:
                'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
            }),
          ),
          im_group_name: t.Optional(
            t.String({
              description:
                'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
            }),
          ),
          job_title: t.Optional(
            t.String({
              description: "Department of the user as provided in the user's Zoom profile.",
            }),
          ),
          last_name: t.Optional(t.String({ description: 'Last name of the contact.' })),
          location: t.Optional(
            t.String({
              description: "Location of the user as provided in the user's Zoom profile.",
            }),
          ),
          phone_number: t.Optional(t.String({ description: 'Phone number of the user.' })),
          presence_status: t.Optional(
            t.UnionEnum(['Do_Not_Disturb', 'Away', 'Available', 'Offline'], {
              description:
                'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
              default: undefined,
            }),
          ),
          sip_phone_number: t.Optional(
            t.String({
              description:
                'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 25,
        description: 'The number of records returned with a single API call. Default value is `1`.',
      }),
    ),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
