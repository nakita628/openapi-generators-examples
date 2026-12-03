import { Elysia } from 'elysia'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    AddCustomHostname: AddCustomHostnameSchema,
    DeleteCustomDomainSchema: DeleteCustomDomainSchemaSchema,
    ListCustomDomainSchema: ListCustomDomainSchemaSchema,
  })
  .get('/teams/current/custom_domains', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListCustomDomainSchema' },
    detail: {
      tags: ['Notifications'],
      summary: 'List all custom domains and their verification statuses for the project',
      operationId: 'listCustomDomains',
    },
  })
  .post('/teams/current/custom_domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddCustomHostname',
    response: { 200: 'AddCustomHostname' },
    detail: {
      tags: ['Notifications'],
      summary: 'Add a custom domain to the project',
      operationId: 'addCustomDomain',
    },
  })
  .delete('/teams/current/custom_domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteCustomDomainParams,
    response: { 200: 'DeleteCustomDomainSchema' },
    detail: {
      tags: ['Notifications'],
      summary: 'Removes a custom domain from the project',
      operationId: 'deleteCustomDomain',
    },
  })
