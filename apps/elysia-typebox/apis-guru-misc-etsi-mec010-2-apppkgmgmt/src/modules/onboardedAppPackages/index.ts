import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema } from '../../components/schemas'
import { OnboardedAppPackagesModel } from './model'

export const onboardedAppPackages = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema })
  .get('/onboarded_app_packages/:appDId/appd', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OnboardedAppPackagesModel.appDGETParams,
    query: OnboardedAppPackagesModel.appDGETQuery,
    response: {
      200: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      operationId: 'appDGET',
    },
  })
  .get('/onboarded_app_packages/:appDId/package_content', ({ params }) => { throw new Error('Not implemented') }, {
    params: OnboardedAppPackagesModel.appDIdGETParams,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      416: t.Void(),
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      operationId: 'appDIdGET',
    },
  })
  .put('/onboarded_app_packages/:appDId/package_content', ({ params }) => { throw new Error('Not implemented') }, {
    params: OnboardedAppPackagesModel.appDIdPUTParams,
    response: {
      202: t.Void(),
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      409: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Uploads the content of application package.',
      description: 'Uploads the content of application package.',
      operationId: 'appDIdPUT',
    },
  })
