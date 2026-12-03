import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  DescribeDirectoryConfigsResultSchema,
  DescribeDirectoryConfigsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
  describeRoute({
    operationId: 'DescribeDirectoryConfigs',
    description:
      '<p>Retrieves a list that describes one or more specified Directory Config objects for AppStream 2.0, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. </p> <p>Although the response syntax in this topic includes the account password, this password is not returned in the actual response.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDirectoryConfigsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeDirectoryConfigs'",
    }),
  ),
  validator('json', DescribeDirectoryConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
