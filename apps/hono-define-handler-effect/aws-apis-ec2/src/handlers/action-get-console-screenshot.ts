import { Hono } from 'hono'
import {
  getActionGetConsoleScreenshotHandler,
  postActionGetConsoleScreenshotHandler,
} from '../routes'

export const actionGetConsoleScreenshotHandler = new Hono()
  .get(
    '/#Action=GetConsoleScreenshot',
    getActionGetConsoleScreenshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetConsoleScreenshot',
    postActionGetConsoleScreenshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
