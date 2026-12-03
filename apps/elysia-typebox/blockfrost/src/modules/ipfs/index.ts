import { Elysia, t } from 'elysia'
import { IpfsModel } from './model'

export const ipfs = new Elysia()
  .post('/ipfs/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: IpfsModel.ipfs_addBody,
    response: {
      200: IpfsModel.ipfs_addResponse200,
      400: IpfsModel.ipfs_addResponse400,
      403: IpfsModel.ipfs_addResponse403,
      404: IpfsModel.ipfs_addResponse404,
      418: IpfsModel.ipfs_addResponse418,
      429: IpfsModel.ipfs_addResponse429,
      500: IpfsModel.ipfs_addResponse500,
    },
    detail: {
      tags: ['IPFS » Add'],
      summary: 'Add a file to IPFS',
      description:
        'You need to `/ipfs/pin/add` an object to avoid it being garbage collected. This usage\nis being counted in your user account quota.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'ipfs_add',
    },
  })
  .get('/ipfs/gateway/:IPFS_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpfsModel.getIpfsGatewayByIPFS_pathParams,
    response: {
      200: t.Void(),
      400: IpfsModel.getIpfsGatewayByIPFS_pathResponse400,
      403: IpfsModel.getIpfsGatewayByIPFS_pathResponse403,
      404: IpfsModel.getIpfsGatewayByIPFS_pathResponse404,
      418: IpfsModel.getIpfsGatewayByIPFS_pathResponse418,
      429: IpfsModel.getIpfsGatewayByIPFS_pathResponse429,
      500: IpfsModel.getIpfsGatewayByIPFS_pathResponse500,
    },
    detail: {
      tags: ['IPFS » Gateway'],
      summary: 'Relay to an IPFS gateway',
      description:
        'Retrieve an object from the IPFS gateway (useful if you do not want to rely on a public gateway, such as `ipfs.blockfrost.dev`).\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getIpfsGatewayByIPFS_path',
    },
  })
  .post('/ipfs/pin/add/:IPFS_path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IpfsModel.postIpfsPinAddByIPFS_pathParams,
    query: IpfsModel.postIpfsPinAddByIPFS_pathQuery,
    response: {
      200: IpfsModel.postIpfsPinAddByIPFS_pathResponse200,
      400: IpfsModel.postIpfsPinAddByIPFS_pathResponse400,
      403: IpfsModel.postIpfsPinAddByIPFS_pathResponse403,
      404: IpfsModel.postIpfsPinAddByIPFS_pathResponse404,
      418: IpfsModel.postIpfsPinAddByIPFS_pathResponse418,
      425: IpfsModel.postIpfsPinAddByIPFS_pathResponse425,
      429: IpfsModel.postIpfsPinAddByIPFS_pathResponse429,
      500: IpfsModel.postIpfsPinAddByIPFS_pathResponse500,
    },
    detail: {
      tags: ['IPFS » Pins'],
      summary: 'Pin an object',
      description:
        "Pinning is necessary to avoid regular garbage collection (deletion) of IPFS objects. Non-pinned objects are regularly being removed without prior notice. Pinned objects are counted in your user storage quota.\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin's immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n",
      operationId: 'postIpfsPinAddByIPFS_path',
    },
  })
  .get('/ipfs/pin/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpfsModel.getIpfsPinListQuery,
    response: {
      200: IpfsModel.getIpfsPinListResponse200,
      400: IpfsModel.getIpfsPinListResponse400,
      403: IpfsModel.getIpfsPinListResponse403,
      404: IpfsModel.getIpfsPinListResponse404,
      418: IpfsModel.getIpfsPinListResponse418,
      429: IpfsModel.getIpfsPinListResponse429,
      500: IpfsModel.getIpfsPinListResponse500,
    },
    detail: {
      tags: ['IPFS » Pins'],
      summary: 'List pinned objects',
      description:
        'List objects pinned to local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getIpfsPinList',
    },
  })
  .get('/ipfs/pin/list/:IPFS_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpfsModel.getIpfsPinListByIPFS_pathParams,
    response: {
      200: IpfsModel.getIpfsPinListByIPFS_pathResponse200,
      400: IpfsModel.getIpfsPinListByIPFS_pathResponse400,
      403: IpfsModel.getIpfsPinListByIPFS_pathResponse403,
      404: IpfsModel.getIpfsPinListByIPFS_pathResponse404,
      418: IpfsModel.getIpfsPinListByIPFS_pathResponse418,
      429: IpfsModel.getIpfsPinListByIPFS_pathResponse429,
      500: IpfsModel.getIpfsPinListByIPFS_pathResponse500,
    },
    detail: {
      tags: ['IPFS » Pins'],
      summary: 'Get details about pinned object',
      description:
        'Get information about locally pinned IPFS object\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      operationId: 'getIpfsPinListByIPFS_path',
    },
  })
  .post('/ipfs/pin/remove/:IPFS_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpfsModel.postIpfsPinRemoveByIPFS_pathParams,
    response: {
      200: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse200,
      400: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse400,
      403: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse403,
      404: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse404,
      418: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse418,
      429: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse429,
      500: IpfsModel.postIpfsPinRemoveByIPFS_pathResponse500,
    },
    detail: {
      tags: ['IPFS » Pins'],
      summary: 'Remove a IPFS pin',
      description:
        'Remove pinned objects from local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin\'s immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n',
      operationId: 'postIpfsPinRemoveByIPFS_path',
    },
  })
