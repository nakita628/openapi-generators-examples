import { t, type UnwrapSchema } from 'elysia'

export const IpfsModel = {
  ipfs_addBody: t.Form({ file: t.Optional(t.File()) }),
  ipfs_addResponse200: t.Object({
    name: t.String({ example: 'README.md', description: 'Name of the file' }),
    ipfs_hash: t.String({
      example: 'QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr',
      description: 'IPFS hash of the file',
    }),
    size: t.String({ example: '125297', description: 'IPFS node size in Bytes' }),
  }),
  ipfs_addResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  ipfs_addResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  ipfs_addResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  ipfs_addResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  ipfs_addResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  ipfs_addResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getIpfsGatewayByIPFS_pathParams: t.Object({
    IPFS_path: t.String({ description: 'Path to the IPFS object' }),
  }),
  getIpfsGatewayByIPFS_pathResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getIpfsGatewayByIPFS_pathResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getIpfsGatewayByIPFS_pathResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getIpfsGatewayByIPFS_pathResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getIpfsGatewayByIPFS_pathResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getIpfsGatewayByIPFS_pathResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  postIpfsPinAddByIPFS_pathParams: t.Object({
    IPFS_path: t.String({ description: 'Path to the IPFS object' }),
  }),
  postIpfsPinAddByIPFS_pathQuery: t.Object({ filecoin: t.Optional(t.Boolean()) }),
  postIpfsPinAddByIPFS_pathResponse200: t.Object({
    ipfs_hash: t.String({
      example: 'QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8',
      description: 'IPFS hash of the pinned object',
    }),
    state: t.UnionEnum(['queued', 'pinned', 'unpinned', 'failed', 'gc'], {
      example: 'queued',
      description: 'State of the pin action',
      default: undefined,
    }),
    filecoin: t.Boolean({ description: 'Whether filecoin was used to pin the resource.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse425: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 425 }),
    error: t.String({ example: 'Pin Queue Full' }),
    message: t.String({
      example: 'Your pin queue is currently full, please try pinning again later.',
    }),
  }),
  postIpfsPinAddByIPFS_pathResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  postIpfsPinAddByIPFS_pathResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getIpfsPinListQuery: t.Object({
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 21474836, default: 1 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  getIpfsPinListResponse200: t.Array(
    t.Object({
      time_created: t.Integer({
        maximum: 9007199254740991,
        example: 1615551024,
        description: 'Creation time of the IPFS object on our backends',
      }),
      time_pinned: t.Integer({
        maximum: 9007199254740991,
        example: 1615551024,
        description: 'Pin time of the IPFS object on our backends',
      }),
      ipfs_hash: t.String({
        example: 'QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx',
        description: 'IPFS hash of the pinned object',
      }),
      size: t.String({ example: '1615551024', description: 'Size of the object in Bytes' }),
      state: t.UnionEnum(['queued', 'pinned', 'unpinned', 'failed', 'gc'], {
        example: 'pinned',
        description:
          'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
        default: undefined,
      }),
      filecoin: t.Boolean({ description: 'Whether filecoin was used to pin the resource.' }),
    }),
  ),
  getIpfsPinListResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getIpfsPinListResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getIpfsPinListResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getIpfsPinListResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getIpfsPinListResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getIpfsPinListResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getIpfsPinListByIPFS_pathParams: t.Object({
    IPFS_path: t.String({ description: 'The path to the IPFS object' }),
  }),
  getIpfsPinListByIPFS_pathResponse200: t.Object({
    time_created: t.Integer({
      maximum: 9007199254740991,
      example: 1615551024,
      description: 'Time of the creation of the IPFS object on our backends',
    }),
    time_pinned: t.Integer({
      maximum: 9007199254740991,
      example: 1615551024,
      description: 'Time of the pin of the IPFS object on our backends',
    }),
    ipfs_hash: t.String({
      example: 'QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx',
      description: 'IPFS hash of the pinned object',
    }),
    size: t.String({ example: '1615551024', description: 'Size of the object in Bytes' }),
    state: t.UnionEnum(['queued', 'pinned', 'unpinned', 'failed', 'gc'], {
      example: 'pinned',
      description:
        'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
      default: undefined,
    }),
    filecoin: t.Boolean({ description: 'Whether filecoin was used to pin the resource.' }),
  }),
  getIpfsPinListByIPFS_pathResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getIpfsPinListByIPFS_pathResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getIpfsPinListByIPFS_pathResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getIpfsPinListByIPFS_pathResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getIpfsPinListByIPFS_pathResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getIpfsPinListByIPFS_pathResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  postIpfsPinRemoveByIPFS_pathParams: t.Object({
    IPFS_path: t.String({ description: 'The path to the IPFS object' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse200: t.Object({
    ipfs_hash: t.String({
      example: 'QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8',
      description: 'IPFS hash of the pinned object',
    }),
    state: t.UnionEnum(['queued', 'pinned', 'unpinned', 'failed', 'gc'], {
      example: 'unpinned',
      description: 'State of the pin action',
      default: undefined,
    }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  postIpfsPinRemoveByIPFS_pathResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
} as const

export type IpfsModel = { [k in keyof typeof IpfsModel]: UnwrapSchema<(typeof IpfsModel)[k]> }
