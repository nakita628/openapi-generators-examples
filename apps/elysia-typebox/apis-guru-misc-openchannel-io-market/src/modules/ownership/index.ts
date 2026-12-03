import { Elysia, t } from 'elysia'
import { OwnershipModel } from './model'

export const ownership = new Elysia()
  .get('/ownership', ({ query }) => { throw new Error('Not implemented') }, {
    query: OwnershipModel.getOwnershipQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Returns a paginated list of app licenses',
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      operationId: 'getOwnership',
    },
  })
  .post('/ownership/install', ({ query }) => { throw new Error('Not implemented') }, {
    query: OwnershipModel.postOwnershipInstallQuery,
    response: {
      400: t.Void(),
      402: t.Void(),
      404: t.Void(),
      409: t.Void(),
      412: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Aquires an app license for a user (installs app)',
      description:
        ' - This method is called on behalf of a user - This method requires either a modelId from the app or a custom model - User data and statistics are recorded when this method is called ',
      operationId: 'postOwnershipInstall',
    },
  })
  .post('/ownership/uninstall/:ownershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OwnershipModel.postOwnershipUninstallByOwnershipIdParams,
    query: OwnershipModel.postOwnershipUninstallByOwnershipIdQuery,
    response: { 400: t.Void(), 404: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Uninstalls a license for a particular user and app (uninstalls app)',
      description:
        ' - This method is called on behalf of a user - User data and statistics are recorded when this method is called ',
      operationId: 'postOwnershipUninstallByOwnershipId',
    },
  })
  .get('/ownership/:ownershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnershipModel.getOwnershipByOwnershipIdParams,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Returns an ownership record',
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      operationId: 'getOwnershipByOwnershipId',
    },
  })
  .post('/ownership/:ownershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OwnershipModel.postOwnershipByOwnershipIdParams,
    query: OwnershipModel.postOwnershipByOwnershipIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Updates an ownership record',
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      operationId: 'postOwnershipByOwnershipId',
    },
  })
  .patch('/ownership/:ownershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OwnershipModel.patchOwnershipByOwnershipIdParams,
    query: OwnershipModel.patchOwnershipByOwnershipIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['ownership : Find ownership'],
      summary: 'Updates ownership fields',
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      operationId: 'patchOwnershipByOwnershipId',
    },
  })
