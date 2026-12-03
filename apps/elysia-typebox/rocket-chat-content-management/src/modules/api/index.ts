import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/emoji-custom.all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EmojiCustomAllQuery,
    headers: ApiModel.getApiV1EmojiCustomAllHeaders,
    response: {
      200: ApiModel.getApiV1EmojiCustomAllResponse200,
      401: ApiModel.getApiV1EmojiCustomAllResponse401,
    },
    detail: {
      tags: ['Custom Emoji'],
      summary: 'List All Custom Emojis',
      description:
        'List all custom emojis.\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.11.0            | Added the `name` query parameter       |\n|0.63.0            | Added       |',
      operationId: 'get-api-v1-emoji-custom.all',
    },
  })
  .post('/api/v1/emoji-custom.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1EmojiCustomCreateHeaders,
    body: ApiModel.postApiV1EmojiCustomCreateBody,
    response: {
      200: ApiModel.postApiV1EmojiCustomCreateResponse200,
      400: ApiModel.postApiV1EmojiCustomCreateResponse400,
      401: ApiModel.postApiV1EmojiCustomCreateResponse401,
    },
    detail: {
      tags: ['Custom Emoji'],
      summary: 'Create an Emoji',
      description:
        'Upload a custom emoji to the workspace. Make sure that you have configured the storage system. For details, refer to the [Manage Custom Sounds and Emojis](https://docs.rocket.chat/docs/manage-custom-sounds-and-emojis) document.\n\nPermission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |\n',
      operationId: 'post-api-v1-emoji-custom.create',
    },
  })
  .post('/api/v1/emoji-custom.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1EmojiCustomDeleteHeaders,
    body: ApiModel.postApiV1EmojiCustomDeleteBody,
    response: {
      200: ApiModel.postApiV1EmojiCustomDeleteResponse200,
      400: ApiModel.postApiV1EmojiCustomDeleteResponse400,
      401: ApiModel.postApiV1EmojiCustomDeleteResponse401,
    },
    detail: {
      tags: ['Custom Emoji'],
      summary: 'Delete a Custom Emoji',
      description:
        'Delete a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
      operationId: 'post-api-v1-emoji-custom.delete',
    },
  })
  .get('/api/v1/emoji-custom.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EmojiCustomListQuery,
    headers: ApiModel.getApiV1EmojiCustomListHeaders,
    response: {
      200: ApiModel.getApiV1EmojiCustomListResponse200,
      401: ApiModel.getApiV1EmojiCustomListResponse401,
    },
    detail: {
      tags: ['Custom Emoji'],
      summary: 'Get Updated List of Custom Emojis',
      description:
        'Get a list of updated and removed emojis.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0            | Added  `_id` and  `_updatedAt` query parameter     |\n|0.75.0            | Added       |',
      operationId: 'get-api-v1-emoji-custom.list',
    },
  })
  .post('/api/v1/emoji-custom.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1EmojiCustomUpdateHeaders,
    body: ApiModel.postApiV1EmojiCustomUpdateBody,
    response: {
      200: ApiModel.postApiV1EmojiCustomUpdateResponse200,
      400: ApiModel.postApiV1EmojiCustomUpdateResponse400,
      401: ApiModel.postApiV1EmojiCustomUpdateResponse401,
    },
    detail: {
      tags: ['Custom Emoji'],
      summary: 'Update a Custom Emoji',
      description:
        'Update a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
      operationId: 'post-api-v1-emoji-custom.update',
    },
  })
  .get('/api/v1/custom-sounds.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CustomSoundsListQuery,
    headers: ApiModel.getApiV1CustomSoundsListHeaders,
    response: {
      200: ApiModel.getApiV1CustomSoundsListResponse200,
      401: ApiModel.getApiV1CustomSoundsListResponse401,
    },
    detail: {
      tags: ['Custom Sounds'],
      summary: 'List Custom Sounds',
      description:
        'List all custom sounds. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n| 2.4.0            | Added       |\n| 2.4.0            | Added `name` query parameter for filtering.      |',
      operationId: 'get-api-v1-custom-sounds.list',
    },
  })
  .post('/api/v1/custom-sounds.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomSoundsCreateHeaders,
    body: ApiModel.postApiV1CustomSoundsCreateBody,
    response: {
      200: ApiModel.postApiV1CustomSoundsCreateResponse200,
      400: ApiModel.postApiV1CustomSoundsCreateResponse400,
      401: ApiModel.postApiV1CustomSoundsCreateResponse401,
      403: ApiModel.postApiV1CustomSoundsCreateResponse403,
    },
    detail: {
      tags: ['Custom Sounds'],
      summary: 'Create Custom Sound',
      description:
        'Upload a new custom sound to the workspace.\n\n- The request must be sent as `multipart/form-data` and contain the audio file in the `sound` field and the display name in the `name` field.\n\n- The file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.create',
    },
  })
  .post('/api/v1/custom-sounds.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomSoundsUpdateHeaders,
    body: ApiModel.postApiV1CustomSoundsUpdateBody,
    response: {
      200: ApiModel.postApiV1CustomSoundsUpdateResponse200,
      400: ApiModel.postApiV1CustomSoundsUpdateResponse400,
      401: ApiModel.postApiV1CustomSoundsUpdateResponse401,
      403: ApiModel.postApiV1CustomSoundsUpdateResponse403,
    },
    detail: {
      tags: ['Custom Sounds'],
      summary: 'Update Custom Sound',
      description:
        'Update an existing custom sound.\n\n- The request must be sent as `multipart/form-data`. The `_id` and `name` fields are required; the `sound` file field is optional and only required when replacing the audio file.\n\n- When a new file is provided, the file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.update',
    },
  })
  .get('/api/v1/custom-user-status.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CustomUserStatusListQuery,
    headers: ApiModel.getApiV1CustomUserStatusListHeaders,
    response: {
      200: ApiModel.getApiV1CustomUserStatusListResponse200,
      401: ApiModel.getApiV1CustomUserStatusListResponse401,
    },
    detail: {
      tags: ['Custom User Status'],
      summary: 'List Custom User Status',
      description:
        "Lists all available custom user's status.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0           | Added `name` and `_id` query parameters for filtering.      |\n|2.4.0            | Added       |",
      operationId: 'get-api-v1-custom-user-status.list',
    },
  })
  .post('/api/v1/custom-user-status.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomUserStatusCreateHeaders,
    body: ApiModel.postApiV1CustomUserStatusCreateBody,
    response: {
      200: ApiModel.postApiV1CustomUserStatusCreateResponse200,
      400: ApiModel.postApiV1CustomUserStatusCreateResponse400,
      401: ApiModel.postApiV1CustomUserStatusCreateResponse401,
    },
    detail: {
      tags: ['Custom User Status'],
      summary: 'Create Custom Status',
      description:
        'Create a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |\n',
      operationId: 'post-api-v1-custom-user-status.create',
    },
  })
  .post('/api/v1/custom-user-status.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomUserStatusUpdateHeaders,
    body: ApiModel.postApiV1CustomUserStatusUpdateBody,
    response: {
      200: ApiModel.postApiV1CustomUserStatusUpdateResponse200,
      400: ApiModel.postApiV1CustomUserStatusUpdateResponse400,
      401: ApiModel.postApiV1CustomUserStatusUpdateResponse401,
    },
    detail: {
      tags: ['Custom User Status'],
      summary: 'Update Custom Status',
      description:
        'Update a custom status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'post-api-v1-custom-user-status.update',
    },
  })
  .post('/api/v1/custom-user-status.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomUserStatusDeleteHeaders,
    body: ApiModel.postApiV1CustomUserStatusDeleteBody,
    response: {
      200: ApiModel.postApiV1CustomUserStatusDeleteResponse200,
      400: ApiModel.postApiV1CustomUserStatusDeleteResponse400,
      401: ApiModel.postApiV1CustomUserStatusDeleteResponse401,
    },
    detail: {
      tags: ['Custom User Status'],
      summary: 'Delete Custom User Status',
      description:
        'Delete a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'post-api-v1-custom-user-status.delete',
    },
  })
  .post('/api/v1/assets.setAsset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AssetsSetAssetHeaders,
    body: ApiModel.postApiV1AssetsSetAssetBody,
    response: {
      200: ApiModel.postApiV1AssetsSetAssetResponse200,
      400: ApiModel.postApiV1AssetsSetAssetResponse400,
      401: ApiModel.postApiV1AssetsSetAssetResponse401,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Set Asset',
      description:
        "Upload an <a href=\"https://docs.rocket.chat/docs/assets\" target=\"_blank\"> asset</a> by name. Permissions required: `manage-assets`. Make sure that the workspace's <a href='https://docs.rocket.chat/docs/file-upload' target='_blank'>file upload settings</a> are configured as required. The allowed file size and type depend on the file upload settings.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |",
      operationId: 'post-api-v1-assets.setAsset',
    },
  })
  .post('/api/v1/assets.unsetAsset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AssetsUnsetAssetHeaders,
    body: ApiModel.postApiV1AssetsUnsetAssetBody,
    response: {
      200: ApiModel.postApiV1AssetsUnsetAssetResponse200,
      400: ApiModel.postApiV1AssetsUnsetAssetResponse400,
      401: ApiModel.postApiV1AssetsUnsetAssetResponse401,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Unset Asset',
      description:
        'Remove an asset by name. Permissions required: `manage-assets` .\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |',
      operationId: 'post-api-v1-assets.unsetAsset',
    },
  })
  .post('/api/v1/custom-sounds.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CustomSoundsDeleteHeaders,
    body: ApiModel.postApiV1CustomSoundsDeleteBody,
    response: {
      200: ApiModel.postApiV1CustomSoundsDeleteResponse200,
      400: ApiModel.postApiV1CustomSoundsDeleteResponse400,
      401: ApiModel.postApiV1CustomSoundsDeleteResponse401,
      403: ApiModel.postApiV1CustomSoundsDeleteResponse403,
    },
    detail: {
      tags: ['Custom Sounds'],
      summary: 'Delete Custom Sound',
      description:
        'Delete a custom sound from the workspace by its `_id`. This also removes the associated audio file from storage. This endpoint replaces the DDP method `deleteCustomSound`, which was removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.delete',
    },
  })
  .get('/api/v1/custom-sounds.getOne', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CustomSoundsGetOneQuery,
    headers: ApiModel.getApiV1CustomSoundsGetOneHeaders,
    response: {
      200: ApiModel.getApiV1CustomSoundsGetOneResponse200,
      400: ApiModel.getApiV1CustomSoundsGetOneResponse400,
      401: ApiModel.getApiV1CustomSoundsGetOneResponse401,
      403: ApiModel.getApiV1CustomSoundsGetOneResponse403,
      404: ApiModel.getApiV1CustomSoundsGetOneResponse404,
    },
    detail: {
      tags: ['Custom Sounds'],
      summary: 'Get Custom Sound',
      description:
        '- Returns one custom sound record for the workspace. You must pass the sound’s `_id` as a query parameter.\n\n- Authentication is required. The response includes the sound’s metadata (`name`, `extension`, `_updatedAt`), not the binary file.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.3.0   | Added       |',
      operationId: 'get-api-v1-custom-sounds.getOne',
    },
  })
