import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListProblemsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListProblemsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
  postXAmzTargetEC2WindowsBarleyServiceListProblemsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
