import { Hono } from 'hono'
import {
  getImageHandler,
  getImageJpegHandler,
  getImagePngHandler,
  getImageSvgHandler,
  getImageWebpHandler,
} from '../routes'

export const imageHandler = new Hono()
  .get(
    '/image',
    getImageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/image/jpeg',
    getImageJpegHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/image/png',
    getImagePngHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/image/svg',
    getImageSvgHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/image/webp',
    getImageWebpHandler(async (c) => { throw new Error('Not implemented') }),
  )
