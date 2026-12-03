import { Elysia, t } from 'elysia'
import { EmailModel } from './model'

export const email = new Elysia().post('/email/enrich', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: EmailModel.postEmailEnrichHeaders,
  body: EmailModel.postEmailEnrichBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Email Enrichment Search*\n\nPerform a search:\n\n1. Add your Access Profile username and password to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIEmailID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Email":"johnsmith@somedomain"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have an email.\n\n+ <code>Email</code> = null (optional, string) ... E-mail address.',
    operationId: 'postEmailEnrich',
  },
})
