import { Elysia, t } from 'elysia'
import {
  CustomFieldSchema,
  TrelloIDSchema,
  PosStringOrNumberSchema,
} from '../../components/schemas'
import { CustomfieldsModel } from './model'

export const customfields = new Elysia()
  .model({
    CustomField: CustomFieldSchema,
    TrelloID: TrelloIDSchema,
    PosStringOrNumber: PosStringOrNumberSchema,
  })
  .post('/customFields', ({ body }) => { throw new Error('Not implemented') }, {
    body: CustomfieldsModel.postCustomfieldsBody,
    response: { 200: 'CustomField' },
    detail: {
      tags: [],
      summary: 'Create a new Custom Field on a Board',
      description: 'Create a new Custom Field on a board.',
      operationId: 'post-customfields',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/customFields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.getCustomfieldsIdParams,
    response: { 200: 'CustomField' },
    detail: {
      tags: [],
      summary: 'Get a Custom Field',
      operationId: 'get-customfields-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/customFields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.putCustomfieldsIdParams,
    body: CustomfieldsModel.putCustomfieldsIdBody,
    response: { 200: 'CustomField' },
    detail: {
      tags: [],
      summary: 'Update a Custom Field definition',
      description: 'Update a Custom Field definition.',
      operationId: 'put-customfields-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/customFields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.deleteCustomfieldsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Custom Field definition',
      description: 'Delete a Custom Field from a board.',
      operationId: 'delete-customfields-id',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/customFields/:id/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.postCustomfieldsIdOptionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Options of Custom Field drop down',
      description: 'Get the options of a drop down Custom Field',
      operationId: 'post-customfields-id-options',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/customFields/:id/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.getCustomfieldsIdOptionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add Option to Custom Field dropdown',
      description: 'Add an option to a dropdown Custom Field',
      operationId: 'get-customfields-id-options',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/customFields/:id/options/:idCustomFieldOption', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.getCustomfieldsOptionsIdcustomfieldoptionParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Option of Custom Field dropdown',
      description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
      operationId: 'get-customfields-options-idcustomfieldoption',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .delete('/customFields/:id/options/:idCustomFieldOption', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomfieldsModel.deleteCustomfieldsOptionsIdcustomfieldoptionParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete Option of Custom Field dropdown',
      description: 'Delete an option from a Custom Field dropdown.',
      operationId: 'delete-customfields-options-idcustomfieldoption',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
