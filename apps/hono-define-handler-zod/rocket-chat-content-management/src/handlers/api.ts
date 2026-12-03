import { Hono } from 'hono'
import {
  getApiV1EmojiCustomAllHandler,
  postApiV1EmojiCustomCreateHandler,
  postApiV1EmojiCustomDeleteHandler,
  getApiV1EmojiCustomListHandler,
  postApiV1EmojiCustomUpdateHandler,
  getApiV1CustomSoundsListHandler,
  postApiV1CustomSoundsCreateHandler,
  postApiV1CustomSoundsUpdateHandler,
  getApiV1CustomUserStatusListHandler,
  postApiV1CustomUserStatusCreateHandler,
  postApiV1CustomUserStatusUpdateHandler,
  postApiV1CustomUserStatusDeleteHandler,
  postApiV1AssetsSetAssetHandler,
  postApiV1AssetsUnsetAssetHandler,
  postApiV1CustomSoundsDeleteHandler,
  getApiV1CustomSoundsGetOneHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/emoji-custom.all',
    getApiV1EmojiCustomAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emoji-custom.create',
    postApiV1EmojiCustomCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emoji-custom.delete',
    postApiV1EmojiCustomDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/emoji-custom.list',
    getApiV1EmojiCustomListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emoji-custom.update',
    postApiV1EmojiCustomUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/custom-sounds.list',
    getApiV1CustomSoundsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-sounds.create',
    postApiV1CustomSoundsCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-sounds.update',
    postApiV1CustomSoundsUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/custom-user-status.list',
    getApiV1CustomUserStatusListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-user-status.create',
    postApiV1CustomUserStatusCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-user-status.update',
    postApiV1CustomUserStatusUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-user-status.delete',
    postApiV1CustomUserStatusDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/assets.setAsset',
    postApiV1AssetsSetAssetHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/assets.unsetAsset',
    postApiV1AssetsUnsetAssetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/custom-sounds.delete',
    postApiV1CustomSoundsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/custom-sounds.getOne',
    getApiV1CustomSoundsGetOneHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
