import { Elysia, t } from 'elysia'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .get('/resources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.showResourcesForAllAccountsQuery,
    headers: ResourcesModel.showResourcesForAllAccountsHeaders,
    response: {
      200: ResourcesModel.showResourcesForAllAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['resources'],
      summary: 'Lists resources within an organization account.',
      description:
        'Lists resources within an organization account.\n\nIn the absence of an `account` query parameter, shows results for the account of the authorization token user.\n\nIf an `account` query parameter is given, shows results for the specified account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters can\nbe combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`."\n',
      operationId: 'showResourcesForAllAccounts',
      security: [{ conjurAuth: [] }],
    },
  })
  .get('/resources/:account', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.showResourcesForAccountParams,
    query: ResourcesModel.showResourcesForAccountQuery,
    headers: ResourcesModel.showResourcesForAccountHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['resources'],
      summary: 'Lists resources within an organization account.',
      description:
        'Lists resources within an organization account.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give `limit` a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
      operationId: 'showResourcesForAccount',
      security: [{ conjurAuth: [] }],
    },
  })
  .get('/resources/:account/:kind', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.showResourcesForKindParams,
    query: ResourcesModel.showResourcesForKindQuery,
    headers: ResourcesModel.showResourcesForKindHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['resources'],
      summary: 'Lists resources of the same kind within an organization account.',
      description:
        'Lists resources of the same kind within an organization account.\n\nKinds of resources include: policy, user, host, group, layer, or variable\n\nIf a `limit` is given, returns no more than that number of results.\nProviding an `offset` skips a number of resources before returning the rest.\nIn addition, providing an `offset` will give `limit` a default value of 10 if\nnone other is provided. These two parameters can be combined to page through results.\n\nIf the parameter `count` is `true`, returns only the number of items in the list.\n\n##### Text search\n\nIf the `search` parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weighs results so that those\nwith matching id or a matching value of an annotation called `name` appear first, then those with\nanother matching annotation value, and finally those with a matching  `kind`.\n',
      operationId: 'showResourcesForKind',
      security: [{ conjurAuth: [] }],
    },
  })
  .get('/resources/:account/:kind/:identifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.showResourceParams,
    query: ResourcesModel.showResourceQuery,
    headers: ResourcesModel.showResourceHeaders,
    response: {
      200: ResourcesModel.showResourceResponse200,
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['resources'],
      summary: 'Shows a description of a single resource.',
      description:
        'Details about a single resource.\n\nIf `permitted_roles` and `privilege` are given, Conjur lists the\nroles with the specified privilege on the resource.\n\nIf `check`, `privilege` and `role` are given, Conjur checks if the\nspecified role has the privilege on the resource.\n\nIf `permitted_roles` and `check` are both given, Conjur responds to the `check` call ONLY.\n\n##### Permissions Required\n',
      operationId: 'showResource',
      security: [{ conjurAuth: [] }],
    },
  })
