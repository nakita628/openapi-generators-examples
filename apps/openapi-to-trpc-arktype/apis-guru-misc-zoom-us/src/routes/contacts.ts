import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      type({
        search_key: 'string',
        'query_presence_status?': 'string',
        'page_size?': 'number.integer <= 25',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'contacts?': type(
          type({
            'dept?': type('string').describe(
              "Department of the contact as provided in the user's Zoom profile.",
            ),
            'direct_numbers?': type('string[]').describe(
              'Direct Number(s) of a user who has Zoom Phone license assigned.',
            ),
            'email?': type('string').describe('Email address of the contact.'),
            'extension_number?': type('string').describe(
              'Extension Number of a user who has Zoom Phone license assigned.',
            ),
            'first_name?': type('string').describe('First name of the contact.'),
            'id?': type('string').describe('User ID of the contact.'),
            'im_group_id?': type('string').describe(
              'Unique Identifier of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
            ),
            'im_group_name?': type('string').describe(
              'Name of the [IM directory group](https://support.zoom.us/hc/en-us/articles/203749815-IM-Management) in which the user has been added. An IM Directory group is not the same as a channel. IM Directory allows administrators to assign users in their account to groups that display within the Contacts list on Zoom clients. ',
            ),
            'job_title?': type('string').describe(
              "Department of the user as provided in the user's Zoom profile.",
            ),
            'last_name?': type('string').describe('Last name of the contact.'),
            'location?': type('string').describe(
              "Location of the user as provided in the user's Zoom profile.",
            ),
            'phone_number?': type('string').describe('Phone number of the user.'),
            'presence_status?': type(
              "'Do_Not_Disturb' | 'Away' | 'Available' | 'Offline'",
            ).describe(
              'Presence status of the contact in Zoom Client. The value of this field can be one of the following:\n`Do_Not_Disturb`<br> `away`<br> `Available`<br> `Offline`',
            ),
            'sip_phone_number?': type('string').describe(
              'SIP Phone number of the user. Returned only if user has SIP phone enabled.',
            ),
          }),
        ).array(),
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_size?': type('number.integer <= 25').describe(
          'The number of records returned with a single API call. Default value is `1`.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
