import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeProblemHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeProblemHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
