import { Elysia } from 'elysia'
import { ErrorSchema, ExtensionsSchema } from '../../components/schemas'
import { ExtensionsModel } from './model'

export const extensions = new Elysia()
  .model({ Error: ErrorSchema, Extensions: ExtensionsSchema })
  .get('/extensions', () => { throw new Error('Not implemented') }, {
    response: {
      200: ExtensionsModel.listExtensionsResponse200,
      401: ExtensionsModel.listExtensionsResponse401,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      operationId: 'listExtensions',
    },
  })
  .patch('/extensions/:bundle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.updateExtensionsParams,
    body: ExtensionsModel.updateExtensionsBody,
    response: {
      200: ExtensionsModel.updateExtensionsResponse200,
      401: ExtensionsModel.updateExtensionsResponse401,
      404: ExtensionsModel.updateExtensionsResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensions',
    },
  })
  .patch('/extensions/:bundle/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExtensionsModel.updateExtensionBundleParams,
    body: ExtensionsModel.updateExtensionBundleBody,
    response: {
      200: ExtensionsModel.updateExtensionBundleResponse200,
      401: ExtensionsModel.updateExtensionBundleResponse401,
      404: ExtensionsModel.updateExtensionBundleResponse404,
    },
    detail: {
      tags: ['Extensions'],
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensionBundle',
    },
  })
