import { Elysia } from 'elysia'
import { CustomAppSchema, OrganizationSchema } from '../../components/schemas'
import { PlaycustomappModel } from './model'

export const playcustomapp = new Elysia()
  .model({ CustomApp: CustomAppSchema, Organization: OrganizationSchema })
  .post('/playcustomapp/v1/accounts/:account/customApps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PlaycustomappModel.playcustomappAccountsCustomAppsCreateParams,
    query: PlaycustomappModel.playcustomappAccountsCustomAppsCreateQuery,
    body: 'CustomApp',
    response: { 200: 'CustomApp' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new custom app.',
      operationId: 'playcustomapp.accounts.customApps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
