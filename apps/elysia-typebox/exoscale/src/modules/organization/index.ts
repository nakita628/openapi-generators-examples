import { Elysia } from 'elysia'
import { OrganizationSchema } from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({ Organization: OrganizationSchema })
  .get('/organization', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Organization' },
    detail: {
      tags: ['organization'],
      summary: 'Retrieve an organization',
      operationId: 'get-organization',
    },
  })
