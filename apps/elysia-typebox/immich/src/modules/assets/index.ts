import { Elysia, t } from 'elysia'
import {
  AssetBulkDeleteDtoSchema,
  AssetBulkUpdateDtoSchema,
  AssetBulkUploadCheckDtoSchema,
  AssetBulkUploadCheckItemSchema,
  AssetBulkUploadCheckResponseDtoSchema,
  AssetBulkUploadCheckResultSchema,
  AssetCopyDtoSchema,
  AssetEditActionSchema,
  AssetEditActionItemDtoSchema,
  AssetEditActionItemResponseDtoSchema,
  AssetEditsCreateDtoSchema,
  AssetEditsResponseDtoSchema,
  AssetJobNameSchema,
  AssetJobsDtoSchema,
  AssetMediaResponseDtoSchema,
  AssetMediaStatusSchema,
  AssetMetadataBulkDeleteDtoSchema,
  AssetMetadataBulkDeleteItemDtoSchema,
  AssetMetadataBulkResponseDtoSchema,
  AssetMetadataBulkUpsertDtoSchema,
  AssetMetadataBulkUpsertItemDtoSchema,
  AssetMetadataResponseDtoSchema,
  AssetMetadataUpsertDtoSchema,
  AssetMetadataUpsertItemDtoSchema,
  AssetOcrResponseDtoSchema,
  AssetRejectReasonSchema,
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetStatsResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetUploadActionSchema,
  AssetVisibilitySchema,
  CropParametersSchema,
  ExifResponseDtoSchema,
  MirrorAxisSchema,
  MirrorParametersSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  RotateParametersSchema,
  TagResponseDtoSchema,
  UpdateAssetDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    AssetBulkDeleteDto: AssetBulkDeleteDtoSchema,
    AssetBulkUpdateDto: AssetBulkUpdateDtoSchema,
    AssetBulkUploadCheckDto: AssetBulkUploadCheckDtoSchema,
    AssetBulkUploadCheckItem: AssetBulkUploadCheckItemSchema,
    AssetBulkUploadCheckResponseDto: AssetBulkUploadCheckResponseDtoSchema,
    AssetBulkUploadCheckResult: AssetBulkUploadCheckResultSchema,
    AssetCopyDto: AssetCopyDtoSchema,
    AssetEditAction: AssetEditActionSchema,
    AssetEditActionItemDto: AssetEditActionItemDtoSchema,
    AssetEditActionItemResponseDto: AssetEditActionItemResponseDtoSchema,
    AssetEditsCreateDto: AssetEditsCreateDtoSchema,
    AssetEditsResponseDto: AssetEditsResponseDtoSchema,
    AssetJobName: AssetJobNameSchema,
    AssetJobsDto: AssetJobsDtoSchema,
    AssetMediaResponseDto: AssetMediaResponseDtoSchema,
    AssetMediaStatus: AssetMediaStatusSchema,
    AssetMetadataBulkDeleteDto: AssetMetadataBulkDeleteDtoSchema,
    AssetMetadataBulkDeleteItemDto: AssetMetadataBulkDeleteItemDtoSchema,
    AssetMetadataBulkResponseDto: AssetMetadataBulkResponseDtoSchema,
    AssetMetadataBulkUpsertDto: AssetMetadataBulkUpsertDtoSchema,
    AssetMetadataBulkUpsertItemDto: AssetMetadataBulkUpsertItemDtoSchema,
    AssetMetadataResponseDto: AssetMetadataResponseDtoSchema,
    AssetMetadataUpsertDto: AssetMetadataUpsertDtoSchema,
    AssetMetadataUpsertItemDto: AssetMetadataUpsertItemDtoSchema,
    AssetOcrResponseDto: AssetOcrResponseDtoSchema,
    AssetRejectReason: AssetRejectReasonSchema,
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetStatsResponseDto: AssetStatsResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetUploadAction: AssetUploadActionSchema,
    AssetVisibility: AssetVisibilitySchema,
    CropParameters: CropParametersSchema,
    ExifResponseDto: ExifResponseDtoSchema,
    MirrorAxis: MirrorAxisSchema,
    MirrorParameters: MirrorParametersSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    RotateParameters: RotateParametersSchema,
    TagResponseDto: TagResponseDtoSchema,
    UpdateAssetDto: UpdateAssetDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .put('/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetBulkUpdateDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Update assets',
      description: 'Updates multiple assets at the same time.',
      operationId: 'updateAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/assets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.uploadAssetQuery,
    headers: AssetsModel.uploadAssetHeaders,
    body: AssetsModel.uploadAssetBody,
    response: { 200: 'AssetMediaResponseDto', 201: 'AssetMediaResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Upload asset',
      description: 'Uploads a new asset to the server.',
      operationId: 'uploadAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetBulkDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Delete assets',
      description: 'Deletes multiple assets at the same time.',
      operationId: 'deleteAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/assets/bulk-upload-check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetBulkUploadCheckDto',
    response: { 200: 'AssetBulkUploadCheckResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Check bulk upload',
      description:
        'Determine which assets have already been uploaded to the server based on their SHA1 checksums.',
      operationId: 'checkBulkUpload',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/assets/copy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetCopyDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Copy asset',
      description: 'Copy asset information like albums, tags, etc. from one asset to another.',
      operationId: 'copyAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/assets/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetJobsDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Run an asset job',
      description: 'Run a specific job on a set of assets.',
      operationId: 'runAssetJobs',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/assets/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetMetadataBulkUpsertDto',
    response: { 200: AssetsModel.updateBulkAssetMetadataResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Upsert asset metadata',
      description: 'Upsert metadata key-value pairs for multiple assets.',
      operationId: 'updateBulkAssetMetadata',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/assets/metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetMetadataBulkDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Delete asset metadata',
      description: 'Delete metadata key-value pairs for multiple assets.',
      operationId: 'deleteBulkAssetMetadata',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.getAssetStatisticsQuery,
    response: { 200: 'AssetStatsResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Get asset statistics',
      description: 'Retrieve various statistics about the assets owned by the authenticated user.',
      operationId: 'getAssetStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetInfoParams,
    query: AssetsModel.getAssetInfoQuery,
    response: { 200: 'AssetResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve an asset',
      description: 'Retrieve detailed information about a specific asset.',
      operationId: 'getAssetInfo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/assets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.updateAssetParams,
    body: 'UpdateAssetDto',
    response: { 200: 'AssetResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Update an asset',
      description: 'Update information of a specific asset.',
      operationId: 'updateAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/edits', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetEditsParams,
    response: { 200: 'AssetEditsResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve edits for an existing asset',
      description:
        'Retrieve a series of edit actions (crop, rotate, mirror) associated with the specified asset.',
      operationId: 'getAssetEdits',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/assets/:id/edits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.editAssetParams,
    body: 'AssetEditsCreateDto',
    response: { 200: 'AssetEditsResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Apply edits to an existing asset',
      description: 'Apply a series of edit actions (crop, rotate, mirror) to the specified asset.',
      operationId: 'editAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/assets/:id/edits', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.removeAssetEditsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Remove edits from an existing asset',
      description:
        'Removes all edit actions (crop, rotate, mirror) associated with the specified asset.',
      operationId: 'removeAssetEdits',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetMetadataParams,
    response: { 200: AssetsModel.getAssetMetadataResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Get asset metadata',
      description: 'Retrieve all metadata key-value pairs associated with the specified asset.',
      operationId: 'getAssetMetadata',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/assets/:id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.updateAssetMetadataParams,
    body: 'AssetMetadataUpsertDto',
    response: { 200: AssetsModel.updateAssetMetadataResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Update asset metadata',
      description: 'Update or add metadata key-value pairs for the specified asset.',
      operationId: 'updateAssetMetadata',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetMetadataByKeyParams,
    response: { 200: 'AssetMetadataResponseDto' },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve asset metadata by key',
      description:
        'Retrieve the value of a specific metadata key associated with the specified asset.',
      operationId: 'getAssetMetadataByKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/assets/:id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.deleteAssetMetadataParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Delete asset metadata by key',
      description: 'Delete a specific metadata key-value pair associated with the specified asset.',
      operationId: 'deleteAssetMetadata',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/ocr', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getAssetOcrParams,
    response: { 200: AssetsModel.getAssetOcrResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve asset OCR data',
      description:
        'Retrieve all OCR (Optical Character Recognition) data associated with the specified asset.',
      operationId: 'getAssetOcr',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/original', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.downloadAssetParams,
    query: AssetsModel.downloadAssetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Download original asset',
      description: 'Downloads the original file of the specified asset.',
      operationId: 'downloadAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.viewAssetParams,
    query: AssetsModel.viewAssetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'View asset thumbnail',
      description:
        'Retrieve the thumbnail image for the specified asset. Viewing the fullsize thumbnail might redirect to downloadAsset, which requires a different permission.',
      operationId: 'viewAsset',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/video/playback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.playAssetVideoParams,
    query: AssetsModel.playAssetVideoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Play asset video',
      description:
        'Streams the video file for the specified asset. This endpoint also supports byte range requests.',
      operationId: 'playAssetVideo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/assets/:id/video/stream/main.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.getMainPlaylistParams,
    query: AssetsModel.getMainPlaylistQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Get HLS main playlist',
      description: 'Returns an HLS main playlist with all available variants for the asset.',
      operationId: 'getMainPlaylist',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/assets/:id/video/stream/:sessionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.endSessionParams,
    query: AssetsModel.endSessionQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'End HLS streaming session',
      description: 'Releases server resources for the streaming session.',
      operationId: 'endSession',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/playlist.m3u8',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssetsModel.getMediaPlaylistParams,
      query: AssetsModel.getMediaPlaylistQuery,
      headers: AssetsModel.getMediaPlaylistHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Assets'],
        summary: 'Get HLS media playlist',
        description: 'Returns an HLS media playlist for one variant of the streaming session.',
        operationId: 'getMediaPlaylist',
        security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      },
    },
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/:filename',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: AssetsModel.getSegmentParams,
      query: AssetsModel.getSegmentQuery,
      headers: AssetsModel.getSegmentHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Assets'],
        summary: 'Get HLS segment or init file',
        description: 'Streams an HLS init segment (init.mp4) or media segment (seg_N.m4s).',
        operationId: 'getSegment',
        security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      },
    },
  )
