import { Elysia } from 'elysia'
import { BuscaautocompleteModel } from './model'

export const buscaautocomplete = new Elysia().get(
  '/buscaautocomplete',
  ({ query, headers }) => { throw new Error('Not implemented') },
  {
    query: BuscaautocompleteModel.AutoCompleteQuery,
    headers: BuscaautocompleteModel.AutoCompleteHeaders,
    response: { 200: BuscaautocompleteModel.AutoCompleteResponse200 },
    detail: {
      tags: ['Autocomplete'],
      summary: 'Product Search Autocomplete',
      description:
        "Retrieves product's information related to the searched string.\r\n`{{searchString}} is the part of string the user is looking for.\r\nE.g.: `ref` | `refrig` | `refrigerator`",
      operationId: 'AutoComplete',
    },
  },
)
