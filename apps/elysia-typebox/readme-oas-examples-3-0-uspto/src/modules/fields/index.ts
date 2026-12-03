import { Elysia } from 'elysia'
import { FieldsModel } from './model'

export const fields = new Elysia().get('/:dataset/:version/fields', ({ params }) => { throw new Error('Not implemented') }, {
  params: FieldsModel.listSearchableFieldsParams,
  response: {
    200: FieldsModel.listSearchableFieldsResponse200,
    404: FieldsModel.listSearchableFieldsResponse404,
  },
  detail: {
    tags: ['metadata'],
    summary:
      'Provides the general information about the API and the list of fields that can be used to query the dataset.',
    description:
      "This GET API returns the list of all the searchable field names that are in the oa_citations. Please see the 'fields' attribute which returns an array of field names. Each field or a combination of fields can be searched using the syntax options shown below.",
    operationId: 'list-searchable-fields',
  },
})
