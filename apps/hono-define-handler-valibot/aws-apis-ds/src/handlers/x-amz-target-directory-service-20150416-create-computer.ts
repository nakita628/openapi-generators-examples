import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateComputerHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateComputerHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateComputer',
  postXAmzTargetDirectoryService20150416CreateComputerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
