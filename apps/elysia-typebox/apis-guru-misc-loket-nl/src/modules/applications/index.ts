import { Elysia, t } from 'elysia'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .get('/applications/:applicationId/authorizations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationAuthorizationsByApplicationIdParams,
    headers: ApplicationsModel.GetApplicationAuthorizationsByApplicationIdHeaders,
    response: {
      200: t.Void(),
      400: ApplicationsModel.GetApplicationAuthorizationsByApplicationIdResponse400,
      401: ApplicationsModel.GetApplicationAuthorizationsByApplicationIdResponse401,
      403: ApplicationsModel.GetApplicationAuthorizationsByApplicationIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Application'],
      summary: 'Authorizations for the application',
      description:
        '__Activity name :__ GetApplicationAuthorizationsByApplicationId\n\nGet the authorizations of the application.\nWe expose which activities are accessable by the application and which "rechten" and "producten" are required for the user/employer to enable those activities.\n',
      operationId: 'GetApplicationAuthorizationsByApplicationId',
    },
  })
  .get('/applications/:applicationId/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.GetApplicationLogoParams,
    headers: ApplicationsModel.GetApplicationLogoHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ApplicationsModel.GetApplicationLogoResponse401,
      403: ApplicationsModel.GetApplicationLogoResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Application'],
      summary: 'Download the application logo',
      description:
        '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
      operationId: 'GetApplicationLogo',
    },
  })
