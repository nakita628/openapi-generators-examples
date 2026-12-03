import { Hono } from 'hono'
import { postMarkdownHandler, postMarkdownRawHandler } from '../routes'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    postMarkdownHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/markdown/raw',
    postMarkdownRawHandler(async (c) => { throw new Error('Not implemented') }),
  )
