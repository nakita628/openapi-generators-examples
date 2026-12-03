import { Hono } from 'hono'
import {
  getUsageFilesUsageFileIdProcessingStatusHandler,
  postUsageFilesUploadUrlHandler,
} from '../routes'

export const usageFilesHandler = new Hono()
  .get(
    '/usage_files/:usage-file-id/processing_status',
    getUsageFilesUsageFileIdProcessingStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/usage_files/upload_url',
    postUsageFilesUploadUrlHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
