import { Elysia } from 'elysia'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  UpdateContactPropertyOptionsSchema,
  UpdateContactPropertyResponseSuccessSchema,
} from '../../components/schemas'
import { ContactPropertiesModel } from './model'

export const contactProperties = new Elysia()
  .model({
    CreateContactPropertyOptions: CreateContactPropertyOptionsSchema,
    CreateContactPropertyResponseSuccess: CreateContactPropertyResponseSuccessSchema,
    GetContactPropertyResponseSuccess: GetContactPropertyResponseSuccessSchema,
    ListContactPropertiesResponseSuccess: ListContactPropertiesResponseSuccessSchema,
    RemoveContactPropertyResponseSuccess: RemoveContactPropertyResponseSuccessSchema,
    UpdateContactPropertyOptions: UpdateContactPropertyOptionsSchema,
    UpdateContactPropertyResponseSuccess: UpdateContactPropertyResponseSuccessSchema,
  })
  .get('/contact-properties', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactPropertiesModel.contactPropertiesListQuery,
    response: { 200: 'ListContactPropertiesResponseSuccess' },
    detail: {
      tags: ['Contact Properties'],
      summary: 'Retrieve a list of contact properties',
      operationId: 'contact-properties/list',
    },
  })
  .post('/contact-properties', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateContactPropertyOptions',
    response: { 201: 'CreateContactPropertyResponseSuccess' },
    detail: {
      tags: ['Contact Properties'],
      summary: 'Create a new contact property',
      operationId: 'contact-properties/create',
    },
  })
  .get('/contact-properties/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactPropertiesModel.contactPropertiesGetParams,
    response: { 200: 'GetContactPropertyResponseSuccess' },
    detail: {
      tags: ['Contact Properties'],
      summary: 'Retrieve a single contact property',
      operationId: 'contact-properties/get',
    },
  })
  .delete('/contact-properties/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactPropertiesModel.contactPropertiesRemoveParams,
    response: { 200: 'RemoveContactPropertyResponseSuccess' },
    detail: {
      tags: ['Contact Properties'],
      summary: 'Remove an existing contact property',
      operationId: 'contact-properties/remove',
    },
  })
  .patch('/contact-properties/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactPropertiesModel.contactPropertiesUpdateParams,
    body: 'UpdateContactPropertyOptions',
    response: { 200: 'UpdateContactPropertyResponseSuccess' },
    detail: {
      tags: ['Contact Properties'],
      summary: 'Update an existing contact property',
      operationId: 'contact-properties/update',
    },
  })
