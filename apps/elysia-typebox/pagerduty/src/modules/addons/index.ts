import { Elysia, t } from 'elysia'
import {
  AddonSchema,
  AddonReferenceSchema,
  PaginationSchema,
  ReferenceSchema,
} from '../../components/schemas'
import { AddonsModel } from './model'

export const addons = new Elysia()
  .model({
    Addon: AddonSchema,
    AddonReference: AddonReferenceSchema,
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
  })
  .get('/addons', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AddonsModel.listAddonQuery,
    headers: AddonsModel.listAddonHeaders,
    response: {
      200: AddonsModel.listAddonResponse200,
      400: AddonsModel.listAddonResponse400,
      401: AddonsModel.listAddonResponse401,
      403: AddonsModel.listAddonResponse403,
      429: AddonsModel.listAddonResponse429,
    },
    detail: {
      tags: ['Add-ons'],
      summary: 'List installed Add-ons',
      description:
        "List all of the Add-ons installed on your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      operationId: 'listAddon',
    },
  })
  .post('/addons', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AddonsModel.createAddonHeaders,
    body: AddonsModel.createAddonBody,
    response: {
      201: AddonsModel.createAddonResponse201,
      400: AddonsModel.createAddonResponse400,
      401: AddonsModel.createAddonResponse401,
      403: AddonsModel.createAddonResponse403,
      429: AddonsModel.createAddonResponse429,
    },
    detail: {
      tags: ['Add-ons'],
      summary: 'Install an Add-on',
      description:
        "Install an Add-on for your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      operationId: 'createAddon',
    },
  })
  .get('/addons/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AddonsModel.getAddonParams,
    headers: AddonsModel.getAddonHeaders,
    response: {
      200: AddonsModel.getAddonResponse200,
      400: AddonsModel.getAddonResponse400,
      401: AddonsModel.getAddonResponse401,
      403: AddonsModel.getAddonResponse403,
      404: AddonsModel.getAddonResponse404,
      429: AddonsModel.getAddonResponse429,
    },
    detail: {
      tags: ['Add-ons'],
      summary: 'Get an Add-on',
      description:
        "Get details about an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      operationId: 'getAddon',
    },
  })
  .put('/addons/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AddonsModel.updateAddonParams,
    headers: AddonsModel.updateAddonHeaders,
    body: AddonsModel.updateAddonBody,
    response: {
      200: AddonsModel.updateAddonResponse200,
      400: AddonsModel.updateAddonResponse400,
      401: AddonsModel.updateAddonResponse401,
      403: AddonsModel.updateAddonResponse403,
      404: AddonsModel.updateAddonResponse404,
      429: AddonsModel.updateAddonResponse429,
    },
    detail: {
      tags: ['Add-ons'],
      summary: 'Update an Add-on',
      description:
        "Update an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      operationId: 'updateAddon',
    },
  })
  .delete('/addons/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AddonsModel.deleteAddonParams,
    headers: AddonsModel.deleteAddonHeaders,
    response: {
      204: t.Void(),
      401: AddonsModel.deleteAddonResponse401,
      403: AddonsModel.deleteAddonResponse403,
      404: AddonsModel.deleteAddonResponse404,
      429: AddonsModel.deleteAddonResponse429,
    },
    detail: {
      tags: ['Add-ons'],
      summary: 'Delete an Add-on',
      description:
        "Remove an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      operationId: 'deleteAddon',
    },
  })
