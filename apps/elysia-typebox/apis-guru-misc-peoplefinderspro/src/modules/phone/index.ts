import { Elysia, t } from 'elysia'
import { PhoneModel } from './model'

export const phone = new Elysia().post('/phone/enrich', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: PhoneModel.postPhoneEnrichHeaders,
  body: PhoneModel.postPhoneEnrichBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Phone Enrichment Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPICallerID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Phone":"(123) 456-7890"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have a phone number.\n\n+ <code>Phone</code> = null (optional, string) ... Phone number (formats: ###-###-####, (###) ###-####).',
    operationId: 'postPhoneEnrich',
  },
})
