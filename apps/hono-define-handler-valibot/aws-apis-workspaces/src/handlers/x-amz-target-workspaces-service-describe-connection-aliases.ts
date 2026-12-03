import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeConnectionAliasesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeConnectionAliasesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
  postXAmzTargetWorkspacesServiceDescribeConnectionAliasesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
