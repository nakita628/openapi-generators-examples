import { Hono } from 'hono'
import {
  getTaskHandler,
  postTaskHandler,
  getTaskTaskIdHandler,
  getTaskTaskIdDownloadInputFileHandler,
  getTaskTaskIdDownloadResultFileHandler,
  postTaskTaskIdUploadFileHandler,
} from '../routes'

export const taskHandler = new Hono()
  .get(
    '/task',
    getTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task',
    postTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task/:task_id',
    getTaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task/:task_id/download_input_file',
    getTaskTaskIdDownloadInputFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task/:task_id/download_result_file',
    getTaskTaskIdDownloadResultFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task/:task_id/upload_file',
    postTaskTaskIdUploadFileHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
