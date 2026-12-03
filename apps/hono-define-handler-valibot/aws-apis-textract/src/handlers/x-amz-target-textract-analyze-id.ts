import { Hono } from 'hono'
import { postXAmzTargetTextractAnalyzeIDHandler } from '../routes'

export const xAmzTargetTextractAnalyzeIdHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeID',
  postXAmzTargetTextractAnalyzeIDHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
