import { Hono } from 'hono'
import {
  getStyleCustomCssHandler,
  postStyleCustomCssHandler,
  getStyleLogoPngHandler,
  postStyleLogoPngHandler,
} from '../routes'

export const styleHandler = new Hono()
  .get(
    '/style/custom.css',
    getStyleCustomCssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/style/custom.css',
    postStyleCustomCssHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/style/logo.png',
    getStyleLogoPngHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/style/logo.png',
    postStyleLogoPngHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
