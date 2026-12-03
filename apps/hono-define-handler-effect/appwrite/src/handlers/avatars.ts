import { Hono } from 'hono'
import {
  getAvatarsBrowsersCodeHandler,
  getAvatarsCreditCardsCodeHandler,
  getAvatarsFaviconHandler,
  getAvatarsFlagsCodeHandler,
  getAvatarsImageHandler,
  getAvatarsInitialsHandler,
  getAvatarsQrHandler,
} from '../routes'

export const avatarsHandler = new Hono()
  .get(
    '/avatars/browsers/:code',
    getAvatarsBrowsersCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/credit-cards/:code',
    getAvatarsCreditCardsCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/favicon',
    getAvatarsFaviconHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/flags/:code',
    getAvatarsFlagsCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/image',
    getAvatarsImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/initials',
    getAvatarsInitialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/avatars/qr',
    getAvatarsQrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
