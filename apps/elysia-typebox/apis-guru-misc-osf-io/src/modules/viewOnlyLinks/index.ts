import { Elysia, t } from 'elysia'
import { ViewOnlyLinksModel } from './model'

export const viewOnlyLinks = new Elysia()
  .get('/view_only_links/:link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ViewOnlyLinksModel.view_only_links_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['View Only Links'],
      summary: 'Retrieve a view only link',
      description:
        'Retrieves details about a specific view only link.\n#### Permissions\nOnly project administrators may retrieve the details of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'view_only_links_read',
    },
  })
  .get('/view_only_links/:link_id/nodes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ViewOnlyLinksModel.view_only_links_node_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['View Only Links'],
      summary: 'List all nodes',
      description:
        "\nThe list of nodes which this view only link gives read-only access to.\n#### Permissions\nOnly project administrators may retrieve the nodes of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'view_only_links_node_list',
    },
  })
