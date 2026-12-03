import { Elysia } from 'elysia'
import { ContactsModel } from './model'

export const contacts = new Elysia().get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
  query: ContactsModel.searchCompanyContactsQuery,
  response: { 200: ContactsModel.searchCompanyContactsResponse200 },
  detail: {
    tags: ['Contacts'],
    summary: 'Search company contacts',
    description:
      "A user under an organization's Zoom account has internal users listed under Company Contacts in the Zoom Client. Use this API to search users that are in the company contacts of a Zoom account. Using the `search_key` query parameter, provide either first name, last name or the email address of the user that you would like to search for. Optionally, set `query_presence_status` to `true` in order to include the presence status of a contact. <br><br>\n\n**Scopes:** `contact:read:admin`, `contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ",
    operationId: 'searchCompanyContacts',
  },
})
