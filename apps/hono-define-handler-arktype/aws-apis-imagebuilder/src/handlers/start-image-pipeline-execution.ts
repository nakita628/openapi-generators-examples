import { Hono } from 'hono'
import { putStartImagePipelineExecutionHandler } from '../routes'

export const startImagePipelineExecutionHandler = new Hono().put(
  '/StartImagePipelineExecution',
  putStartImagePipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
