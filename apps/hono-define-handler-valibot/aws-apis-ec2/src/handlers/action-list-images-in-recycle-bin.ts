import { Hono } from 'hono'
import {
  getActionListImagesInRecycleBinHandler,
  postActionListImagesInRecycleBinHandler,
} from '../routes'

export const actionListImagesInRecycleBinHandler = new Hono()
  .get(
    '/#Action=ListImagesInRecycleBin',
    getActionListImagesInRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListImagesInRecycleBin',
    postActionListImagesInRecycleBinHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
