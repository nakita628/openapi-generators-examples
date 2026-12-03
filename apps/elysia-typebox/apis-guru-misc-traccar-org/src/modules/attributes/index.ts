import { Elysia, t } from 'elysia'
import { AttributeSchema } from '../../components/schemas'
import { AttributesModel } from './model'

export const attributes = new Elysia()
  .model({ Attribute: AttributeSchema })
  .get('/attributes/computed', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttributesModel.getAttributesComputedQuery,
    response: { 200: AttributesModel.getAttributesComputedResponse200 },
    detail: {
      tags: ['Attributes'],
      summary: 'Fetch a list of Attributes',
      description: 'Without params, it returns a list of Attributes the user has access to',
      operationId: 'getAttributesComputed',
    },
  })
  .post('/attributes/computed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Attribute',
    response: { 200: 'Attribute' },
    detail: {
      tags: ['Attributes'],
      summary: 'Create an Attribute',
      operationId: 'postAttributesComputed',
    },
  })
  .put('/attributes/computed/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AttributesModel.putAttributesComputedByIdParams,
    body: 'Attribute',
    response: { 200: 'Attribute' },
    detail: {
      tags: ['Attributes'],
      summary: 'Update an Attribute',
      operationId: 'putAttributesComputedById',
    },
  })
  .delete('/attributes/computed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttributesModel.deleteAttributesComputedByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Attributes'],
      summary: 'Delete an Attribute',
      operationId: 'deleteAttributesComputedById',
    },
  })
