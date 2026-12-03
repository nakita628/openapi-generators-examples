import { Hono } from 'hono'
import { getSamsungPreviewHandler } from '../routes'

export const samsungPreviewHandler = new Hono().get(
  '/samsung-preview',
  getSamsungPreviewHandler(async (c) => { throw new Error('Not implemented') }),
)
