import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post('/api/auth', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAuthBody,
    response: {
      201: ApiModel.postApiAuthResponse201,
      202: ApiModel.postApiAuthResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Auth'], summary: 'Dashboard Authentication', operationId: 'postApiAuth' },
  })
  .post('/api/auth/check', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiAuthCheckQuery,
    body: ApiModel.postApiAuthCheckBody,
    response: {
      201: ApiModel.postApiAuthCheckResponse201,
      202: ApiModel.postApiAuthCheckResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Check token Authentication',
      operationId: 'postApiAuthCheck',
    },
  })
  .post('/api/auth/logout', () => { throw new Error('Not implemented') }, {
    response: {
      201: ApiModel.postApiAuthLogoutResponse201,
      202: ApiModel.postApiAuthLogoutResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Auth'], operationId: 'postApiAuthLogout' },
  })
  .get('/api/block/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiBlockImageQuery,
    response: {
      200: ApiModel.getApiBlockImageResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      summary: 'Display Rbd Images',
      operationId: 'getApiBlockImage',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiBlockImageBody,
    response: {
      201: ApiModel.postApiBlockImageResponse201,
      202: ApiModel.postApiBlockImageResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Rbd'], operationId: 'postApiBlockImage', security: [{ jwt: [] }] },
  })
  .get('/api/block/image/clone_format_version', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiBlockImageClone_format_versionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      description: 'Return the RBD clone format version.\n        ',
      operationId: 'getApiBlockImageClone_format_version',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/image/default_features', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiBlockImageDefault_featuresResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      operationId: 'getApiBlockImageDefault_features',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/image/trash', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiBlockImageTrashQuery,
    response: {
      200: ApiModel.getApiBlockImageTrashResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdTrash'],
      summary: 'Get RBD Trash Details by pool name',
      description: 'List all entries from trash.',
      operationId: 'getApiBlockImageTrash',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/trash/purge', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiBlockImageTrashPurgeQuery,
    body: ApiModel.postApiBlockImageTrashPurgeBody,
    response: {
      201: ApiModel.postApiBlockImageTrashPurgeResponse201,
      202: ApiModel.postApiBlockImageTrashPurgeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdTrash'],
      description: 'Remove all expired images from trash.',
      operationId: 'postApiBlockImageTrashPurge',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/image/trash/:image_id_spec', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockImageTrashByImage_id_specParams,
    query: ApiModel.deleteApiBlockImageTrashByImage_id_specQuery,
    response: {
      202: ApiModel.deleteApiBlockImageTrashByImage_id_specResponse202,
      204: ApiModel.deleteApiBlockImageTrashByImage_id_specResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdTrash'],
      description:
        'Delete an image from trash.\n        If image deferment time has not expired you can not removed it unless use force.\n        But an actively in-use by clones or has snapshots can not be removed.\n        ',
      operationId: 'deleteApiBlockImageTrashByImage_id_spec',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/trash/:image_id_spec/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageTrashByImage_id_specRestoreParams,
    body: ApiModel.postApiBlockImageTrashByImage_id_specRestoreBody,
    response: {
      201: ApiModel.postApiBlockImageTrashByImage_id_specRestoreResponse201,
      202: ApiModel.postApiBlockImageTrashByImage_id_specRestoreResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdTrash'],
      description: 'Restore an image from trash.',
      operationId: 'postApiBlockImageTrashByImage_id_specRestore',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/image/:image_spec', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockImageByImage_specParams,
    query: ApiModel.getApiBlockImageByImage_specQuery,
    response: {
      200: ApiModel.getApiBlockImageByImage_specResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      summary: 'Get Rbd Image Info',
      operationId: 'getApiBlockImageByImage_spec',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/image/:image_spec', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBlockImageByImage_specParams,
    body: ApiModel.putApiBlockImageByImage_specBody,
    response: {
      200: ApiModel.putApiBlockImageByImage_specResponse200,
      202: ApiModel.putApiBlockImageByImage_specResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Rbd'], operationId: 'putApiBlockImageByImage_spec', security: [{ jwt: [] }] },
  })
  .delete('/api/block/image/:image_spec', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockImageByImage_specParams,
    response: {
      202: ApiModel.deleteApiBlockImageByImage_specResponse202,
      204: ApiModel.deleteApiBlockImageByImage_specResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      operationId: 'deleteApiBlockImageByImage_spec',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specCopyParams,
    body: ApiModel.postApiBlockImageByImage_specCopyBody,
    response: {
      201: ApiModel.postApiBlockImageByImage_specCopyResponse201,
      202: ApiModel.postApiBlockImageByImage_specCopyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      operationId: 'postApiBlockImageByImage_specCopy',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/flatten', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specFlattenParams,
    response: {
      201: ApiModel.postApiBlockImageByImage_specFlattenResponse201,
      202: ApiModel.postApiBlockImageByImage_specFlattenResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      operationId: 'postApiBlockImageByImage_specFlatten',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/move_trash', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specMove_trashParams,
    body: ApiModel.postApiBlockImageByImage_specMove_trashBody,
    response: {
      201: ApiModel.postApiBlockImageByImage_specMove_trashResponse201,
      202: ApiModel.postApiBlockImageByImage_specMove_trashResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rbd'],
      description:
        'Move an image to the trash.\n        Images, even ones actively in-use by clones,\n        can be moved to the trash and deleted at a later time.\n        ',
      operationId: 'postApiBlockImageByImage_specMove_trash',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/snap', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specSnapParams,
    body: ApiModel.postApiBlockImageByImage_specSnapBody,
    response: {
      201: ApiModel.postApiBlockImageByImage_specSnapResponse201,
      202: ApiModel.postApiBlockImageByImage_specSnapResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdSnapshot'],
      operationId: 'postApiBlockImageByImage_specSnap',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/image/:image_spec/snap/:snapshot_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBlockImageByImage_specSnapBySnapshot_nameParams,
    body: ApiModel.putApiBlockImageByImage_specSnapBySnapshot_nameBody,
    response: {
      200: ApiModel.putApiBlockImageByImage_specSnapBySnapshot_nameResponse200,
      202: ApiModel.putApiBlockImageByImage_specSnapBySnapshot_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdSnapshot'],
      operationId: 'putApiBlockImageByImage_specSnapBySnapshot_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/image/:image_spec/snap/:snapshot_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockImageByImage_specSnapBySnapshot_nameParams,
    response: {
      202: ApiModel.deleteApiBlockImageByImage_specSnapBySnapshot_nameResponse202,
      204: ApiModel.deleteApiBlockImageByImage_specSnapBySnapshot_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdSnapshot'],
      operationId: 'deleteApiBlockImageByImage_specSnapBySnapshot_name',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/snap/:snapshot_name/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameCloneParams,
    body: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameCloneBody,
    response: {
      201: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameCloneResponse201,
      202: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameCloneResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdSnapshot'],
      description: '\n        Clones a snapshot to an image\n        ',
      operationId: 'postApiBlockImageByImage_specSnapBySnapshot_nameClone',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/image/:image_spec/snap/:snapshot_name/rollback', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameRollbackParams,
    response: {
      201: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameRollbackResponse201,
      202: ApiModel.postApiBlockImageByImage_specSnapBySnapshot_nameRollbackResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdSnapshot'],
      operationId: 'postApiBlockImageByImage_specSnapBySnapshot_nameRollback',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/pool/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockMirroringPoolByPool_nameParams,
    response: {
      200: ApiModel.getApiBlockMirroringPoolByPool_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolMode'],
      summary: 'Display Rbd Mirroring Summary',
      operationId: 'getApiBlockMirroringPoolByPool_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/mirroring/pool/:pool_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBlockMirroringPoolByPool_nameParams,
    body: ApiModel.putApiBlockMirroringPoolByPool_nameBody,
    response: {
      200: ApiModel.putApiBlockMirroringPoolByPool_nameResponse200,
      202: ApiModel.putApiBlockMirroringPoolByPool_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolMode'],
      operationId: 'putApiBlockMirroringPoolByPool_name',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/mirroring/pool/:pool_name/bootstrap/peer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapPeerParams,
    body: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapPeerBody,
    response: {
      201: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapPeerResponse201,
      202: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapPeerResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolBootstrap'],
      operationId: 'postApiBlockMirroringPoolByPool_nameBootstrapPeer',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/mirroring/pool/:pool_name/bootstrap/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapTokenParams,
    response: {
      201: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapTokenResponse201,
      202: ApiModel.postApiBlockMirroringPoolByPool_nameBootstrapTokenResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolBootstrap'],
      operationId: 'postApiBlockMirroringPoolByPool_nameBootstrapToken',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/pool/:pool_name/peer', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockMirroringPoolByPool_namePeerParams,
    response: {
      200: ApiModel.getApiBlockMirroringPoolByPool_namePeerResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolPeer'],
      operationId: 'getApiBlockMirroringPoolByPool_namePeer',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/mirroring/pool/:pool_name/peer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockMirroringPoolByPool_namePeerParams,
    body: ApiModel.postApiBlockMirroringPoolByPool_namePeerBody,
    response: {
      201: ApiModel.postApiBlockMirroringPoolByPool_namePeerResponse201,
      202: ApiModel.postApiBlockMirroringPoolByPool_namePeerResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolPeer'],
      operationId: 'postApiBlockMirroringPoolByPool_namePeer',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams,
    response: {
      200: ApiModel.getApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolPeer'],
      operationId: 'getApiBlockMirroringPoolByPool_namePeerByPeer_uuid',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams,
    body: ApiModel.putApiBlockMirroringPoolByPool_namePeerByPeer_uuidBody,
    response: {
      200: ApiModel.putApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse200,
      202: ApiModel.putApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolPeer'],
      operationId: 'putApiBlockMirroringPoolByPool_namePeerByPeer_uuid',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/mirroring/pool/:pool_name/peer/:peer_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidParams,
    response: {
      202: ApiModel.deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse202,
      204: ApiModel.deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuidResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringPoolPeer'],
      operationId: 'deleteApiBlockMirroringPoolByPool_namePeerByPeer_uuid',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/site_name', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiBlockMirroringSite_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroring'],
      summary: 'Display Rbd Mirroring sitename',
      operationId: 'getApiBlockMirroringSite_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/mirroring/site_name', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiBlockMirroringSite_nameBody,
    response: {
      200: ApiModel.putApiBlockMirroringSite_nameResponse200,
      202: ApiModel.putApiBlockMirroringSite_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroring'],
      operationId: 'putApiBlockMirroringSite_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/summary', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiBlockMirroringSummaryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringSummary'],
      summary: 'Display Rbd Mirroring Summary',
      operationId: 'getApiBlockMirroringSummary',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/mirroring/:pool_name/:image_name/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockMirroringByPool_nameByImage_nameSummaryParams,
    response: {
      200: ApiModel.getApiBlockMirroringByPool_nameByImage_nameSummaryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdMirroringSummary'],
      operationId: 'getApiBlockMirroringByPool_nameByImage_nameSummary',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/pool/:pool_name/group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockPoolByPool_nameGroupParams,
    query: ApiModel.getApiBlockPoolByPool_nameGroupQuery,
    response: {
      200: ApiModel.getApiBlockPoolByPool_nameGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'List all RBD groups in a pool',
      operationId: 'getApiBlockPoolByPool_nameGroup',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/pool/:pool_name/group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockPoolByPool_nameGroupParams,
    body: ApiModel.postApiBlockPoolByPool_nameGroupBody,
    response: {
      201: ApiModel.postApiBlockPoolByPool_nameGroupResponse201,
      202: ApiModel.postApiBlockPoolByPool_nameGroupResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Create a new RBD group in the specified pool',
      operationId: 'postApiBlockPoolByPool_nameGroup',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/pool/:pool_name/group/:group_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameParams,
    query: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameQuery,
    response: {
      200: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Get details of a specific RBD group including its member images',
      operationId: 'getApiBlockPoolByPool_nameGroupByGroup_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/block/pool/:pool_name/group/:group_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameParams,
    body: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameBody,
    response: {
      200: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameResponse200,
      202: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Rename an existing RBD group',
      operationId: 'putApiBlockPoolByPool_nameGroupByGroup_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/pool/:pool_name/group/:group_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameParams,
    query: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameQuery,
    response: {
      202: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameResponse202,
      204: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Delete an RBD group. All images must be removed from the group first.',
      operationId: 'deleteApiBlockPoolByPool_nameGroupByGroup_name',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/pool/:pool_name/group/:group_name/image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameImageParams,
    body: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameImageBody,
    response: {
      201: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameImageResponse201,
      202: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameImageResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Add an RBD image to a group. The image must be in the same pool and namespace.',
      operationId: 'postApiBlockPoolByPool_nameGroupByGroup_nameImage',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/pool/:pool_name/group/:group_name/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameImageParams,
    query: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameImageQuery,
    response: {
      202: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameImageResponse202,
      204: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameImageResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroup'],
      summary: 'Remove an RBD image from a group. The image itself is not deleted.',
      operationId: 'deleteApiBlockPoolByPool_nameGroupByGroup_nameImage',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/block/pool/:pool_name/group/:group_name/snap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapParams,
    query: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapQuery,
    response: {
      200: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroupSnapshot'],
      summary: 'List all snapshots of an RBD group',
      operationId: 'getApiBlockPoolByPool_nameGroupByGroup_nameSnap',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/pool/:pool_name/group/:group_name/snap', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapParams,
    body: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapBody,
    response: {
      201: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse201,
      202: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdGroupSnapshot'],
      summary: 'Create a crash-consistent snapshot of all images in the group',
      operationId: 'postApiBlockPoolByPool_nameGroupByGroup_nameSnap',
      security: [{ jwt: [] }],
    },
  })
  .get(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams,
      query: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameQuery,
      response: {
        200: ApiModel.getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RbdGroupSnapshot'],
        summary: 'Get detailed information about a specific group snapshot',
        operationId: 'getApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_name',
        security: [{ jwt: [] }],
      },
    },
  )
  .put(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams,
      body: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameBody,
      response: {
        200: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse200,
        202: ApiModel.putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse202,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RbdGroupSnapshot'],
        summary: 'Rename a group snapshot',
        operationId: 'putApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_name',
        security: [{ jwt: [] }],
      },
    },
  )
  .delete(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameParams,
      query: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameQuery,
      response: {
        202: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse202,
        204: ApiModel.deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RbdGroupSnapshot'],
        summary: 'Delete a group snapshot. This removes the snapshot for all images in the group.',
        operationId: 'deleteApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_name',
        security: [{ jwt: [] }],
      },
    },
  )
  .post(
    '/api/block/pool/:pool_name/group/:group_name/snap/:snapshot_name/rollback',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackParams,
      body: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackBody,
      response: {
        201: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackResponse201,
        202: ApiModel.postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollbackResponse202,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RbdGroupSnapshot'],
        summary: 'Rollback all images in the group to their state at the time of the snapshot',
        operationId: 'postApiBlockPoolByPool_nameGroupByGroup_nameSnapBySnapshot_nameRollback',
        security: [{ jwt: [] }],
      },
    },
  )
  .get('/api/block/pool/:pool_name/namespace', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlockPoolByPool_nameNamespaceParams,
    response: {
      200: ApiModel.getApiBlockPoolByPool_nameNamespaceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdNamespace'],
      operationId: 'getApiBlockPoolByPool_nameNamespace',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/block/pool/:pool_name/namespace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlockPoolByPool_nameNamespaceParams,
    body: ApiModel.postApiBlockPoolByPool_nameNamespaceBody,
    response: {
      201: ApiModel.postApiBlockPoolByPool_nameNamespaceResponse201,
      202: ApiModel.postApiBlockPoolByPool_nameNamespaceResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdNamespace'],
      operationId: 'postApiBlockPoolByPool_nameNamespace',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/block/pool/:pool_name/namespace/:namespace', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBlockPoolByPool_nameNamespaceByNamespaceParams,
    response: {
      202: ApiModel.deleteApiBlockPoolByPool_nameNamespaceByNamespaceResponse202,
      204: ApiModel.deleteApiBlockPoolByPool_nameNamespaceByNamespaceResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RbdNamespace'],
      operationId: 'deleteApiBlockPoolByPool_nameNamespaceByNamespace',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiCephfsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Cephfs'], operationId: 'getApiCephfs', security: [{ jwt: [] }] },
  })
  .post('/api/cephfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsBody,
    response: {
      201: ApiModel.postApiCephfsResponse201,
      202: ApiModel.postApiCephfsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Cephfs'], operationId: 'postApiCephfs', security: [{ jwt: [] }] },
  })
  .put('/api/cephfs/auth', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiCephfsAuthBody,
    response: {
      200: ApiModel.putApiCephfsAuthResponse200,
      202: ApiModel.putApiCephfsAuthResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      summary: 'Set Ceph authentication capabilities for the specified user ID in the given path',
      operationId: 'putApiCephfsAuth',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsMirrorBody,
    response: {
      201: ApiModel.postApiCephfsMirrorResponse201,
      202: ApiModel.postApiCephfsMirrorResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Create bootstrap peer',
      operationId: 'postApiCephfsMirror',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/mirror/daemon/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiCephfsMirrorDaemonStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Get mirror daemon and peers information',
      operationId: 'getApiCephfsMirrorDaemonStatus',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/directory', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsMirrorDirectoryBody,
    response: {
      201: ApiModel.postApiCephfsMirrorDirectoryResponse201,
      202: ApiModel.postApiCephfsMirrorDirectoryResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Add a directory path for snapshot mirroring',
      operationId: 'postApiCephfsMirrorDirectory',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/mirror/directory', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiCephfsMirrorDirectoryQuery,
    response: {
      202: ApiModel.deleteApiCephfsMirrorDirectoryResponse202,
      204: ApiModel.deleteApiCephfsMirrorDirectoryResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Remove a directory path from snapshot mirroring',
      operationId: 'deleteApiCephfsMirrorDirectory',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/mirror/directory/:fs_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsMirrorDirectoryByFs_nameParams,
    response: {
      200: ApiModel.getApiCephfsMirrorDirectoryByFs_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'List snapshot mirrored directories',
      operationId: 'getApiCephfsMirrorDirectoryByFs_name',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsMirrorDisableBody,
    response: {
      201: ApiModel.postApiCephfsMirrorDisableResponse201,
      202: ApiModel.postApiCephfsMirrorDisableResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Disable mirroring for a filesystem',
      operationId: 'postApiCephfsMirrorDisable',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsMirrorEnableBody,
    response: {
      201: ApiModel.postApiCephfsMirrorEnableResponse201,
      202: ApiModel.postApiCephfsMirrorEnableResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Enable mirroring for a filesystem',
      operationId: 'postApiCephfsMirrorEnable',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsMirrorTokenBody,
    response: {
      201: ApiModel.postApiCephfsMirrorTokenResponse201,
      202: ApiModel.postApiCephfsMirrorTokenResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Create bootstrap token',
      operationId: 'postApiCephfsMirrorToken',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/mirror/:fs_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsMirrorByFs_nameParams,
    response: {
      200: ApiModel.getApiCephfsMirrorByFs_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Get peers',
      operationId: 'getApiCephfsMirrorByFs_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/mirror/:fs_name/checkpoint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsMirrorByFs_nameCheckpointParams,
    query: ApiModel.getApiCephfsMirrorByFs_nameCheckpointQuery,
    response: {
      200: ApiModel.getApiCephfsMirrorByFs_nameCheckpointResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'List checkpoints for a mirrored directory',
      operationId: 'getApiCephfsMirrorByFs_nameCheckpoint',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/:fs_name/checkpoint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsMirrorByFs_nameCheckpointParams,
    body: ApiModel.postApiCephfsMirrorByFs_nameCheckpointBody,
    response: {
      201: ApiModel.postApiCephfsMirrorByFs_nameCheckpointResponse201,
      202: ApiModel.postApiCephfsMirrorByFs_nameCheckpointResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Add a checkpoint for a snapshot',
      operationId: 'postApiCephfsMirrorByFs_nameCheckpoint',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/mirror/:fs_name/checkpoint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsMirrorByFs_nameCheckpointParams,
    query: ApiModel.deleteApiCephfsMirrorByFs_nameCheckpointQuery,
    response: {
      202: ApiModel.deleteApiCephfsMirrorByFs_nameCheckpointResponse202,
      204: ApiModel.deleteApiCephfsMirrorByFs_nameCheckpointResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Remove a checkpoint from a snapshot',
      operationId: 'deleteApiCephfsMirrorByFs_nameCheckpoint',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/mirror/:fs_name/checkpoint/now', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsMirrorByFs_nameCheckpointNowParams,
    body: ApiModel.postApiCephfsMirrorByFs_nameCheckpointNowBody,
    response: {
      201: ApiModel.postApiCephfsMirrorByFs_nameCheckpointNowResponse201,
      202: ApiModel.postApiCephfsMirrorByFs_nameCheckpointNowResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Create a checkpoint on the latest snapshot',
      operationId: 'postApiCephfsMirrorByFs_nameCheckpointNow',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/mirror/:fs_name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsMirrorByFs_nameStatusParams,
    query: ApiModel.getApiCephfsMirrorByFs_nameStatusQuery,
    response: {
      200: ApiModel.getApiCephfsMirrorByFs_nameStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Get snapshot mirror sync metrics',
      operationId: 'getApiCephfsMirrorByFs_nameStatus',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/mirror/:fs_name/:peer_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsMirrorByFs_nameByPeer_uuidParams,
    response: {
      202: ApiModel.deleteApiCephfsMirrorByFs_nameByPeer_uuidResponse202,
      204: ApiModel.deleteApiCephfsMirrorByFs_nameByPeer_uuidResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsMirror'],
      summary: 'Delete peer',
      operationId: 'deleteApiCephfsMirrorByFs_nameByPeer_uuid',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/remove/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsRemoveByNameParams,
    response: {
      202: ApiModel.deleteApiCephfsRemoveByNameResponse202,
      204: ApiModel.deleteApiCephfsRemoveByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      summary: 'Remove CephFS Volume',
      operationId: 'deleteApiCephfsRemoveByName',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/rename', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiCephfsRenameBody,
    response: {
      200: ApiModel.putApiCephfsRenameResponse200,
      202: ApiModel.putApiCephfsRenameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      summary: 'Rename CephFS Volume',
      operationId: 'putApiCephfsRename',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/snapshot/schedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsSnapshotScheduleBody,
    response: {
      201: ApiModel.postApiCephfsSnapshotScheduleResponse201,
      202: ApiModel.postApiCephfsSnapshotScheduleResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'postApiCephfsSnapshotSchedule',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/snapshot/schedule/:fs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSnapshotScheduleByFsParams,
    query: ApiModel.getApiCephfsSnapshotScheduleByFsQuery,
    response: {
      200: ApiModel.getApiCephfsSnapshotScheduleByFsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'getApiCephfsSnapshotScheduleByFs',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/snapshot/schedule/:fs/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsSnapshotScheduleByFsByPathParams,
    body: ApiModel.putApiCephfsSnapshotScheduleByFsByPathBody,
    response: {
      200: ApiModel.putApiCephfsSnapshotScheduleByFsByPathResponse200,
      202: ApiModel.putApiCephfsSnapshotScheduleByFsByPathResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'putApiCephfsSnapshotScheduleByFsByPath',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/snapshot/schedule/:fs/:path/activate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsSnapshotScheduleByFsByPathActivateParams,
    body: ApiModel.postApiCephfsSnapshotScheduleByFsByPathActivateBody,
    response: {
      201: ApiModel.postApiCephfsSnapshotScheduleByFsByPathActivateResponse201,
      202: ApiModel.postApiCephfsSnapshotScheduleByFsByPathActivateResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'postApiCephfsSnapshotScheduleByFsByPathActivate',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/snapshot/schedule/:fs/:path/deactivate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsSnapshotScheduleByFsByPathDeactivateParams,
    body: ApiModel.postApiCephfsSnapshotScheduleByFsByPathDeactivateBody,
    response: {
      201: ApiModel.postApiCephfsSnapshotScheduleByFsByPathDeactivateResponse201,
      202: ApiModel.postApiCephfsSnapshotScheduleByFsByPathDeactivateResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'postApiCephfsSnapshotScheduleByFsByPathDeactivate',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/snapshot/schedule/:fs/:path/delete_snapshot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotParams,
    query: ApiModel.deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotQuery,
    response: {
      202: ApiModel.deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotResponse202,
      204: ApiModel.deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshotResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSnapshotSchedule'],
      operationId: 'deleteApiCephfsSnapshotScheduleByFsByPathDelete_snapshot',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/subvolume', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsSubvolumeBody,
    response: {
      201: ApiModel.postApiCephfsSubvolumeResponse201,
      202: ApiModel.postApiCephfsSubvolumeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'postApiCephfsSubvolume',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/subvolume/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsSubvolumeGroupBody,
    response: {
      201: ApiModel.postApiCephfsSubvolumeGroupResponse201,
      202: ApiModel.postApiCephfsSubvolumeGroupResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeGroup'],
      operationId: 'postApiCephfsSubvolumeGroup',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/group/:vol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeGroupByVol_nameParams,
    query: ApiModel.getApiCephfsSubvolumeGroupByVol_nameQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeGroupByVol_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeGroup'],
      operationId: 'getApiCephfsSubvolumeGroupByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/subvolume/group/:vol_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsSubvolumeGroupByVol_nameParams,
    body: ApiModel.putApiCephfsSubvolumeGroupByVol_nameBody,
    response: {
      200: ApiModel.putApiCephfsSubvolumeGroupByVol_nameResponse200,
      202: ApiModel.putApiCephfsSubvolumeGroupByVol_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeGroup'],
      operationId: 'putApiCephfsSubvolumeGroupByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/subvolume/group/:vol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsSubvolumeGroupByVol_nameParams,
    query: ApiModel.deleteApiCephfsSubvolumeGroupByVol_nameQuery,
    response: {
      202: ApiModel.deleteApiCephfsSubvolumeGroupByVol_nameResponse202,
      204: ApiModel.deleteApiCephfsSubvolumeGroupByVol_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeGroup'],
      operationId: 'deleteApiCephfsSubvolumeGroupByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/group/:vol_name/info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeGroupByVol_nameInfoParams,
    query: ApiModel.getApiCephfsSubvolumeGroupByVol_nameInfoQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeGroupByVol_nameInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeGroup'],
      operationId: 'getApiCephfsSubvolumeGroupByVol_nameInfo',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/subvolume/snapshot', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsSubvolumeSnapshotBody,
    response: {
      201: ApiModel.postApiCephfsSubvolumeSnapshotResponse201,
      202: ApiModel.postApiCephfsSubvolumeSnapshotResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeSnapshot'],
      operationId: 'postApiCephfsSubvolumeSnapshot',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/subvolume/snapshot/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCephfsSubvolumeSnapshotCloneBody,
    response: {
      201: ApiModel.postApiCephfsSubvolumeSnapshotCloneResponse201,
      202: ApiModel.postApiCephfsSubvolumeSnapshotCloneResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSnapshotClone'],
      summary: 'Create a clone of a subvolume snapshot',
      operationId: 'postApiCephfsSubvolumeSnapshotClone',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameParams,
    query: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeSnapshot'],
      operationId: 'getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameParams,
    query: ApiModel.deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameQuery,
    response: {
      202: ApiModel.deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse202,
      204: ApiModel.deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeSnapshot'],
      operationId: 'deleteApiCephfsSubvolumeSnapshotByVol_nameBySubvol_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/snapshot/:vol_name/:subvol_name/info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoParams,
    query: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephfsSubvolumeSnapshot'],
      operationId: 'getApiCephfsSubvolumeSnapshotByVol_nameBySubvol_nameInfo',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/:vol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeByVol_nameParams,
    query: ApiModel.getApiCephfsSubvolumeByVol_nameQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeByVol_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'getApiCephfsSubvolumeByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/subvolume/:vol_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsSubvolumeByVol_nameParams,
    body: ApiModel.putApiCephfsSubvolumeByVol_nameBody,
    response: {
      200: ApiModel.putApiCephfsSubvolumeByVol_nameResponse200,
      202: ApiModel.putApiCephfsSubvolumeByVol_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'putApiCephfsSubvolumeByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/subvolume/:vol_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsSubvolumeByVol_nameParams,
    query: ApiModel.deleteApiCephfsSubvolumeByVol_nameQuery,
    response: {
      202: ApiModel.deleteApiCephfsSubvolumeByVol_nameResponse202,
      204: ApiModel.deleteApiCephfsSubvolumeByVol_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'deleteApiCephfsSubvolumeByVol_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/:vol_name/exists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeByVol_nameExistsParams,
    query: ApiModel.getApiCephfsSubvolumeByVol_nameExistsQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeByVol_nameExistsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'getApiCephfsSubvolumeByVol_nameExists',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/:vol_name/info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeByVol_nameInfoParams,
    query: ApiModel.getApiCephfsSubvolumeByVol_nameInfoQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeByVol_nameInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'getApiCephfsSubvolumeByVol_nameInfo',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/subvolume/:vol_name/snapshot-visibility', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsSubvolumeByVol_nameSnapshotVisibilityParams,
    query: ApiModel.getApiCephfsSubvolumeByVol_nameSnapshotVisibilityQuery,
    response: {
      200: ApiModel.getApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'getApiCephfsSubvolumeByVol_nameSnapshotVisibility',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/subvolume/:vol_name/snapshot-visibility', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsSubvolumeByVol_nameSnapshotVisibilityParams,
    body: ApiModel.putApiCephfsSubvolumeByVol_nameSnapshotVisibilityBody,
    response: {
      200: ApiModel.putApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse200,
      202: ApiModel.putApiCephfsSubvolumeByVol_nameSnapshotVisibilityResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CephFSSubvolume'],
      operationId: 'putApiCephfsSubvolumeByVol_nameSnapshotVisibility',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idParams,
    response: {
      200: ApiModel.getApiCephfsByFs_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Cephfs'], operationId: 'getApiCephfsByFs_id', security: [{ jwt: [] }] },
  })
  .delete('/api/cephfs/:fs_id/client/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsByFs_idClientByClient_idParams,
    response: {
      202: ApiModel.deleteApiCephfsByFs_idClientByClient_idResponse202,
      204: ApiModel.deleteApiCephfsByFs_idClientByClient_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      operationId: 'deleteApiCephfsByFs_idClientByClient_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/clients', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idClientsParams,
    response: {
      200: ApiModel.getApiCephfsByFs_idClientsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      operationId: 'getApiCephfsByFs_idClients',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/get_root_directory', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idGet_root_directoryParams,
    response: {
      200: ApiModel.getApiCephfsByFs_idGet_root_directoryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        "\n        The root directory that can't be fetched using ls_dir (api).\n        :param fs_id: The filesystem identifier.\n        :return: The root directory\n        :rtype: dict\n        ",
      operationId: 'getApiCephfsByFs_idGet_root_directory',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/ls_dir', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idLs_dirParams,
    query: ApiModel.getApiCephfsByFs_idLs_dirQuery,
    response: {
      200: ApiModel.getApiCephfsByFs_idLs_dirResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        "\n        List directories of specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path where to start listing the directory content.\n        Defaults to '/' if not set.\n        :type path: str | bytes\n        :param depth: The number of steps to go down the directory tree.\n        :type depth: int | str\n        :return: The names of the directories below the specified path.\n        :rtype: list\n        ",
      operationId: 'getApiCephfsByFs_idLs_dir',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/mds_counters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idMds_countersParams,
    query: ApiModel.getApiCephfsByFs_idMds_countersQuery,
    response: {
      200: ApiModel.getApiCephfsByFs_idMds_countersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      operationId: 'getApiCephfsByFs_idMds_counters',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/quota', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idQuotaParams,
    query: ApiModel.getApiCephfsByFs_idQuotaQuery,
    response: {
      200: ApiModel.getApiCephfsByFs_idQuotaResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      summary: 'Get Cephfs Quotas of the specified path',
      description:
        "\n        Get the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'max_bytes'\n        and 'max_files'.\n        :rtype: dict\n        ",
      operationId: 'getApiCephfsByFs_idQuota',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/:fs_id/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsByFs_idQuotaParams,
    body: ApiModel.putApiCephfsByFs_idQuotaBody,
    response: {
      200: ApiModel.putApiCephfsByFs_idQuotaResponse200,
      202: ApiModel.putApiCephfsByFs_idQuotaResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Set the quotas of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :param max_bytes: The byte limit.\n        :param max_files: The file limit.\n        ',
      operationId: 'putApiCephfsByFs_idQuota',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cephfs/:fs_id/rename-path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiCephfsByFs_idRenamePathParams,
    body: ApiModel.putApiCephfsByFs_idRenamePathBody,
    response: {
      200: ApiModel.putApiCephfsByFs_idRenamePathResponse200,
      202: ApiModel.putApiCephfsByFs_idRenamePathResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Rename a file or directory.\n        :param fs_id: The filesystem identifier.\n        :param src_path: The path to the existing file or directory.\n        :param dst_path: The new name of the file or directory.\n        ',
      operationId: 'putApiCephfsByFs_idRenamePath',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/:fs_id/snapshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsByFs_idSnapshotParams,
    body: ApiModel.postApiCephfsByFs_idSnapshotBody,
    response: {
      201: ApiModel.postApiCephfsByFs_idSnapshotResponse201,
      202: ApiModel.postApiCephfsByFs_idSnapshotResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Create a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot. If not specified, a name using the\n        current time in RFC3339 UTC format will be generated.\n        :return: The name of the snapshot.\n        :rtype: str\n        ',
      operationId: 'postApiCephfsByFs_idSnapshot',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/:fs_id/snapshot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsByFs_idSnapshotParams,
    query: ApiModel.deleteApiCephfsByFs_idSnapshotQuery,
    response: {
      202: ApiModel.deleteApiCephfsByFs_idSnapshotResponse202,
      204: ApiModel.deleteApiCephfsByFs_idSnapshotResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Remove a snapshot.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        :param name: The name of the snapshot.\n        ',
      operationId: 'deleteApiCephfsByFs_idSnapshot',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cephfs/:fs_id/statfs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCephfsByFs_idStatfsParams,
    query: ApiModel.getApiCephfsByFs_idStatfsQuery,
    response: {
      200: ApiModel.getApiCephfsByFs_idStatfsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      summary: 'Get Cephfs statfs of the specified path',
      description:
        "\n        Get the statfs of the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory/file.\n        :return: Returns a dictionary containing 'bytes',\n        'files' and 'subdirs'.\n        :rtype: dict\n        ",
      operationId: 'getApiCephfsByFs_idStatfs',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/:fs_id/tree', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsByFs_idTreeParams,
    body: ApiModel.postApiCephfsByFs_idTreeBody,
    response: {
      201: ApiModel.postApiCephfsByFs_idTreeResponse201,
      202: ApiModel.postApiCephfsByFs_idTreeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Create a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
      operationId: 'postApiCephfsByFs_idTree',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/:fs_id/tree', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsByFs_idTreeParams,
    query: ApiModel.deleteApiCephfsByFs_idTreeQuery,
    response: {
      202: ApiModel.deleteApiCephfsByFs_idTreeResponse202,
      204: ApiModel.deleteApiCephfsByFs_idTreeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Remove a directory.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the directory.\n        ',
      operationId: 'deleteApiCephfsByFs_idTree',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cephfs/:fs_id/unlink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCephfsByFs_idUnlinkParams,
    query: ApiModel.deleteApiCephfsByFs_idUnlinkQuery,
    response: {
      202: ApiModel.deleteApiCephfsByFs_idUnlinkResponse202,
      204: ApiModel.deleteApiCephfsByFs_idUnlinkResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Removes a file, link, or symbolic link.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file or link to unlink.\n        ',
      operationId: 'deleteApiCephfsByFs_idUnlink',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cephfs/:fs_id/write_to_file', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCephfsByFs_idWrite_to_fileParams,
    body: ApiModel.postApiCephfsByFs_idWrite_to_fileBody,
    response: {
      201: ApiModel.postApiCephfsByFs_idWrite_to_fileResponse201,
      202: ApiModel.postApiCephfsByFs_idWrite_to_fileResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cephfs'],
      description:
        '\n        Write some data to the specified path.\n        :param fs_id: The filesystem identifier.\n        :param path: The path of the file to write.\n        :param buf: The str to write to the buf.\n        ',
      operationId: 'postApiCephfsByFs_idWrite_to_file',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiClusterResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Get the cluster status',
      operationId: 'getApiCluster',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiClusterBody,
    response: {
      200: ApiModel.putApiClusterResponse200,
      202: ApiModel.putApiClusterResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Update the cluster status',
      operationId: 'putApiCluster',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster/upgrade', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiClusterUpgradeQuery,
    response: {
      200: ApiModel.getApiClusterUpgradeResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Get the available versions to upgrade',
      operationId: 'getApiClusterUpgrade',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster/upgrade/pause', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.putApiClusterUpgradePauseResponse200,
      202: ApiModel.putApiClusterUpgradePauseResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Pause the cluster upgrade',
      operationId: 'putApiClusterUpgradePause',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster/upgrade/resume', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.putApiClusterUpgradeResumeResponse200,
      202: ApiModel.putApiClusterUpgradeResumeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Resume the cluster upgrade',
      operationId: 'putApiClusterUpgradeResume',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cluster/upgrade/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiClusterUpgradeStartBody,
    response: {
      201: ApiModel.postApiClusterUpgradeStartResponse201,
      202: ApiModel.postApiClusterUpgradeStartResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Start the cluster upgrade',
      operationId: 'postApiClusterUpgradeStart',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster/upgrade/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiClusterUpgradeStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Get the cluster upgrade status',
      operationId: 'getApiClusterUpgradeStatus',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster/upgrade/stop', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.putApiClusterUpgradeStopResponse200,
      202: ApiModel.putApiClusterUpgradeStopResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Upgrade'],
      summary: 'Stop the cluster upgrade',
      operationId: 'putApiClusterUpgradeStop',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster/user', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiClusterUserResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Get list of ceph users',
      description: '\n        Get list of ceph users and its associated data\n        ',
      operationId: 'getApiClusterUser',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiClusterUserBody,
    response: {
      200: ApiModel.putApiClusterUserResponse200,
      202: ApiModel.putApiClusterUserResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Edit Ceph User Capabilities',
      description:
        '\n        Change the ceph user capabilities.\n        Setting new capabilities will overwrite current ones.\n        ',
      operationId: 'putApiClusterUser',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cluster/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiClusterUserBody,
    response: {
      201: ApiModel.postApiClusterUserResponse201,
      202: ApiModel.postApiClusterUserResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Create Ceph User',
      description: '\n        Add a Ceph user, with its defined capabilities.\n        ',
      operationId: 'postApiClusterUser',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cluster/user/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiClusterUserExportBody,
    response: {
      201: ApiModel.postApiClusterUserExportResponse201,
      202: ApiModel.postApiClusterUserExportResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Export Ceph Users',
      operationId: 'postApiClusterUserExport',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cluster/user/:user_entities', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiClusterUserByUser_entitiesParams,
    response: {
      202: ApiModel.deleteApiClusterUserByUser_entitiesResponse202,
      204: ApiModel.deleteApiClusterUserByUser_entitiesResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster'],
      summary: 'Delete one or more Ceph Users',
      description:
        '\n        Delete one or more ceph users and their defined capabilities.\n        user_entities: comma-separated string of users to delete\n        ',
      operationId: 'deleteApiClusterUserByUser_entities',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster_conf', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiCluster_confResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      operationId: 'getApiCluster_conf',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/cluster_conf', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiCluster_confBody,
    response: {
      200: ApiModel.putApiCluster_confResponse200,
      202: ApiModel.putApiCluster_confResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      operationId: 'putApiCluster_conf',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/cluster_conf', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCluster_confBody,
    response: {
      201: ApiModel.postApiCluster_confResponse201,
      202: ApiModel.postApiCluster_confResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      summary: 'Create/Update Cluster Configuration',
      operationId: 'postApiCluster_conf',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster_conf/filter', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCluster_confFilterQuery,
    response: {
      200: ApiModel.getApiCluster_confFilterResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      summary: 'Get Cluster Configuration by name',
      operationId: 'getApiCluster_confFilter',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/cluster_conf/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCluster_confByNameParams,
    response: {
      200: ApiModel.getApiCluster_confByNameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      operationId: 'getApiCluster_confByName',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/cluster_conf/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCluster_confByNameParams,
    query: ApiModel.deleteApiCluster_confByNameQuery,
    response: {
      202: ApiModel.deleteApiCluster_confByNameResponse202,
      204: ApiModel.deleteApiCluster_confByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClusterConfiguration'],
      operationId: 'deleteApiCluster_confByName',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/crush_rule', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiCrush_ruleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CrushRule'],
      summary: 'List Crush Rule Configuration',
      operationId: 'getApiCrush_rule',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/crush_rule', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCrush_ruleBody,
    response: {
      201: ApiModel.postApiCrush_ruleResponse201,
      202: ApiModel.postApiCrush_ruleResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['CrushRule'], operationId: 'postApiCrush_rule', security: [{ jwt: [] }] },
  })
  .get('/api/crush_rule/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCrush_ruleByNameParams,
    response: {
      200: ApiModel.getApiCrush_ruleByNameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['CrushRule'], operationId: 'getApiCrush_ruleByName', security: [{ jwt: [] }] },
  })
  .delete('/api/crush_rule/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCrush_ruleByNameParams,
    response: {
      202: ApiModel.deleteApiCrush_ruleByNameResponse202,
      204: ApiModel.deleteApiCrush_ruleByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CrushRule'],
      operationId: 'deleteApiCrush_ruleByName',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/daemon', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDaemonQuery,
    response: {
      200: ApiModel.getApiDaemonResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Daemon'],
      description:
        'List all daemons in the cluster. Also filter by the daemon types specified\n\n        :param daemon_types: List of daemon types to filter by.\n        :return: Returns list of daemons.\n        :rtype: list\n        ',
      operationId: 'getApiDaemon',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/daemon/:daemon_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiDaemonByDaemon_nameParams,
    body: ApiModel.putApiDaemonByDaemon_nameBody,
    response: {
      200: ApiModel.putApiDaemonByDaemon_nameResponse200,
      202: ApiModel.putApiDaemonByDaemon_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Daemon'], operationId: 'putApiDaemonByDaemon_name', security: [{ jwt: [] }] },
  })
  .get('/api/erasure_code_profile', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiErasure_code_profileResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ErasureCodeProfile'],
      summary: 'List Erasure Code Profile Information',
      operationId: 'getApiErasure_code_profile',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/erasure_code_profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiErasure_code_profileBody,
    response: {
      201: ApiModel.postApiErasure_code_profileResponse201,
      202: ApiModel.postApiErasure_code_profileResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ErasureCodeProfile'],
      operationId: 'postApiErasure_code_profile',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/erasure_code_profile/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiErasure_code_profileByNameParams,
    response: {
      200: ApiModel.getApiErasure_code_profileByNameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ErasureCodeProfile'],
      operationId: 'getApiErasure_code_profileByName',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/erasure_code_profile/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiErasure_code_profileByNameParams,
    response: {
      202: ApiModel.deleteApiErasure_code_profileByNameResponse202,
      204: ApiModel.deleteApiErasure_code_profileByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ErasureCodeProfile'],
      operationId: 'deleteApiErasure_code_profileByName',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/feature_toggles', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiFeature_togglesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['FeatureTogglesEndpoint'],
      summary: 'Get List Of Features',
      operationId: 'getApiFeature_toggles',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/feedback', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiFeedbackResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Report'],
      description: '\n        List all issues details.\n        ',
      operationId: 'getApiFeedback',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiFeedbackBody,
    response: {
      201: ApiModel.postApiFeedbackResponse201,
      202: ApiModel.postApiFeedbackResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Report'],
      description:
        '\n        Create an issue.\n        :param project: The affected ceph component.\n        :param tracker: The tracker type.\n        :param subject: The title of the issue.\n        :param description: The description of the issue.\n        :param api_key: Ceph tracker api key.\n        ',
      operationId: 'postApiFeedback',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/feedback/api_key', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiFeedbackApi_keyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Report'],
      description: '\n        Returns Ceph tracker API key.\n        ',
      operationId: 'getApiFeedbackApi_key',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/feedback/api_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiFeedbackApi_keyBody,
    response: {
      201: ApiModel.postApiFeedbackApi_keyResponse201,
      202: ApiModel.postApiFeedbackApi_keyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Report'],
      description:
        '\n        Sets Ceph tracker API key.\n        :param api_key: The Ceph tracker API key.\n        ',
      operationId: 'postApiFeedbackApi_key',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/feedback/api_key', () => { throw new Error('Not implemented') }, {
    response: {
      202: ApiModel.deleteApiFeedbackApi_keyResponse202,
      204: ApiModel.deleteApiFeedbackApi_keyResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Report'],
      description: '\n        Deletes Ceph tracker API key.\n        ',
      operationId: 'deleteApiFeedbackApi_key',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/grafana/dashboards', () => { throw new Error('Not implemented') }, {
    response: {
      201: ApiModel.postApiGrafanaDashboardsResponse201,
      202: ApiModel.postApiGrafanaDashboardsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Grafana'], operationId: 'postApiGrafanaDashboards', security: [{ jwt: [] }] },
  })
  .get('/api/grafana/url', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiGrafanaUrlResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Grafana'],
      summary: 'List Grafana URL Instance',
      operationId: 'getApiGrafanaUrl',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/grafana/validation/:params', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiGrafanaValidationByParamsParams,
    response: {
      200: ApiModel.getApiGrafanaValidationByParamsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Grafana'],
      operationId: 'getApiGrafanaValidationByParams',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/hardware/compression', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHardwareCompressionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Hardware'],
      summary: 'Retrieve cluster-wide FCM hardware compression statistics',
      operationId: 'getApiHardwareCompression',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/hardware/hosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiHardwareHostsQuery,
    response: {
      200: ApiModel.getApiHardwareHostsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Hardware'],
      summary: 'List the hardware of all hosts with node-proxy data, paginated.',
      operationId: 'getApiHardwareHosts',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/hardware/hosts/:hostname', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHardwareHostsByHostnameParams,
    response: {
      200: ApiModel.getApiHardwareHostsByHostnameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Hardware'],
      summary: 'Get the hardware of a single host, with per-component data for all categories.',
      operationId: 'getApiHardwareHostsByHostname',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/hardware/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiHardwareSummaryQuery,
    response: {
      200: ApiModel.getApiHardwareSummaryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Hardware'],
      summary: 'Retrieve a summary of the hardware health status',
      description:
        '\n        Get the health status of as many hardware categories, or all of them if none is given\n        :param categories: The hardware type, all of them by default\n        :param hostname: The host to retrieve from, all of them by default\n        ',
      operationId: 'getApiHardwareSummary',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/full', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthFullResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      summary: "Get Cluster's detailed health report",
      operationId: 'getApiHealthFull',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/get_cluster_capacity', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthGet_cluster_capacityResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      operationId: 'getApiHealthGet_cluster_capacity',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/get_cluster_fsid', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthGet_cluster_fsidResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      operationId: 'getApiHealthGet_cluster_fsid',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/get_telemetry_status', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthGet_telemetry_statusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      operationId: 'getApiHealthGet_telemetry_status',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/minimal', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthMinimalResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      summary: "Get Cluster's health report with lesser details",
      operationId: 'getApiHealthMinimal',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/health/snapshot', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiHealthSnapshotResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Health'],
      summary:
        'Get a quick overview of cluster health at a moment, analogous to the ceph status command in CLI.',
      operationId: 'getApiHealthSnapshot',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/host', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiHostQuery,
    response: {
      200: ApiModel.getApiHostResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Host'],
      summary: 'List Host Specifications',
      operationId: 'getApiHost',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/host', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiHostBody,
    response: {
      201: ApiModel.postApiHostResponse201,
      202: ApiModel.postApiHostResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Host'], operationId: 'postApiHost', security: [{ jwt: [] }] },
  })
  .get('/api/host/:hostname', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHostByHostnameParams,
    response: {
      200: ApiModel.getApiHostByHostnameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Host'],
      description:
        '\n        Get the specified host.\n        :raises: cherrypy.HTTPError: If host not found.\n        ',
      operationId: 'getApiHostByHostname',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/host/:hostname', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiHostByHostnameParams,
    body: ApiModel.putApiHostByHostnameBody,
    response: {
      200: ApiModel.putApiHostByHostnameResponse200,
      202: ApiModel.putApiHostByHostnameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Host'],
      description:
        '\n        Update the specified host.\n        Note, this is only supported when Ceph Orchestrator is enabled.\n        :param hostname: The name of the host to be processed.\n        :param update_labels: To update the labels.\n        :param labels: List of labels.\n        :param maintenance: Enter/Exit maintenance mode.\n        :param force: Force enter maintenance mode.\n        :param drain: Drain host\n        ',
      operationId: 'putApiHostByHostname',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/host/:hostname', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiHostByHostnameParams,
    response: {
      202: ApiModel.deleteApiHostByHostnameResponse202,
      204: ApiModel.deleteApiHostByHostnameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Host'], operationId: 'deleteApiHostByHostname', security: [{ jwt: [] }] },
  })
  .get('/api/host/:hostname/daemons', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHostByHostnameDaemonsParams,
    response: {
      200: ApiModel.getApiHostByHostnameDaemonsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Host'], operationId: 'getApiHostByHostnameDaemons', security: [{ jwt: [] }] },
  })
  .get('/api/host/:hostname/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHostByHostnameDevicesParams,
    response: {
      200: ApiModel.getApiHostByHostnameDevicesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Host'], operationId: 'getApiHostByHostnameDevices', security: [{ jwt: [] }] },
  })
  .post('/api/host/:hostname/identify_device', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiHostByHostnameIdentify_deviceParams,
    body: ApiModel.postApiHostByHostnameIdentify_deviceBody,
    response: {
      201: ApiModel.postApiHostByHostnameIdentify_deviceResponse201,
      202: ApiModel.postApiHostByHostnameIdentify_deviceResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Host'],
      description:
        '\n        Identify a device by switching on the device light for N seconds.\n        :param hostname: The hostname of the device to process.\n        :param device: The device identifier to process, e.g. ``/dev/dm-0`` or\n        ``ABC1234DEF567-1R1234_ABC8DE0Q``.\n        :param duration: The duration in seconds how long the LED should flash.\n        ',
      operationId: 'postApiHostByHostnameIdentify_device',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/host/:hostname/inventory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHostByHostnameInventoryParams,
    query: ApiModel.getApiHostByHostnameInventoryQuery,
    response: {
      200: ApiModel.getApiHostByHostnameInventoryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Host'],
      summary: 'Get inventory of a host',
      operationId: 'getApiHostByHostnameInventory',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/host/:hostname/smart', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiHostByHostnameSmartParams,
    response: {
      200: ApiModel.getApiHostByHostnameSmartResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Host'], operationId: 'getApiHostByHostnameSmart', security: [{ jwt: [] }] },
  })
  .get('/api/iscsi/discoveryauth', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiIscsiDiscoveryauthResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Iscsi'],
      summary: 'Get Iscsi discoveryauth Details',
      operationId: 'getApiIscsiDiscoveryauth',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/iscsi/discoveryauth', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.putApiIscsiDiscoveryauthQuery,
    body: ApiModel.putApiIscsiDiscoveryauthBody,
    response: {
      200: ApiModel.putApiIscsiDiscoveryauthResponse200,
      202: ApiModel.putApiIscsiDiscoveryauthResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Iscsi'],
      summary: 'Set Iscsi discoveryauth',
      operationId: 'putApiIscsiDiscoveryauth',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/iscsi/target', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiIscsiTargetResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['IscsiTarget'], operationId: 'getApiIscsiTarget', security: [{ jwt: [] }] },
  })
  .post('/api/iscsi/target', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiIscsiTargetBody,
    response: {
      201: ApiModel.postApiIscsiTargetResponse201,
      202: ApiModel.postApiIscsiTargetResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['IscsiTarget'], operationId: 'postApiIscsiTarget', security: [{ jwt: [] }] },
  })
  .get('/api/iscsi/target/:target_iqn', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiIscsiTargetByTarget_iqnParams,
    response: {
      200: ApiModel.getApiIscsiTargetByTarget_iqnResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['IscsiTarget'],
      operationId: 'getApiIscsiTargetByTarget_iqn',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/iscsi/target/:target_iqn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiIscsiTargetByTarget_iqnParams,
    body: ApiModel.putApiIscsiTargetByTarget_iqnBody,
    response: {
      200: ApiModel.putApiIscsiTargetByTarget_iqnResponse200,
      202: ApiModel.putApiIscsiTargetByTarget_iqnResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['IscsiTarget'],
      operationId: 'putApiIscsiTargetByTarget_iqn',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/iscsi/target/:target_iqn', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiIscsiTargetByTarget_iqnParams,
    response: {
      202: ApiModel.deleteApiIscsiTargetByTarget_iqnResponse202,
      204: ApiModel.deleteApiIscsiTargetByTarget_iqnResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['IscsiTarget'],
      operationId: 'deleteApiIscsiTargetByTarget_iqn',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/logs/all', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiLogsAllResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Logs'],
      summary: 'Display Logs Configuration',
      operationId: 'getApiLogsAll',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/loki/label/:name/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLokiLabelByNameValuesParams,
    response: {
      200: ApiModel.getApiLokiLabelByNameValuesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Loki'],
      description:
        '\n        List known values for a label within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
      operationId: 'getApiLokiLabelByNameValues',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/loki/labels', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiLokiLabelsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Loki'],
      description:
        '\n        List known label names within a time span.\n\n        Accepts Loki query params: start, end, since, query.\n        ',
      operationId: 'getApiLokiLabels',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/loki/query', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiLokiQueryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Loki'],
      description:
        '\n        Instant query against Loki.\n\n        Evaluates a LogQL query at a single point in time. Intended for metric\n        queries such as rate() or count_over_time(). Accepts Loki query params:\n        query, limit, time, direction.\n        ',
      operationId: 'getApiLokiQuery',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/loki/query_range', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiLokiQuery_rangeResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Loki'],
      description:
        '\n        Range query against Loki.\n\n        Queries logs or metrics over a time range. Accepts Loki query params:\n        query, limit, start, end, since, step, interval, direction.\n        ',
      operationId: 'getApiLokiQuery_range',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/mgr/module', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMgrModuleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      summary: 'List Mgr modules',
      description:
        "\n        Get the list of managed modules.\n        :return: A list of objects with the fields 'enabled', 'name' and 'options'.\n        :rtype: list\n        ",
      operationId: 'getApiMgrModule',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/mgr/module/:module_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMgrModuleByModule_nameParams,
    response: {
      200: ApiModel.getApiMgrModuleByModule_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      description:
        '\n        Retrieve the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The values of the module options.\n        :rtype: dict\n        ',
      operationId: 'getApiMgrModuleByModule_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/mgr/module/:module_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiMgrModuleByModule_nameParams,
    body: ApiModel.putApiMgrModuleByModule_nameBody,
    response: {
      200: ApiModel.putApiMgrModuleByModule_nameResponse200,
      202: ApiModel.putApiMgrModuleByModule_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      description:
        '\n        Set the values of the persistent configuration settings.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param config: The values of the module options to be stored.\n        :type config: dict\n        ',
      operationId: 'putApiMgrModuleByModule_name',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/mgr/module/:module_name/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiMgrModuleByModule_nameDisableParams,
    response: {
      201: ApiModel.postApiMgrModuleByModule_nameDisableResponse201,
      202: ApiModel.postApiMgrModuleByModule_nameDisableResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      description:
        '\n        Disable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        ',
      operationId: 'postApiMgrModuleByModule_nameDisable',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/mgr/module/:module_name/enable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiMgrModuleByModule_nameEnableParams,
    body: ApiModel.postApiMgrModuleByModule_nameEnableBody,
    response: {
      201: ApiModel.postApiMgrModuleByModule_nameEnableResponse201,
      202: ApiModel.postApiMgrModuleByModule_nameEnableResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      summary: 'Enable Mgr module',
      description:
        '\n        Enable the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :param force: Force enablement when not all mgr daemons support the module.\n        :type force: bool\n        ',
      operationId: 'postApiMgrModuleByModule_nameEnable',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/mgr/module/:module_name/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMgrModuleByModule_nameOptionsParams,
    response: {
      200: ApiModel.getApiMgrModuleByModule_nameOptionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrModule'],
      description:
        '\n        Get the module options of the specified Ceph Mgr module.\n        :param module_name: The name of the Ceph Mgr module.\n        :type module_name: str\n        :return: The module options as list of dicts.\n        :rtype: list\n        ',
      operationId: 'getApiMgrModuleByModule_nameOptions',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/monitor', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMonitorResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Monitor'],
      summary: 'Get Monitor Details',
      operationId: 'getApiMonitor',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/motd', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiMotdBody,
    response: {
      201: ApiModel.postApiMotdResponse201,
      202: ApiModel.postApiMotdResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Motd'], operationId: 'postApiMotd', security: [{ jwt: [] }] },
  })
  .delete('/api/motd/clear', () => { throw new Error('Not implemented') }, {
    response: {
      202: ApiModel.deleteApiMotdClearResponse202,
      204: ApiModel.deleteApiMotdClearResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Motd'], operationId: 'deleteApiMotdClear', security: [{ jwt: [] }] },
  })
  .post('/api/multi-cluster/auth', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiMultiClusterAuthBody,
    response: {
      201: ApiModel.postApiMultiClusterAuthResponse201,
      202: ApiModel.postApiMultiClusterAuthResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      summary: 'Authenticate to a remote cluster',
      operationId: 'postApiMultiClusterAuth',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/multi-cluster/check_token_status', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMultiClusterCheck_token_statusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'getApiMultiClusterCheck_token_status',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/multi-cluster/delete_cluster/:cluster_name/:cluster_user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userParams,
    response: {
      202: ApiModel.deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userResponse202,
      204: ApiModel.deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_userResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'deleteApiMultiClusterDelete_clusterByCluster_nameByCluster_user',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/multi-cluster/edit_cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiMultiClusterEdit_clusterBody,
    response: {
      200: ApiModel.putApiMultiClusterEdit_clusterResponse200,
      202: ApiModel.putApiMultiClusterEdit_clusterResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'putApiMultiClusterEdit_cluster',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/multi-cluster/get_config', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMultiClusterGet_configResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'getApiMultiClusterGet_config',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/multi-cluster/get_prometheus_api_url', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMultiClusterGet_prometheus_api_urlResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'getApiMultiClusterGet_prometheus_api_url',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/multi-cluster/reconnect_cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiMultiClusterReconnect_clusterBody,
    response: {
      200: ApiModel.putApiMultiClusterReconnect_clusterResponse200,
      202: ApiModel.putApiMultiClusterReconnect_clusterResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'putApiMultiClusterReconnect_cluster',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/multi-cluster/security_config', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiMultiClusterSecurity_configResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'getApiMultiClusterSecurity_config',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/multi-cluster/set_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiMultiClusterSet_configBody,
    response: {
      200: ApiModel.putApiMultiClusterSet_configResponse200,
      202: ApiModel.putApiMultiClusterSet_configResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multi-cluster'],
      operationId: 'putApiMultiClusterSet_config',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nfs-ganesha/cluster', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNfsGaneshaClusterQuery,
    response: {
      200: ApiModel.getApiNfsGaneshaClusterResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'List NFS-Ganesha clusters',
      operationId: 'getApiNfsGaneshaCluster',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nfs-ganesha/cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiNfsGaneshaClusterBody,
    response: {
      201: ApiModel.postApiNfsGaneshaClusterResponse201,
      202: ApiModel.postApiNfsGaneshaClusterResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Create an NFS cluster',
      description: 'Create an NFS-Ganesha cluster.',
      operationId: 'postApiNfsGaneshaCluster',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nfs-ganesha/cluster/:cluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNfsGaneshaClusterByCluster_idParams,
    response: {
      200: ApiModel.getApiNfsGaneshaClusterByCluster_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Get a single NFS-Ganesha cluster',
      operationId: 'getApiNfsGaneshaClusterByCluster_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/nfs-ganesha/cluster/:cluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiNfsGaneshaClusterByCluster_idParams,
    response: {
      202: ApiModel.deleteApiNfsGaneshaClusterByCluster_idResponse202,
      204: ApiModel.deleteApiNfsGaneshaClusterByCluster_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Delete an NFS cluster',
      description: 'Delete an NFS-Ganesha cluster.',
      operationId: 'deleteApiNfsGaneshaClusterByCluster_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nfs-ganesha/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNfsGaneshaExportQuery,
    response: {
      200: ApiModel.getApiNfsGaneshaExportResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'List all or cluster specific NFS-Ganesha exports',
      operationId: 'getApiNfsGaneshaExport',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nfs-ganesha/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiNfsGaneshaExportBody,
    response: {
      201: ApiModel.postApiNfsGaneshaExportResponse201,
      202: ApiModel.postApiNfsGaneshaExportResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Creates a new NFS-Ganesha export',
      operationId: 'postApiNfsGaneshaExport',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nfs-ganesha/export/:cluster_id/:export_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNfsGaneshaExportByCluster_idByExport_idParams,
    response: {
      200: ApiModel.getApiNfsGaneshaExportByCluster_idByExport_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Get an NFS-Ganesha export',
      operationId: 'getApiNfsGaneshaExportByCluster_idByExport_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nfs-ganesha/export/:cluster_id/:export_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNfsGaneshaExportByCluster_idByExport_idParams,
    body: ApiModel.putApiNfsGaneshaExportByCluster_idByExport_idBody,
    response: {
      200: ApiModel.putApiNfsGaneshaExportByCluster_idByExport_idResponse200,
      202: ApiModel.putApiNfsGaneshaExportByCluster_idByExport_idResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Updates an NFS-Ganesha export',
      operationId: 'putApiNfsGaneshaExportByCluster_idByExport_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/nfs-ganesha/export/:cluster_id/:export_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiNfsGaneshaExportByCluster_idByExport_idParams,
    response: {
      202: ApiModel.deleteApiNfsGaneshaExportByCluster_idByExport_idResponse202,
      204: ApiModel.deleteApiNfsGaneshaExportByCluster_idByExport_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NFS-Ganesha'],
      summary: 'Deletes an NFS-Ganesha export',
      operationId: 'deleteApiNfsGaneshaExportByCluster_idByExport_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofGatewayQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Get information about the NVMeoF gateway',
      operationId: 'getApiNvmeofGateway',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/group', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiNvmeofGatewayGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      operationId: 'getApiNvmeofGatewayGroup',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/gateway/io_stats', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiNvmeofGatewayIo_statsBody,
    response: {
      200: ApiModel.putApiNvmeofGatewayIo_statsResponse200,
      202: ApiModel.putApiNvmeofGatewayIo_statsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Enable or disable IO statistics collection',
      operationId: 'putApiNvmeofGatewayIo_stats',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/listener_info/:nqn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofGatewayListener_infoByNqnParams,
    query: ApiModel.getApiNvmeofGatewayListener_infoByNqnQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayListener_infoByNqnResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: "Get NVMeoF gateway's listeners info",
      operationId: 'getApiNvmeofGatewayListener_infoByNqn',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/log_level', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofGatewayLog_levelQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayLog_levelResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Get NVMeoF gateway log level information',
      operationId: 'getApiNvmeofGatewayLog_level',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/gateway/log_level', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiNvmeofGatewayLog_levelBody,
    response: {
      200: ApiModel.putApiNvmeofGatewayLog_levelResponse200,
      202: ApiModel.putApiNvmeofGatewayLog_levelResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Set NVMeoF gateway log levels',
      operationId: 'putApiNvmeofGatewayLog_level',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/gateway/refresh_network', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiNvmeofGatewayRefresh_networkBody,
    response: {
      200: ApiModel.putApiNvmeofGatewayRefresh_networkResponse200,
      202: ApiModel.putApiNvmeofGatewayRefresh_networkResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Re-evaluate subsystem network masks and update auto-listeners for this gateway',
      operationId: 'putApiNvmeofGatewayRefresh_network',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofGatewayStatsQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayStatsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Get NVMeoF statistics for the gateway',
      operationId: 'getApiNvmeofGatewayStats',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/thread_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofGatewayThread_statsQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayThread_statsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Get NVMeoF thread statistics for the gateway',
      operationId: 'getApiNvmeofGatewayThread_stats',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/gateway/version', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofGatewayVersionQuery,
    response: {
      200: ApiModel.getApiNvmeofGatewayVersionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Gateway'],
      summary: 'Get the version of the NVMeoF gateway',
      operationId: 'getApiNvmeofGatewayVersion',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/spdk/log_level', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofSpdkLog_levelQuery,
    response: {
      200: ApiModel.getApiNvmeofSpdkLog_levelResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF SPDK'],
      summary: 'Get NVMeoF gateway spdk log levels',
      operationId: 'getApiNvmeofSpdkLog_level',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/spdk/log_level', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiNvmeofSpdkLog_levelBody,
    response: {
      200: ApiModel.putApiNvmeofSpdkLog_levelResponse200,
      202: ApiModel.putApiNvmeofSpdkLog_levelResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF SPDK'],
      summary: 'Set NVMeoF gateway spdk log levels',
      operationId: 'putApiNvmeofSpdkLog_level',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/spdk/log_level/disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiNvmeofSpdkLog_levelDisableBody,
    response: {
      200: ApiModel.putApiNvmeofSpdkLog_levelDisableResponse200,
      202: ApiModel.putApiNvmeofSpdkLog_levelDisableResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF SPDK'],
      summary: 'Disable NVMeoF gateway spdk log',
      operationId: 'putApiNvmeofSpdkLog_levelDisable',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNvmeofSubsystemQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'List all NVMeoF subsystems',
      operationId: 'getApiNvmeofSubsystem',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nvmeof/subsystem', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiNvmeofSubsystemBody,
    response: {
      201: ApiModel.postApiNvmeofSubsystemResponse201,
      202: ApiModel.postApiNvmeofSubsystemResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'Create a new NVMeoF subsystem',
      operationId: 'postApiNvmeofSubsystem',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'Get information from a specific NVMeoF subsystem',
      operationId: 'getApiNvmeofSubsystemByNqn',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/nvmeof/subsystem/:nqn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiNvmeofSubsystemByNqnParams,
    query: ApiModel.deleteApiNvmeofSubsystemByNqnQuery,
    response: {
      202: ApiModel.deleteApiNvmeofSubsystemByNqnResponse202,
      204: ApiModel.deleteApiNvmeofSubsystemByNqnResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'Delete an existing NVMeoF subsystem',
      operationId: 'deleteApiNvmeofSubsystemByNqn',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/change_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnChange_keyParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnChange_keyBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnChange_keyResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnChange_keyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'Change subsystem inband authentication key',
      operationId: 'putApiNvmeofSubsystemByNqnChange_key',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/connection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnConnectionParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnConnectionQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnConnectionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Connection'],
      summary: 'List all NVMeoF Subsystem Connections',
      operationId: 'getApiNvmeofSubsystemByNqnConnection',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/host', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnHostParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnHostQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnHostResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'List all allowed hosts for an NVMeoF subsystem',
      operationId: 'getApiNvmeofSubsystemByNqnHost',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nvmeof/subsystem/:nqn/host', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiNvmeofSubsystemByNqnHostParams,
    body: ApiModel.postApiNvmeofSubsystemByNqnHostBody,
    response: {
      201: ApiModel.postApiNvmeofSubsystemByNqnHostResponse201,
      202: ApiModel.postApiNvmeofSubsystemByNqnHostResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'Allow hosts to access an NVMeoF subsystem',
      operationId: 'postApiNvmeofSubsystemByNqnHost',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/nvmeof/subsystem/:nqn/host/:host_nqn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiNvmeofSubsystemByNqnHostByHost_nqnParams,
    query: ApiModel.deleteApiNvmeofSubsystemByNqnHostByHost_nqnQuery,
    response: {
      202: ApiModel.deleteApiNvmeofSubsystemByNqnHostByHost_nqnResponse202,
      204: ApiModel.deleteApiNvmeofSubsystemByNqnHostByHost_nqnResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'Disallow hosts from accessing an NVMeoF subsystem',
      operationId: 'deleteApiNvmeofSubsystemByNqnHostByHost_nqn',
      security: [{ jwt: [] }],
    },
  })
  .put(
    '/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_controller_key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyParams,
      body: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyBody,
      response: {
        200: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyResponse200,
        202: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_keyResponse202,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['NVMe-oF Subsystem Host Allowlist'],
        summary: 'Change host DH-HMAC-CHAP controller key',
        operationId: 'putApiNvmeofSubsystemByNqnHostByHost_nqnChange_controller_key',
        security: [{ jwt: [] }],
      },
    },
  )
  .put('/api/nvmeof/subsystem/:nqn/host/:host_nqn/change_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnChange_keyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'Change host DH-HMAC-CHAP key',
      operationId: 'putApiNvmeofSubsystemByNqnHostByHost_nqnChange_key',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_controller_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_keyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'Delete host DH-HMAC-CHAP controller key',
      operationId: 'putApiNvmeofSubsystemByNqnHostByHost_nqnDel_controller_key',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/host/:host_nqn/del_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnHostByHost_nqnDel_keyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Host Allowlist'],
      summary: 'Delete host DH-HMAC-CHAP key',
      operationId: 'putApiNvmeofSubsystemByNqnHostByHost_nqnDel_key',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/listener', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnListenerParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnListenerQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnListenerResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Listener'],
      summary: 'List all NVMeoF listeners',
      operationId: 'getApiNvmeofSubsystemByNqnListener',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nvmeof/subsystem/:nqn/listener', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiNvmeofSubsystemByNqnListenerParams,
    body: ApiModel.postApiNvmeofSubsystemByNqnListenerBody,
    response: {
      201: ApiModel.postApiNvmeofSubsystemByNqnListenerResponse201,
      202: ApiModel.postApiNvmeofSubsystemByNqnListenerResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Listener'],
      summary: 'Create a new NVMeoF listener',
      operationId: 'postApiNvmeofSubsystemByNqnListener',
      security: [{ jwt: [] }],
    },
  })
  .delete(
    '/api/nvmeof/subsystem/:nqn/listener/:host_name/:traddr/:trsvcid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidParams,
      query: ApiModel.deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidQuery,
      response: {
        202: ApiModel.deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidResponse202,
        204: ApiModel.deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcidResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['NVMe-oF Subsystem Listener'],
        summary: 'Delete an existing NVMeoF listener',
        operationId: 'deleteApiNvmeofSubsystemByNqnListenerByHost_nameByTraddrByTrsvcid',
        security: [{ jwt: [] }],
      },
    },
  )
  .get('/api/nvmeof/subsystem/:nqn/namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnNamespaceParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnNamespaceQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnNamespaceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'List all NVMeoF namespaces in a subsystem',
      operationId: 'getApiNvmeofSubsystemByNqnNamespace',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/nvmeof/subsystem/:nqn/namespace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiNvmeofSubsystemByNqnNamespaceParams,
    body: ApiModel.postApiNvmeofSubsystemByNqnNamespaceBody,
    response: {
      201: ApiModel.postApiNvmeofSubsystemByNqnNamespaceResponse201,
      202: ApiModel.postApiNvmeofSubsystemByNqnNamespaceResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Create a new NVMeoF namespace.',
      operationId: 'postApiNvmeofSubsystemByNqnNamespace',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/namespace/list_hosts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_hostsParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_hostsQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_hostsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'List all NVMeoF namespaces with their allowed hosts',
      operationId: 'getApiNvmeofSubsystemByNqnNamespaceList_hosts',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/namespace/list_locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_locationsParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_locationsQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnNamespaceList_locationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'List namespace distribution per site locations',
      operationId: 'getApiNvmeofSubsystemByNqnNamespaceList_locations',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/namespace/:nsid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Get info from specified NVMeoF namespace',
      operationId: 'getApiNvmeofSubsystemByNqnNamespaceByNsid',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/nvmeof/subsystem/:nqn/namespace/:nsid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiNvmeofSubsystemByNqnNamespaceByNsidParams,
    query: ApiModel.deleteApiNvmeofSubsystemByNqnNamespaceByNsidQuery,
    response: {
      202: ApiModel.deleteApiNvmeofSubsystemByNqnNamespaceByNsidResponse202,
      204: ApiModel.deleteApiNvmeofSubsystemByNqnNamespaceByNsidResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Delete an existing NVMeoF namespace',
      operationId: 'deleteApiNvmeofSubsystemByNqnNamespaceByNsid',
      security: [{ jwt: [] }],
    },
  })
  .patch('/api/nvmeof/subsystem/:nqn/namespace/:nsid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiNvmeofSubsystemByNqnNamespaceByNsidParams,
    body: ApiModel.patchApiNvmeofSubsystemByNqnNamespaceByNsidBody,
    response: {
      200: ApiModel.patchApiNvmeofSubsystemByNqnNamespaceByNsidResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Update an existing NVMeoF namespace',
      operationId: 'patchApiNvmeofSubsystemByNqnNamespaceByNsid',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/add_host', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_hostResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Adds a host to the specified NVMeoF namespace',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidAdd_host',
      security: [{ jwt: [] }],
    },
  })
  .put(
    '/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_load_balancing_group',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupParams,
      body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupBody,
      response: {
        200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupResponse200,
        202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_groupResponse202,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['NVMe-oF Subsystem Namespace'],
        summary: 'set the load balancing group for specified NVMeoF namespace',
        operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidChange_load_balancing_group',
        security: [{ jwt: [] }],
      },
    },
  )
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_location', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_locationResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Change the location of the specified NVMeoF namespace',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidChange_location',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/change_visibility', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibilityResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'changes the visibility of the specified NVMeoF namespace to all or selected hosts',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidChange_visibility',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/del_host', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidDel_hostResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Removes a host from the specified NVMeoF namespace',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidDel_host',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/nvmeof/subsystem/:nqn/namespace/:nsid/io_stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsParams,
    query: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsQuery,
    response: {
      200: ApiModel.getApiNvmeofSubsystemByNqnNamespaceByNsidIo_statsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Get IO stats from specified NVMeoF namespace',
      operationId: 'getApiNvmeofSubsystemByNqnNamespaceByNsidIo_stats',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/refresh_size', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_sizeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'refresh the specified NVMeoF namespace to current RBD image size',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidRefresh_size',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/resize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidResizeParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidResizeBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidResizeResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidResizeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'resize the specified NVMeoF namespace',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidResize',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_auto_resize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resizeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Enable or disable namespace auto resize when RBD image is resized',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidSet_auto_resize',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_qos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qosResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'set QOS for specified NVMeoF namespace',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidSet_qos',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/set_rbd_trash_image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_imageResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary:
        'changes the trash image on delete of the specified NVMeoF                 namespace to all or selected hosts',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidSet_rbd_trash_image',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/namespace/:nsid/unpin', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnNamespaceByNsidUnpinResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem Namespace'],
      summary: 'Unpin namespace load balancing group',
      operationId: 'putApiNvmeofSubsystemByNqnNamespaceByNsidUnpin',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/nvmeof/subsystem/:nqn/use_group_config_network_masks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiNvmeofSubsystemByNqnUse_group_config_network_masksParams,
    body: ApiModel.putApiNvmeofSubsystemByNqnUse_group_config_network_masksBody,
    response: {
      200: ApiModel.putApiNvmeofSubsystemByNqnUse_group_config_network_masksResponse200,
      202: ApiModel.putApiNvmeofSubsystemByNqnUse_group_config_network_masksResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['NVMe-oF Subsystem'],
      summary: 'Enable or disable the group config network mask for the subsystem',
      operationId: 'putApiNvmeofSubsystemByNqnUse_group_config_network_masks',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOsdQuery,
    response: {
      200: ApiModel.getApiOsdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'getApiOsd', security: [{ jwt: [] }] },
  })
  .post('/api/osd', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiOsdBody,
    response: {
      201: ApiModel.postApiOsdResponse201,
      202: ApiModel.postApiOsdResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'postApiOsd', security: [{ jwt: [] }] },
  })
  .get('/api/osd/flags', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiOsdFlagsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Display OSD Flags',
      operationId: 'getApiOsdFlags',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/osd/flags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiOsdFlagsBody,
    response: {
      200: ApiModel.putApiOsdFlagsResponse200,
      202: ApiModel.putApiOsdFlagsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Sets OSD flags for the entire cluster.',
      description:
        '\n        The `recovery_deletes`, `sortbitwise` and `pglog_hardlimit` flags cannot be unset.\n        `purged_snapshots` cannot even be set. It is therefore required to at\n        least include those four flags for a successful operation.\n        ',
      operationId: 'putApiOsdFlags',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd/flags/individual', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiOsdFlagsIndividualResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Displays individual OSD flags',
      operationId: 'getApiOsdFlagsIndividual',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/osd/flags/individual', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiOsdFlagsIndividualBody,
    response: {
      200: ApiModel.putApiOsdFlagsIndividualResponse200,
      202: ApiModel.putApiOsdFlagsIndividualResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Sets OSD flags for a subset of individual OSDs.',
      description:
        '\n        Updates flags (`noout`, `noin`, `nodown`, `noup`) for an individual\n        subset of OSDs.\n        ',
      operationId: 'putApiOsdFlagsIndividual',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd/safe_to_delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOsdSafe_to_deleteQuery,
    response: {
      200: ApiModel.getApiOsdSafe_to_deleteResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description: '\n        :type ids: int|[int]\n        ',
      operationId: 'getApiOsdSafe_to_delete',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd/safe_to_destroy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiOsdSafe_to_destroyQuery,
    response: {
      200: ApiModel.getApiOsdSafe_to_destroyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Check If OSD is Safe to Destroy',
      description: '\n        :type ids: int|[int]\n        ',
      operationId: 'getApiOsdSafe_to_destroy',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd/settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiOsdSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'getApiOsdSettings', security: [{ jwt: [] }] },
  })
  .get('/api/osd/:svc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOsdBySvc_idParams,
    response: {
      200: ApiModel.getApiOsdBySvc_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description:
        '\n        Returns collected data about an OSD.\n\n        :return: Returns the requested data.\n        ',
      operationId: 'getApiOsdBySvc_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/osd/:svc_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOsdBySvc_idParams,
    body: ApiModel.putApiOsdBySvc_idBody,
    response: {
      200: ApiModel.putApiOsdBySvc_idResponse200,
      202: ApiModel.putApiOsdBySvc_idResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'putApiOsdBySvc_id', security: [{ jwt: [] }] },
  })
  .delete('/api/osd/:svc_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOsdBySvc_idParams,
    query: ApiModel.deleteApiOsdBySvc_idQuery,
    response: {
      202: ApiModel.deleteApiOsdBySvc_idResponse202,
      204: ApiModel.deleteApiOsdBySvc_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'deleteApiOsdBySvc_id', security: [{ jwt: [] }] },
  })
  .post('/api/osd/:svc_id/destroy', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOsdBySvc_idDestroyParams,
    response: {
      201: ApiModel.postApiOsdBySvc_idDestroyResponse201,
      202: ApiModel.postApiOsdBySvc_idDestroyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description:
        '\n        Mark osd as being destroyed. Keeps the ID intact (allowing reuse), but\n        removes cephx keys, config-key data and lockbox keys, rendering data\n        permanently unreadable.\n\n        The osd must be marked down before being destroyed.\n        ',
      operationId: 'postApiOsdBySvc_idDestroy',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/osd/:svc_id/devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOsdBySvc_idDevicesParams,
    response: {
      200: ApiModel.getApiOsdBySvc_idDevicesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'getApiOsdBySvc_idDevices', security: [{ jwt: [] }] },
  })
  .get('/api/osd/:svc_id/histogram', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOsdBySvc_idHistogramParams,
    response: {
      200: ApiModel.getApiOsdBySvc_idHistogramResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description: '\n        :return: Returns the histogram data.\n        ',
      operationId: 'getApiOsdBySvc_idHistogram',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/osd/:svc_id/mark', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOsdBySvc_idMarkParams,
    body: ApiModel.putApiOsdBySvc_idMarkBody,
    response: {
      200: ApiModel.putApiOsdBySvc_idMarkResponse200,
      202: ApiModel.putApiOsdBySvc_idMarkResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      summary: 'Mark OSD flags (out, in, down, lost, ...)',
      description: '\n        Note: osd must be marked `down` before marking lost.\n        ',
      operationId: 'putApiOsdBySvc_idMark',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/osd/:svc_id/purge', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOsdBySvc_idPurgeParams,
    response: {
      201: ApiModel.postApiOsdBySvc_idPurgeResponse201,
      202: ApiModel.postApiOsdBySvc_idPurgeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description: '\n        Note: osd must be marked `down` before removal.\n        ',
      operationId: 'postApiOsdBySvc_idPurge',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/osd/:svc_id/reweight', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOsdBySvc_idReweightParams,
    body: ApiModel.postApiOsdBySvc_idReweightBody,
    response: {
      201: ApiModel.postApiOsdBySvc_idReweightResponse201,
      202: ApiModel.postApiOsdBySvc_idReweightResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OSD'],
      description:
        '\n        Reweights the OSD temporarily.\n\n        Note that ‘ceph osd reweight’ is not a persistent setting. When an OSD\n        gets marked out, the osd weight will be set to 0. When it gets marked\n        in again, the weight will be changed to 1.\n\n        Because of this ‘ceph osd reweight’ is a temporary solution. You should\n        only use it to keep your cluster running while you’re ordering more\n        hardware.\n\n        - Craig Lewis (https://www.mail-archive.com/ceph-users@lists.ceph.com/msg10964.html)\n        ',
      operationId: 'postApiOsdBySvc_idReweight',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/osd/:svc_id/scrub', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOsdBySvc_idScrubParams,
    query: ApiModel.postApiOsdBySvc_idScrubQuery,
    body: ApiModel.postApiOsdBySvc_idScrubBody,
    response: {
      201: ApiModel.postApiOsdBySvc_idScrubResponse201,
      202: ApiModel.postApiOsdBySvc_idScrubResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'postApiOsdBySvc_idScrub', security: [{ jwt: [] }] },
  })
  .get('/api/osd/:svc_id/smart', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOsdBySvc_idSmartParams,
    response: {
      200: ApiModel.getApiOsdBySvc_idSmartResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['OSD'], operationId: 'getApiOsdBySvc_idSmart', security: [{ jwt: [] }] },
  })
  .get('/api/perf_counters', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPerf_countersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PerfCounters'],
      summary: 'Display Perf Counters',
      operationId: 'getApiPerf_counters',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/mds/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersMdsByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersMdsByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MdsPerfCounter'],
      operationId: 'getApiPerf_countersMdsByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/mgr/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersMgrByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersMgrByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MgrPerfCounter'],
      operationId: 'getApiPerf_countersMgrByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/mon/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersMonByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersMonByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['MonPerfCounter'],
      operationId: 'getApiPerf_countersMonByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/osd/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersOsdByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersOsdByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OsdPerfCounter'],
      operationId: 'getApiPerf_countersOsdByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/rbd-mirror/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersRbdMirrorByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersRbdMirrorByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMirrorPerfCounter'],
      operationId: 'getApiPerf_countersRbdMirrorByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/rgw/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersRgwByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersRgwByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwPerfCounter'],
      operationId: 'getApiPerf_countersRgwByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/perf_counters/tcmu-runner/:service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPerf_countersTcmuRunnerByService_idParams,
    response: {
      200: ApiModel.getApiPerf_countersTcmuRunnerByService_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['TcmuRunnerPerfCounter'],
      operationId: 'getApiPerf_countersTcmuRunnerByService_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/pool', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPoolQuery,
    response: {
      200: ApiModel.getApiPoolResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Pool'],
      summary: 'Display Pool List',
      operationId: 'getApiPool',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiPoolBody,
    response: {
      201: ApiModel.postApiPoolResponse201,
      202: ApiModel.postApiPoolResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'postApiPool', security: [{ jwt: [] }] },
  })
  .get('/api/pool/:pool_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPoolByPool_nameParams,
    query: ApiModel.getApiPoolByPool_nameQuery,
    response: {
      200: ApiModel.getApiPoolByPool_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'getApiPoolByPool_name', security: [{ jwt: [] }] },
  })
  .put('/api/pool/:pool_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiPoolByPool_nameParams,
    body: ApiModel.putApiPoolByPool_nameBody,
    response: {
      200: ApiModel.putApiPoolByPool_nameResponse200,
      202: ApiModel.putApiPoolByPool_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'putApiPoolByPool_name', security: [{ jwt: [] }] },
  })
  .delete('/api/pool/:pool_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiPoolByPool_nameParams,
    response: {
      202: ApiModel.deleteApiPoolByPool_nameResponse202,
      204: ApiModel.deleteApiPoolByPool_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Pool'], operationId: 'deleteApiPoolByPool_name', security: [{ jwt: [] }] },
  })
  .get('/api/pool/:pool_name/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPoolByPool_nameConfigurationParams,
    response: {
      200: ApiModel.getApiPoolByPool_nameConfigurationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Pool'],
      operationId: 'getApiPoolByPool_nameConfiguration',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/pool/:pool_name/migrate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPoolByPool_nameMigrateParams,
    body: ApiModel.postApiPoolByPool_nameMigrateBody,
    response: {
      201: ApiModel.postApiPoolByPool_nameMigrateResponse201,
      202: ApiModel.postApiPoolByPool_nameMigrateResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Pool'],
      description:
        "\n        Migrate a pool to a new pool with the given parameters while keeping the\n        same name. Accepts the same parameters as pool creation; any parameter\n        left unset keeps its default. See the 'osd pool migrate' mon command.\n        ",
      operationId: 'postApiPoolByPool_nameMigrate',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/prometheus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPrometheusQuery,
    response: {
      200: ApiModel.getApiPrometheusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Prometheus'], operationId: 'getApiPrometheus', security: [{ jwt: [] }] },
  })
  .get('/api/prometheus/alertgroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPrometheusAlertgroupQuery,
    response: {
      200: ApiModel.getApiPrometheusAlertgroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'getApiPrometheusAlertgroup',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/prometheus/data', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPrometheusDataResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Prometheus'], operationId: 'getApiPrometheusData', security: [{ jwt: [] }] },
  })
  .get('/api/prometheus/notifications', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPrometheusNotificationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['PrometheusNotifications'],
      operationId: 'getApiPrometheusNotifications',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/prometheus/prometheus_query_data', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPrometheusPrometheus_query_dataResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'getApiPrometheusPrometheus_query_data',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/prometheus/remove_remote_write', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiPrometheusRemove_remote_writeBody,
    response: {
      200: ApiModel.putApiPrometheusRemove_remote_writeResponse200,
      202: ApiModel.putApiPrometheusRemove_remote_writeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'putApiPrometheusRemove_remote_write',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/prometheus/rules', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPrometheusRulesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Prometheus'], operationId: 'getApiPrometheusRules', security: [{ jwt: [] }] },
  })
  .put('/api/prometheus/set_remote_write', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiPrometheusSet_remote_writeBody,
    response: {
      200: ApiModel.putApiPrometheusSet_remote_writeResponse200,
      202: ApiModel.putApiPrometheusSet_remote_writeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'putApiPrometheusSet_remote_write',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/prometheus/silence', () => { throw new Error('Not implemented') }, {
    response: {
      201: ApiModel.postApiPrometheusSilenceResponse201,
      202: ApiModel.postApiPrometheusSilenceResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'postApiPrometheusSilence',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/prometheus/silence/:s_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiPrometheusSilenceByS_idParams,
    response: {
      202: ApiModel.deleteApiPrometheusSilenceByS_idResponse202,
      204: ApiModel.deleteApiPrometheusSilenceByS_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'deleteApiPrometheusSilenceByS_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/prometheus/silences', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiPrometheusSilencesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Prometheus'],
      operationId: 'getApiPrometheusSilences',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwAccountsQuery,
    response: {
      200: ApiModel.getApiRgwAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      description:
        "\n        List all account ids or all detailed account info based on the 'detailed' query parameter.\n\n        - If detailed=True, returns detailed account info.\n        - If detailed=False, returns only account ids.\n        ",
      operationId: 'getApiRgwAccounts',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwAccountsBody,
    response: {
      201: ApiModel.postApiRgwAccountsResponse201,
      202: ApiModel.postApiRgwAccountsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Update RGW account info',
      description:
        '\n        Create an account\n\n        :param account_name: Account name\n        :return: Returns account resource.\n        :rtype: Dict[str, Any]\n        ',
      operationId: 'postApiRgwAccounts',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/exists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwAccountsExistsQuery,
    response: {
      200: ApiModel.getApiRgwAccountsExistsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Check if account name exists',
      description:
        '\n        Check if an account with the given name exists\n        Returns True if account exists, False otherwise\n        ',
      operationId: 'getApiRgwAccountsExists',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/:account_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwAccountsByAccount_idParams,
    query: ApiModel.getApiRgwAccountsByAccount_idQuery,
    response: {
      200: ApiModel.getApiRgwAccountsByAccount_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Get RGW Account by id',
      description: '\n        Get an account by account id\n        ',
      operationId: 'getApiRgwAccountsByAccount_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwAccountsByAccount_idParams,
    body: ApiModel.putApiRgwAccountsByAccount_idBody,
    response: {
      200: ApiModel.putApiRgwAccountsByAccount_idResponse200,
      202: ApiModel.putApiRgwAccountsByAccount_idResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Update RGW account info',
      description:
        '\n        Modifies an account\n\n        :param account_id: Account identifier\n        :return: Returns modified account resource.\n        :rtype: Dict[str, Any]\n        ',
      operationId: 'putApiRgwAccountsByAccount_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/accounts/:account_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwAccountsByAccount_idParams,
    query: ApiModel.deleteApiRgwAccountsByAccount_idQuery,
    response: {
      202: ApiModel.deleteApiRgwAccountsByAccount_idResponse202,
      204: ApiModel.deleteApiRgwAccountsByAccount_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Delete RGW Account',
      description:
        '\n        Removes an account\n\n        :param account_id: account identifier\n        :return: None.\n        ',
      operationId: 'deleteApiRgwAccountsByAccount_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/accounts/:account_id/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwAccountsByAccount_idQuotaParams,
    body: ApiModel.putApiRgwAccountsByAccount_idQuotaBody,
    response: {
      200: ApiModel.putApiRgwAccountsByAccount_idQuotaResponse200,
      202: ApiModel.putApiRgwAccountsByAccount_idQuotaResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Set RGW Account/Bucket quota',
      description:
        "\n        Modifies quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
      operationId: 'putApiRgwAccountsByAccount_idQuota',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/accounts/:account_id/quota/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwAccountsByAccount_idQuotaStatusParams,
    body: ApiModel.putApiRgwAccountsByAccount_idQuotaStatusBody,
    response: {
      200: ApiModel.putApiRgwAccountsByAccount_idQuotaStatusResponse200,
      202: ApiModel.putApiRgwAccountsByAccount_idQuotaStatusResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUserAccounts'],
      summary: 'Enable/Disable RGW Account/Bucket quota',
      description:
        "\n        Enable/Disable quota\n\n        :param account_id: Account identifier\n        :param quota_type: 'account' or 'bucket'\n        :param quota_status: 'enable' or 'disable'\n        :return: Returns modified quota.\n        :rtype: Dict[str, Any]\n        ",
      operationId: 'putApiRgwAccountsByAccount_idQuotaStatus',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/:account_id/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwAccountsByAccount_idRolesParams,
    response: {
      200: ApiModel.getApiRgwAccountsByAccount_idRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW'],
      summary: 'List RGW roles',
      operationId: 'getApiRgwAccountsByAccount_idRoles',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/accounts/:account_id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwAccountsByAccount_idRolesParams,
    body: ApiModel.putApiRgwAccountsByAccount_idRolesBody,
    response: {
      200: ApiModel.putApiRgwAccountsByAccount_idRolesResponse200,
      202: ApiModel.putApiRgwAccountsByAccount_idRolesResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW'],
      summary: 'Edit RGW role',
      operationId: 'putApiRgwAccountsByAccount_idRoles',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/accounts/:account_id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRgwAccountsByAccount_idRolesParams,
    body: ApiModel.postApiRgwAccountsByAccount_idRolesBody,
    response: {
      201: ApiModel.postApiRgwAccountsByAccount_idRolesResponse201,
      202: ApiModel.postApiRgwAccountsByAccount_idRolesResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW'],
      summary: 'Create RGW role',
      operationId: 'postApiRgwAccountsByAccount_idRoles',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/:account_id/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_nameParams,
    response: {
      200: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW'],
      summary: 'Get RGW role',
      operationId: 'getApiRgwAccountsByAccount_idRolesByRole_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/accounts/:account_id/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_nameParams,
    response: {
      202: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_nameResponse202,
      204: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW'],
      summary: 'Delete RGW role',
      operationId: 'deleteApiRgwAccountsByAccount_idRolesByRole_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/:account_id/roles/:role_name/policy', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_namePolicyParams,
    response: {
      200: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRolePolicy'],
      summary: 'List RGW role policies',
      description:
        '\n        List all permission policy names attached to the specified role.\n        ',
      operationId: 'getApiRgwAccountsByAccount_idRolesByRole_namePolicy',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/accounts/:account_id/roles/:role_name/policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRgwAccountsByAccount_idRolesByRole_namePolicyParams,
    body: ApiModel.postApiRgwAccountsByAccount_idRolesByRole_namePolicyBody,
    response: {
      201: ApiModel.postApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse201,
      202: ApiModel.postApiRgwAccountsByAccount_idRolesByRole_namePolicyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRolePolicy'],
      summary: 'Attach RGW role policy',
      description: '\n        Attach a permission policy document to the specified role.\n        ',
      operationId: 'postApiRgwAccountsByAccount_idRolesByRole_namePolicy',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameParams,
    response: {
      200: ApiModel.getApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRolePolicy'],
      summary: 'Get RGW role policy document',
      description: '\n        Get policy document for the specified role policy.\n        ',
      operationId: 'getApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_name',
      security: [{ jwt: [] }],
    },
  })
  .delete(
    '/api/rgw/accounts/:account_id/roles/:role_name/policy/:policy_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameParams,
      response: {
        202: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse202,
        204: ApiModel.deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_nameResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RgwRolePolicy'],
        summary: 'Delete RGW role policy',
        description:
          '\n        Delete/Detach a permission policy from the specified role.\n        ',
        operationId: 'deleteApiRgwAccountsByAccount_idRolesByRole_namePolicyByPolicy_name',
        security: [{ jwt: [] }],
      },
    },
  )
  .get('/api/rgw/bucket', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketQuery,
    response: {
      200: ApiModel.getApiRgwBucketResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwBucket'], operationId: 'getApiRgwBucket', security: [{ jwt: [] }] },
  })
  .post('/api/rgw/bucket', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwBucketBody,
    response: {
      201: ApiModel.postApiRgwBucketResponse201,
      202: ApiModel.postApiRgwBucketResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwBucket'], operationId: 'postApiRgwBucket', security: [{ jwt: [] }] },
  })
  .delete('/api/rgw/bucket/deleteEncryption', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiRgwBucketDeleteEncryptionQuery,
    response: {
      202: ApiModel.deleteApiRgwBucketDeleteEncryptionResponse202,
      204: ApiModel.deleteApiRgwBucketDeleteEncryptionResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'deleteApiRgwBucketDeleteEncryption',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/getEncryption', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketGetEncryptionQuery,
    response: {
      200: ApiModel.getApiRgwBucketGetEncryptionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'getApiRgwBucketGetEncryption',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/getEncryptionConfig', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketGetEncryptionConfigQuery,
    response: {
      200: ApiModel.getApiRgwBucketGetEncryptionConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'getApiRgwBucketGetEncryptionConfig',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/lifecycle', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketLifecycleQuery,
    response: {
      200: ApiModel.getApiRgwBucketLifecycleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'getApiRgwBucketLifecycle',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/bucket/lifecycle', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwBucketLifecycleBody,
    response: {
      200: ApiModel.putApiRgwBucketLifecycleResponse200,
      202: ApiModel.putApiRgwBucketLifecycleResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'putApiRgwBucketLifecycle',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/notification', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketNotificationQuery,
    response: {
      200: ApiModel.getApiRgwBucketNotificationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Get the bucket notification',
      operationId: 'getApiRgwBucketNotification',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/bucket/notification', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwBucketNotificationBody,
    response: {
      200: ApiModel.putApiRgwBucketNotificationResponse200,
      202: ApiModel.putApiRgwBucketNotificationResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Create or update the bucket notification',
      operationId: 'putApiRgwBucketNotification',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/bucket/notification', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiRgwBucketNotificationQuery,
    response: {
      202: ApiModel.deleteApiRgwBucketNotificationResponse202,
      204: ApiModel.deleteApiRgwBucketNotificationResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Delete the bucket notification',
      operationId: 'deleteApiRgwBucketNotification',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/ratelimit', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwBucketRatelimitQuery,
    response: {
      200: ApiModel.getApiRgwBucketRatelimitResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Get the bucket global rate limit',
      operationId: 'getApiRgwBucketRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/bucket/setEncryptionConfig', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwBucketSetEncryptionConfigBody,
    response: {
      200: ApiModel.putApiRgwBucketSetEncryptionConfigResponse200,
      202: ApiModel.putApiRgwBucketSetEncryptionConfigResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'putApiRgwBucketSetEncryptionConfig',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/:bucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwBucketByBucketParams,
    query: ApiModel.getApiRgwBucketByBucketQuery,
    response: {
      200: ApiModel.getApiRgwBucketByBucketResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'getApiRgwBucketByBucket',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/bucket/:bucket', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwBucketByBucketParams,
    body: ApiModel.putApiRgwBucketByBucketBody,
    response: {
      200: ApiModel.putApiRgwBucketByBucketResponse200,
      202: ApiModel.putApiRgwBucketByBucketResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'putApiRgwBucketByBucket',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/bucket/:bucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwBucketByBucketParams,
    query: ApiModel.deleteApiRgwBucketByBucketQuery,
    response: {
      202: ApiModel.deleteApiRgwBucketByBucketResponse202,
      204: ApiModel.deleteApiRgwBucketByBucketResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      operationId: 'deleteApiRgwBucketByBucket',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/bucket/:bucket/ratelimit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwBucketByBucketRatelimitParams,
    query: ApiModel.getApiRgwBucketByBucketRatelimitQuery,
    response: {
      200: ApiModel.getApiRgwBucketByBucketRatelimitResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Get the bucket rate limit',
      operationId: 'getApiRgwBucketByBucketRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/bucket/:bucket/ratelimit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwBucketByBucketRatelimitParams,
    body: ApiModel.putApiRgwBucketByBucketRatelimitBody,
    response: {
      200: ApiModel.putApiRgwBucketByBucketRatelimitResponse200,
      202: ApiModel.putApiRgwBucketByBucketRatelimitResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwBucket'],
      summary: 'Update the bucket rate limit',
      operationId: 'putApiRgwBucketByBucketRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/daemon', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwDaemonResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwDaemon'],
      summary: 'Display RGW Daemons',
      operationId: 'getApiRgwDaemon',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/daemon/set_multisite_config', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwDaemonSet_multisite_configBody,
    response: {
      200: ApiModel.putApiRgwDaemonSet_multisite_configResponse200,
      202: ApiModel.putApiRgwDaemonSet_multisite_configResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwDaemon'],
      operationId: 'putApiRgwDaemonSet_multisite_config',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/daemon/:svc_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwDaemonBySvc_idParams,
    response: {
      200: ApiModel.getApiRgwDaemonBySvc_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwDaemon'],
      operationId: 'getApiRgwDaemonBySvc_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/multisite/sync-flow', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwMultisiteSyncFlowBody,
    response: {
      200: ApiModel.putApiRgwMultisiteSyncFlowResponse200,
      202: ApiModel.putApiRgwMultisiteSyncFlowResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Create or update the sync flow',
      operationId: 'putApiRgwMultisiteSyncFlow',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/multisite/sync-flow/:flow_id/:flow_type/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idParams,
    query: ApiModel.deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idQuery,
    response: {
      202: ApiModel.deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idResponse202,
      204: ApiModel.deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Remove the sync flow',
      operationId: 'deleteApiRgwMultisiteSyncFlowByFlow_idByFlow_typeByGroup_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/multisite/sync-pipe', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwMultisiteSyncPipeBody,
    response: {
      200: ApiModel.putApiRgwMultisiteSyncPipeResponse200,
      202: ApiModel.putApiRgwMultisiteSyncPipeResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Create or update the sync pipe',
      operationId: 'putApiRgwMultisiteSyncPipe',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/multisite/sync-pipe/:group_id/:pipe_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idParams,
    query: ApiModel.deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idQuery,
    response: {
      202: ApiModel.deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idResponse202,
      204: ApiModel.deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Remove the sync pipe',
      operationId: 'deleteApiRgwMultisiteSyncPipeByGroup_idByPipe_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/multisite/sync-policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwMultisiteSyncPolicyQuery,
    response: {
      200: ApiModel.getApiRgwMultisiteSyncPolicyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Get the sync policy',
      operationId: 'getApiRgwMultisiteSyncPolicy',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/multisite/sync-policy-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwMultisiteSyncPolicyGroupBody,
    response: {
      200: ApiModel.putApiRgwMultisiteSyncPolicyGroupResponse200,
      202: ApiModel.putApiRgwMultisiteSyncPolicyGroupResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Update the sync policy group',
      operationId: 'putApiRgwMultisiteSyncPolicyGroup',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/multisite/sync-policy-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwMultisiteSyncPolicyGroupBody,
    response: {
      201: ApiModel.postApiRgwMultisiteSyncPolicyGroupResponse201,
      202: ApiModel.postApiRgwMultisiteSyncPolicyGroupResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Create the sync policy group',
      operationId: 'postApiRgwMultisiteSyncPolicyGroup',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/multisite/sync-policy-group/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwMultisiteSyncPolicyGroupByGroup_idParams,
    query: ApiModel.getApiRgwMultisiteSyncPolicyGroupByGroup_idQuery,
    response: {
      200: ApiModel.getApiRgwMultisiteSyncPolicyGroupByGroup_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Get the sync policy group',
      operationId: 'getApiRgwMultisiteSyncPolicyGroupByGroup_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/multisite/sync-policy-group/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwMultisiteSyncPolicyGroupByGroup_idParams,
    query: ApiModel.deleteApiRgwMultisiteSyncPolicyGroupByGroup_idQuery,
    response: {
      202: ApiModel.deleteApiRgwMultisiteSyncPolicyGroupByGroup_idResponse202,
      204: ApiModel.deleteApiRgwMultisiteSyncPolicyGroupByGroup_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Remove the sync policy group',
      operationId: 'deleteApiRgwMultisiteSyncPolicyGroupByGroup_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/multisite/sync_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwMultisiteSync_statusQuery,
    response: {
      200: ApiModel.getApiRgwMultisiteSync_statusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwMultisite'],
      summary: 'Get the sync status',
      operationId: 'getApiRgwMultisiteSync_status',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/realm', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwRealmQuery,
    response: {
      200: ApiModel.getApiRgwRealmResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwRealm'], operationId: 'getApiRgwRealm', security: [{ jwt: [] }] },
  })
  .post('/api/rgw/realm', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwRealmBody,
    response: {
      201: ApiModel.postApiRgwRealmResponse201,
      202: ApiModel.postApiRgwRealmResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwRealm'], operationId: 'postApiRgwRealm', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/realm/get_all_realms_info', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwRealmGet_all_realms_infoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'getApiRgwRealmGet_all_realms_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/realm/get_realm_tokens', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwRealmGet_realm_tokensResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'getApiRgwRealmGet_realm_tokens',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/realm/import_realm_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwRealmImport_realm_tokenBody,
    response: {
      201: ApiModel.postApiRgwRealmImport_realm_tokenResponse201,
      202: ApiModel.postApiRgwRealmImport_realm_tokenResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'postApiRgwRealmImport_realm_token',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/realm/:realm_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwRealmByRealm_nameParams,
    response: {
      200: ApiModel.getApiRgwRealmByRealm_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'getApiRgwRealmByRealm_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/realm/:realm_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwRealmByRealm_nameParams,
    body: ApiModel.putApiRgwRealmByRealm_nameBody,
    response: {
      200: ApiModel.putApiRgwRealmByRealm_nameResponse200,
      202: ApiModel.putApiRgwRealmByRealm_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'putApiRgwRealmByRealm_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/realm/:realm_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwRealmByRealm_nameParams,
    response: {
      202: ApiModel.deleteApiRgwRealmByRealm_nameResponse202,
      204: ApiModel.deleteApiRgwRealmByRealm_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwRealm'],
      operationId: 'deleteApiRgwRealmByRealm_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/site', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwSiteQuery,
    response: {
      200: ApiModel.getApiRgwSiteResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwSite'], operationId: 'getApiRgwSite', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/topic', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwTopicResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW Topic Management'],
      summary: 'Get RGW Topic List',
      operationId: 'getApiRgwTopic',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/topic', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwTopicBody,
    response: {
      201: ApiModel.postApiRgwTopicResponse201,
      202: ApiModel.postApiRgwTopicResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW Topic Management'],
      summary: 'Create a new RGW Topic',
      operationId: 'postApiRgwTopic',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/topic/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwTopicByKeyParams,
    response: {
      200: ApiModel.getApiRgwTopicByKeyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW Topic Management'],
      summary: 'Get RGW Topic',
      operationId: 'getApiRgwTopicByKey',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/topic/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwTopicByKeyParams,
    response: {
      202: ApiModel.deleteApiRgwTopicByKeyResponse202,
      204: ApiModel.deleteApiRgwTopicByKeyResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RGW Topic Management'],
      summary: 'Delete RGW Topic',
      operationId: 'deleteApiRgwTopicByKey',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwUserQuery,
    response: {
      200: ApiModel.getApiRgwUserResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      summary: 'Display RGW Users',
      operationId: 'getApiRgwUser',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwUserBody,
    response: {
      201: ApiModel.postApiRgwUserResponse201,
      202: ApiModel.postApiRgwUserResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      description: 'Create a new RGW user.',
      operationId: 'postApiRgwUser',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/user/get_emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwUserGet_emailsQuery,
    response: {
      200: ApiModel.getApiRgwUserGet_emailsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'getApiRgwUserGet_emails', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/user/ratelimit', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwUserRatelimitQuery,
    response: {
      200: ApiModel.getApiRgwUserRatelimitResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      summary: 'Get the user global rate limit',
      operationId: 'getApiRgwUserRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/user/:uid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwUserByUidParams,
    query: ApiModel.getApiRgwUserByUidQuery,
    response: {
      200: ApiModel.getApiRgwUserByUidResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'getApiRgwUserByUid', security: [{ jwt: [] }] },
  })
  .put('/api/rgw/user/:uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwUserByUidParams,
    body: ApiModel.putApiRgwUserByUidBody,
    response: {
      200: ApiModel.putApiRgwUserByUidResponse200,
      202: ApiModel.putApiRgwUserByUidResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      description: 'Update an existing RGW user.',
      operationId: 'putApiRgwUserByUid',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/user/:uid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwUserByUidParams,
    query: ApiModel.deleteApiRgwUserByUidQuery,
    response: {
      202: ApiModel.deleteApiRgwUserByUidResponse202,
      204: ApiModel.deleteApiRgwUserByUidResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'deleteApiRgwUserByUid', security: [{ jwt: [] }] },
  })
  .post('/api/rgw/user/:uid/capability', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRgwUserByUidCapabilityParams,
    body: ApiModel.postApiRgwUserByUidCapabilityBody,
    response: {
      201: ApiModel.postApiRgwUserByUidCapabilityResponse201,
      202: ApiModel.postApiRgwUserByUidCapabilityResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      operationId: 'postApiRgwUserByUidCapability',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/user/:uid/capability', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwUserByUidCapabilityParams,
    query: ApiModel.deleteApiRgwUserByUidCapabilityQuery,
    response: {
      202: ApiModel.deleteApiRgwUserByUidCapabilityResponse202,
      204: ApiModel.deleteApiRgwUserByUidCapabilityResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      operationId: 'deleteApiRgwUserByUidCapability',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/user/:uid/key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRgwUserByUidKeyParams,
    body: ApiModel.postApiRgwUserByUidKeyBody,
    response: {
      201: ApiModel.postApiRgwUserByUidKeyResponse201,
      202: ApiModel.postApiRgwUserByUidKeyResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'postApiRgwUserByUidKey', security: [{ jwt: [] }] },
  })
  .delete('/api/rgw/user/:uid/key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwUserByUidKeyParams,
    query: ApiModel.deleteApiRgwUserByUidKeyQuery,
    response: {
      202: ApiModel.deleteApiRgwUserByUidKeyResponse202,
      204: ApiModel.deleteApiRgwUserByUidKeyResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'deleteApiRgwUserByUidKey', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/user/:uid/quota', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwUserByUidQuotaParams,
    query: ApiModel.getApiRgwUserByUidQuotaQuery,
    response: {
      200: ApiModel.getApiRgwUserByUidQuotaResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'getApiRgwUserByUidQuota', security: [{ jwt: [] }] },
  })
  .put('/api/rgw/user/:uid/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwUserByUidQuotaParams,
    body: ApiModel.putApiRgwUserByUidQuotaBody,
    response: {
      200: ApiModel.putApiRgwUserByUidQuotaResponse200,
      202: ApiModel.putApiRgwUserByUidQuotaResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwUser'], operationId: 'putApiRgwUserByUidQuota', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/user/:uid/ratelimit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwUserByUidRatelimitParams,
    query: ApiModel.getApiRgwUserByUidRatelimitQuery,
    response: {
      200: ApiModel.getApiRgwUserByUidRatelimitResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      summary: 'Get the user rate limit',
      operationId: 'getApiRgwUserByUidRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/user/:uid/ratelimit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwUserByUidRatelimitParams,
    body: ApiModel.putApiRgwUserByUidRatelimitBody,
    response: {
      200: ApiModel.putApiRgwUserByUidRatelimitResponse200,
      202: ApiModel.putApiRgwUserByUidRatelimitResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      summary: 'Update the user rate limit',
      operationId: 'putApiRgwUserByUidRatelimit',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/user/:uid/subuser', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRgwUserByUidSubuserParams,
    body: ApiModel.postApiRgwUserByUidSubuserBody,
    response: {
      201: ApiModel.postApiRgwUserByUidSubuserResponse201,
      202: ApiModel.postApiRgwUserByUidSubuserResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      operationId: 'postApiRgwUserByUidSubuser',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/user/:uid/subuser/:subuser', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwUserByUidSubuserBySubuserParams,
    query: ApiModel.deleteApiRgwUserByUidSubuserBySubuserQuery,
    response: {
      202: ApiModel.deleteApiRgwUserByUidSubuserBySubuserResponse202,
      204: ApiModel.deleteApiRgwUserByUidSubuserBySubuserResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwUser'],
      description:
        '\n        :param purge_keys: Set to False to do not purge the keys.\n                           Note, this only works for s3 subusers.\n        ',
      operationId: 'deleteApiRgwUserByUidSubuserBySubuser',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zone', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwZoneResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZone'], operationId: 'getApiRgwZone', security: [{ jwt: [] }] },
  })
  .post('/api/rgw/zone', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwZoneBody,
    response: {
      201: ApiModel.postApiRgwZoneResponse201,
      202: ApiModel.postApiRgwZoneResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZone'], operationId: 'postApiRgwZone', security: [{ jwt: [] }] },
  })
  .put('/api/rgw/zone/create_system_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwZoneCreate_system_userBody,
    response: {
      200: ApiModel.putApiRgwZoneCreate_system_userResponse200,
      202: ApiModel.putApiRgwZoneCreate_system_userResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'putApiRgwZoneCreate_system_user',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zone/get_all_zones_info', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwZoneGet_all_zones_infoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'getApiRgwZoneGet_all_zones_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zone/get_pool_names', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwZoneGet_pool_namesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'getApiRgwZoneGet_pool_names',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zone/get_user_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRgwZoneGet_user_listQuery,
    response: {
      200: ApiModel.getApiRgwZoneGet_user_listResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'getApiRgwZoneGet_user_list',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/zone/storage-class', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwZoneStorageClassBody,
    response: {
      200: ApiModel.putApiRgwZoneStorageClassResponse200,
      202: ApiModel.putApiRgwZoneStorageClassResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'putApiRgwZoneStorageClass',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/zone/storage-class', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwZoneStorageClassBody,
    response: {
      201: ApiModel.postApiRgwZoneStorageClassResponse201,
      202: ApiModel.postApiRgwZoneStorageClassResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'postApiRgwZoneStorageClass',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zone/:zone_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwZoneByZone_nameParams,
    response: {
      200: ApiModel.getApiRgwZoneByZone_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZone'], operationId: 'getApiRgwZoneByZone_name', security: [{ jwt: [] }] },
  })
  .put('/api/rgw/zone/:zone_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwZoneByZone_nameParams,
    body: ApiModel.putApiRgwZoneByZone_nameBody,
    response: {
      200: ApiModel.putApiRgwZoneByZone_nameResponse200,
      202: ApiModel.putApiRgwZoneByZone_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZone'], operationId: 'putApiRgwZoneByZone_name', security: [{ jwt: [] }] },
  })
  .delete('/api/rgw/zone/:zone_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwZoneByZone_nameParams,
    query: ApiModel.deleteApiRgwZoneByZone_nameQuery,
    response: {
      202: ApiModel.deleteApiRgwZoneByZone_nameResponse202,
      204: ApiModel.deleteApiRgwZoneByZone_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZone'],
      operationId: 'deleteApiRgwZoneByZone_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/rgw/zonegroup', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwZonegroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZonegroup'], operationId: 'getApiRgwZonegroup', security: [{ jwt: [] }] },
  })
  .post('/api/rgw/zonegroup', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwZonegroupBody,
    response: {
      201: ApiModel.postApiRgwZonegroupResponse201,
      202: ApiModel.postApiRgwZonegroupResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['RgwZonegroup'], operationId: 'postApiRgwZonegroup', security: [{ jwt: [] }] },
  })
  .get('/api/rgw/zonegroup/get_all_zonegroups_info', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRgwZonegroupGet_all_zonegroups_infoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'getApiRgwZonegroupGet_all_zonegroups_info',
      security: [{ jwt: [] }],
    },
  })
  .get(
    '/api/rgw/zonegroup/get_placement_target_by_placement_id/:placement_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiRgwZonegroupGet_placement_target_by_placement_idByPlacement_idParams,
      response: {
        200: ApiModel.getApiRgwZonegroupGet_placement_target_by_placement_idByPlacement_idResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RgwZonegroup'],
        operationId: 'getApiRgwZonegroupGet_placement_target_by_placement_idByPlacement_id',
        security: [{ jwt: [] }],
      },
    },
  )
  .put('/api/rgw/zonegroup/storage-class', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiRgwZonegroupStorageClassBody,
    response: {
      200: ApiModel.putApiRgwZonegroupStorageClassResponse200,
      202: ApiModel.putApiRgwZonegroupStorageClassResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'putApiRgwZonegroupStorageClass',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/rgw/zonegroup/storage-class', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRgwZonegroupStorageClassBody,
    response: {
      201: ApiModel.postApiRgwZonegroupStorageClassResponse201,
      202: ApiModel.postApiRgwZonegroupStorageClassResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'postApiRgwZonegroupStorageClass',
      security: [{ jwt: [] }],
    },
  })
  .delete(
    '/api/rgw/zonegroup/storage-class/:placement_id/:storage_class',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classParams,
      query: ApiModel.deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classQuery,
      response: {
        202: ApiModel.deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classResponse202,
        204: ApiModel.deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_classResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['RgwZonegroup'],
        operationId: 'deleteApiRgwZonegroupStorageClassByPlacement_idByStorage_class',
        security: [{ jwt: [] }],
      },
    },
  )
  .get('/api/rgw/zonegroup/:zonegroup_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRgwZonegroupByZonegroup_nameParams,
    response: {
      200: ApiModel.getApiRgwZonegroupByZonegroup_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'getApiRgwZonegroupByZonegroup_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/rgw/zonegroup/:zonegroup_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRgwZonegroupByZonegroup_nameParams,
    body: ApiModel.putApiRgwZonegroupByZonegroup_nameBody,
    response: {
      200: ApiModel.putApiRgwZonegroupByZonegroup_nameResponse200,
      202: ApiModel.putApiRgwZonegroupByZonegroup_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'putApiRgwZonegroupByZonegroup_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/rgw/zonegroup/:zonegroup_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRgwZonegroupByZonegroup_nameParams,
    query: ApiModel.deleteApiRgwZonegroupByZonegroup_nameQuery,
    response: {
      202: ApiModel.deleteApiRgwZonegroupByZonegroup_nameResponse202,
      204: ApiModel.deleteApiRgwZonegroupByZonegroup_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['RgwZonegroup'],
      operationId: 'deleteApiRgwZonegroupByZonegroup_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/role', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Role'],
      summary: 'Display Role list',
      operationId: 'getApiRole',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/role', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRoleBody,
    response: {
      201: ApiModel.postApiRoleResponse201,
      202: ApiModel.postApiRoleResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Role'], operationId: 'postApiRole', security: [{ jwt: [] }] },
  })
  .get('/api/role/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRoleByNameParams,
    response: {
      200: ApiModel.getApiRoleByNameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Role'], operationId: 'getApiRoleByName', security: [{ jwt: [] }] },
  })
  .put('/api/role/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRoleByNameParams,
    body: ApiModel.putApiRoleByNameBody,
    response: {
      200: ApiModel.putApiRoleByNameResponse200,
      202: ApiModel.putApiRoleByNameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Role'], operationId: 'putApiRoleByName', security: [{ jwt: [] }] },
  })
  .delete('/api/role/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiRoleByNameParams,
    response: {
      202: ApiModel.deleteApiRoleByNameResponse202,
      204: ApiModel.deleteApiRoleByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Role'], operationId: 'deleteApiRoleByName', security: [{ jwt: [] }] },
  })
  .post('/api/role/:name/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiRoleByNameCloneParams,
    body: ApiModel.postApiRoleByNameCloneBody,
    response: {
      201: ApiModel.postApiRoleByNameCloneResponse201,
      202: ApiModel.postApiRoleByNameCloneResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Role'], operationId: 'postApiRoleByNameClone', security: [{ jwt: [] }] },
  })
  .get('/api/service', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServiceQuery,
    response: {
      200: ApiModel.getApiServiceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Service'], operationId: 'getApiService', security: [{ jwt: [] }] },
  })
  .post('/api/service', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiServiceBody,
    response: {
      201: ApiModel.postApiServiceResponse201,
      202: ApiModel.postApiServiceResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      description:
        "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
      operationId: 'postApiService',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/certificate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiServiceCertificateQuery,
    response: {
      200: ApiModel.getApiServiceCertificateResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      summary: 'List All Certificates',
      description:
        "\n        List all certificates configured in the cluster.\n\n        This endpoint returns a list of all certificates managed by certmgr,\n        including both user-provided and cephadm-signed certificates.\n\n        :param status: Filter by certificate status. Valid values: 'expired',\n            'expiring', 'valid', 'invalid'\n        :param scope: Filter by certificate scope. Valid values: 'SERVICE',\n            'HOST', 'GLOBAL'\n        :param service_type: Filter by service type. Supports wildcards\n            (e.g., 'rgw*')\n        :param include_cephadm_signed: If True, include cephadm-signed certificates.\n            If False (default), only user-provided certificates are returned.\n        :return: List of certificate objects with their details\n        ",
      operationId: 'getApiServiceCertificate',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/certificate/root-ca', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiServiceCertificateRootCaResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      summary: 'Get Root CA Certificate',
      description:
        '\n        Get the cephadm root CA certificate.\n\n        This endpoint returns the root Certificate Authority (CA) certificate\n        used by cephadm to sign other certificates in the cluster.\n\n        :return: Dictionary with certificate field containing root CA certificate in PEM format\n        ',
      operationId: 'getApiServiceCertificateRootCa',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/certificate/:service_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiServiceCertificateByService_nameParams,
    response: {
      200: ApiModel.getApiServiceCertificateByService_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      description:
        "\n        Get detailed certificate information for a service.\n\n        :param service_name: The service name, e.g. 'rgw.myzone'.\n        :return: Detailed certificate information including full certificate details\n        ",
      operationId: 'getApiServiceCertificateByService_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/known_types', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiServiceKnown_typesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      description:
        "\n        Get a list of known service types, e.g. 'alertmanager',\n        'node-exporter', 'osd' or 'rgw'.\n        ",
      operationId: 'getApiServiceKnown_types',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/:service_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiServiceByService_nameParams,
    response: {
      200: ApiModel.getApiServiceByService_nameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      operationId: 'getApiServiceByService_name',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/service/:service_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiServiceByService_nameParams,
    body: ApiModel.putApiServiceByService_nameBody,
    response: {
      200: ApiModel.putApiServiceByService_nameResponse200,
      202: ApiModel.putApiServiceByService_nameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      description:
        "\n        :param service_spec: The service specification as JSON.\n        :param service_name: The service name, e.g. 'alertmanager'.\n        :return: None\n        ",
      operationId: 'putApiServiceByService_name',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/service/:service_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiServiceByService_nameParams,
    response: {
      202: ApiModel.deleteApiServiceByService_nameResponse202,
      204: ApiModel.deleteApiServiceByService_nameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      description:
        "\n        :param service_name: The service name, e.g. 'mds' or 'crash.foo'.\n        :return: None\n        ",
      operationId: 'deleteApiServiceByService_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/service/:service_name/daemons', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiServiceByService_nameDaemonsParams,
    response: {
      200: ApiModel.getApiServiceByService_nameDaemonsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Service'],
      operationId: 'getApiServiceByService_nameDaemons',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsQuery,
    response: {
      200: ApiModel.getApiSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Settings'],
      summary: 'Display Settings Information',
      description:
        '\n        Get the list of available options.\n        :param names: A comma separated list of option names that should\n        be processed. Defaults to ``None``.\n        :type names: None|str\n        :return: A list of available options.\n        :rtype: list[dict]\n        ',
      operationId: 'getApiSettings',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.putApiSettingsResponse200,
      202: ApiModel.putApiSettingsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Settings'], operationId: 'putApiSettings', security: [{ jwt: [] }] },
  })
  .get('/api/settings/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSettingsByNameParams,
    response: {
      200: ApiModel.getApiSettingsByNameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Settings'],
      description:
        '\n        Get the given option.\n        :param name: The name of the option.\n        :return: Returns a dict containing the name, type,\n        default value and current value of the given option.\n        :rtype: dict\n        ',
      operationId: 'getApiSettingsByName',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/settings/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiSettingsByNameParams,
    body: ApiModel.putApiSettingsByNameBody,
    response: {
      200: ApiModel.putApiSettingsByNameResponse200,
      202: ApiModel.putApiSettingsByNameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Settings'], operationId: 'putApiSettingsByName', security: [{ jwt: [] }] },
  })
  .delete('/api/settings/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSettingsByNameParams,
    response: {
      202: ApiModel.deleteApiSettingsByNameResponse202,
      204: ApiModel.deleteApiSettingsByNameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Settings'], operationId: 'deleteApiSettingsByName', security: [{ jwt: [] }] },
  })
  .get('/api/smb/cluster', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiSmbClusterResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'List smb clusters',
      description: '\n        List smb clusters\n        ',
      operationId: 'getApiSmbCluster',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/smb/cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSmbClusterBody,
    response: {
      201: ApiModel.postApiSmbClusterResponse201,
      202: ApiModel.postApiSmbClusterResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Create smb cluster',
      description:
        '\n        Create an smb cluster\n\n        :param cluster_resource: Dict cluster data\n        :return: Returns cluster resource.\n        :rtype: Dict[str, Any]\n        ',
      operationId: 'postApiSmbCluster',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/cluster/:cluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSmbClusterByCluster_idParams,
    response: {
      200: ApiModel.getApiSmbClusterByCluster_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Get an smb cluster',
      description: '\n        Get an smb cluster by cluster id\n        ',
      operationId: 'getApiSmbClusterByCluster_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/smb/cluster/:cluster_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSmbClusterByCluster_idParams,
    response: {
      202: ApiModel.deleteApiSmbClusterByCluster_idResponse202,
      204: ApiModel.deleteApiSmbClusterByCluster_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Remove an smb cluster',
      description:
        '\n        Remove an smb cluster\n\n        :param cluster_id: Cluster identifier\n        :return: None.\n        ',
      operationId: 'deleteApiSmbClusterByCluster_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/joinauth', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiSmbJoinauthResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'List smb join authorization resources',
      description:
        '\n        List all smb join auth resources\n\n        :return: Returns list of join auth.\n        :rtype: List[Dict]\n        ',
      operationId: 'getApiSmbJoinauth',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/smb/joinauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSmbJoinauthBody,
    response: {
      201: ApiModel.postApiSmbJoinauthResponse201,
      202: ApiModel.postApiSmbJoinauthResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Create smb join auth',
      description:
        '\n        Create smb join auth resource\n\n        :return: Returns join auth resource.\n        :rtype: Dict\n        ',
      operationId: 'postApiSmbJoinauth',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/joinauth/:auth_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSmbJoinauthByAuth_idParams,
    response: {
      200: ApiModel.getApiSmbJoinauthByAuth_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Get smb join authorization resource',
      description:
        '\n        Get Join auth resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
      operationId: 'getApiSmbJoinauthByAuth_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/smb/joinauth/:auth_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSmbJoinauthByAuth_idParams,
    response: {
      202: ApiModel.deleteApiSmbJoinauthByAuth_idResponse202,
      204: ApiModel.deleteApiSmbJoinauthByAuth_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Delete smb join auth',
      description:
        '\n        Delete smb join auth resource\n\n        :param auth_id: Join Auth identifier\n        :return: None.\n        ',
      operationId: 'deleteApiSmbJoinauthByAuth_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/share', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSmbShareQuery,
    response: {
      200: ApiModel.getApiSmbShareResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'List smb shares',
      description:
        '\n        List all smb shares or all shares for a given cluster\n\n        :param cluster_id: Dict containing cluster information\n        :return: Returns list of shares.\n        :rtype: List[Dict]\n        ',
      operationId: 'getApiSmbShare',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/smb/share', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSmbShareBody,
    response: {
      201: ApiModel.postApiSmbShareResponse201,
      202: ApiModel.postApiSmbShareResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Create smb share',
      description:
        '\n        Create an smb share\n\n        :param share_resource: Dict share data\n        :return: Returns share resource.\n        :rtype: Dict[str, Any]\n        ',
      operationId: 'postApiSmbShare',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/smb/share/qos', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiSmbShareQosBody,
    response: {
      200: ApiModel.putApiSmbShareQosResponse200,
      202: ApiModel.putApiSmbShareQosResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Update SMB share QoS rate limiting',
      description:
        '\n        Update QoS rate limit parameters for an SMB share.\n        Omitted parameters are left unchanged. Use 0 to disable a limit.\n        ',
      operationId: 'putApiSmbShareQos',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/share/:cluster_id/:share_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSmbShareByCluster_idByShare_idParams,
    response: {
      200: ApiModel.getApiSmbShareByCluster_idByShare_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Get an smb share',
      description: '\n        Get an smb share by cluster and share id\n        ',
      operationId: 'getApiSmbShareByCluster_idByShare_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/smb/share/:cluster_id/:share_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSmbShareByCluster_idByShare_idParams,
    response: {
      202: ApiModel.deleteApiSmbShareByCluster_idByShare_idResponse202,
      204: ApiModel.deleteApiSmbShareByCluster_idByShare_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Remove an smb share',
      description:
        '\n        Remove an smb share from a given cluster\n\n        :param cluster_id: Cluster identifier\n        :param share_id: Share identifier\n        :return: None.\n        ',
      operationId: 'deleteApiSmbShareByCluster_idByShare_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/usersgroups', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiSmbUsersgroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'List smb user resources',
      description:
        '\n        List all smb usersgroups resources\n\n        :return: Returns list of usersgroups\n        :rtype: List[Dict]\n        ',
      operationId: 'getApiSmbUsersgroups',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/smb/usersgroups', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSmbUsersgroupsBody,
    response: {
      201: ApiModel.postApiSmbUsersgroupsResponse201,
      202: ApiModel.postApiSmbUsersgroupsResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Create smb usersgroups',
      description:
        '\n        Create smb usersgroups resource\n\n        :return: Returns usersgroups resource.\n        :rtype: Dict\n        ',
      operationId: 'postApiSmbUsersgroups',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/smb/usersgroups/:users_groups_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSmbUsersgroupsByUsers_groups_idParams,
    response: {
      200: ApiModel.getApiSmbUsersgroupsByUsers_groups_idResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Get smb usersgroups authorization resource',
      description:
        '\n        Get Users and groups resource\n\n        :return: Returns join auth.\n        :rtype: Dict\n        ',
      operationId: 'getApiSmbUsersgroupsByUsers_groups_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/api/smb/usersgroups/:users_groups_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSmbUsersgroupsByUsers_groups_idParams,
    response: {
      202: ApiModel.deleteApiSmbUsersgroupsByUsers_groups_idResponse202,
      204: ApiModel.deleteApiSmbUsersgroupsByUsers_groups_idResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['SMB'],
      summary: 'Delete smb join auth',
      description:
        '\n        Delete smb usersgroups resource\n\n        :param users_group_id: Users  identifier\n        :return: None.\n        ',
      operationId: 'deleteApiSmbUsersgroupsByUsers_groups_id',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/summary', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiSummaryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Summary'],
      summary: 'Display Summary',
      operationId: 'getApiSummary',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/task', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTaskQuery,
    response: {
      200: ApiModel.getApiTaskResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Task'],
      summary: 'Display Tasks',
      operationId: 'getApiTask',
      security: [{ jwt: [] }],
    },
  })
  .put('/api/telemetry', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiTelemetryBody,
    response: {
      200: ApiModel.putApiTelemetryResponse200,
      202: ApiModel.putApiTelemetryResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Telemetry'],
      description:
        "\n        Enables or disables sending data collected by the Telemetry\n        module.\n        :param enable: Enable or disable sending data\n        :type enable: bool\n        :param license_name: License string e.g. 'sharing-1-0' to\n        make sure the user is aware of and accepts the license\n        for sharing Telemetry data.\n        :type license_name: string\n        ",
      operationId: 'putApiTelemetry',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/telemetry/report', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiTelemetryReportResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Telemetry'],
      summary: 'Get Detailed Telemetry report',
      description:
        '\n        Get Ceph and device report data\n        :return: Ceph and device report data\n        :rtype: dict\n        ',
      operationId: 'getApiTelemetryReport',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/user', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiUserResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Get List Of Users',
      operationId: 'getApiUser',
      security: [{ jwt: [] }],
    },
  })
  .post('/api/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiUserBody,
    response: {
      201: ApiModel.postApiUserResponse201,
      202: ApiModel.postApiUserResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['User'], operationId: 'postApiUser', security: [{ jwt: [] }] },
  })
  .post('/api/user/validate_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiUserValidate_passwordBody,
    response: {
      201: ApiModel.postApiUserValidate_passwordResponse201,
      202: ApiModel.postApiUserValidate_passwordResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserPasswordPolicy'],
      description:
        "\n        Check if the password meets the password policy.\n        :param password: The password to validate.\n        :param username: The name of the user (optional).\n        :param old_password: The old password (optional).\n        :return: An object with properties valid, credits and valuation.\n        'credits' contains the password complexity credits and\n        'valuation' the textual summary of the validation.\n        ",
      operationId: 'postApiUserValidate_password',
      security: [{ jwt: [] }],
    },
  })
  .get('/api/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUserByUsernameParams,
    response: {
      200: ApiModel.getApiUserByUsernameResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['User'], operationId: 'getApiUserByUsername', security: [{ jwt: [] }] },
  })
  .put('/api/user/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiUserByUsernameParams,
    body: ApiModel.putApiUserByUsernameBody,
    response: {
      200: ApiModel.putApiUserByUsernameResponse200,
      202: ApiModel.putApiUserByUsernameResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['User'], operationId: 'putApiUserByUsername', security: [{ jwt: [] }] },
  })
  .delete('/api/user/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiUserByUsernameParams,
    response: {
      202: ApiModel.deleteApiUserByUsernameResponse202,
      204: ApiModel.deleteApiUserByUsernameResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['User'], operationId: 'deleteApiUserByUsername', security: [{ jwt: [] }] },
  })
  .post('/api/user/:username/change_password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiUserByUsernameChange_passwordParams,
    body: ApiModel.postApiUserByUsernameChange_passwordBody,
    response: {
      201: ApiModel.postApiUserByUsernameChange_passwordResponse201,
      202: ApiModel.postApiUserByUsernameChange_passwordResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserChangePassword'],
      operationId: 'postApiUserByUsernameChange_password',
      security: [{ jwt: [] }],
    },
  })
