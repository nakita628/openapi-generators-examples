import { Elysia, t } from 'elysia'
import { NetworksModel } from './model'

export const networks = new Elysia()
  .get('/networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworksModel.getNetworksQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Network'],
      summary: 'Get a list of networks',
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      operationId: 'getNetworks',
      security: [{ api_key: [] }],
    },
  })
  .get('/networks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworksModel.getNetworksByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Network'],
      summary: 'Get a specific network',
      description:
        '### Deprecations\n\n- The attribute `cover_image_id` has been replaced with the relationship `cover_image`\n  and will be removed from the response in a future release.\n',
      operationId: 'getNetworksById',
      security: [{ api_key: [] }],
    },
  })
