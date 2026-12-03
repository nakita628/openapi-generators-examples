import { Hono } from 'hono'
import { postMarkdownHandler, getMarkdownEmoticonsHandler } from '../routes'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    postMarkdownHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/markdown/emoticons',
    getMarkdownEmoticonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
