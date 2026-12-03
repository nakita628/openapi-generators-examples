import { Elysia, t } from 'elysia'
import { AddressModel } from './model'

export const address = new Elysia().post('/address/autocomplete', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: AddressModel.postAddressAutocompleteHeaders,
  body: AddressModel.postAddressAutocompleteBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Address Autocomplete Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIAddressAutoComplete\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Input":"1821 Q"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have parts of the address.\n\n+ <code>Input</code> = null (optional, string) ... address.',
    operationId: 'postAddressAutocomplete',
  },
})
