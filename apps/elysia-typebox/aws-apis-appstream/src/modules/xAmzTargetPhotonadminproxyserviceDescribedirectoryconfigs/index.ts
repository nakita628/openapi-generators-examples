import { Elysia } from 'elysia'
import {
  AccountNameSchema,
  AccountPasswordSchema,
  ArnSchema,
  CertificateBasedAuthPropertiesSchema,
  CertificateBasedAuthStatusSchema,
  DescribeDirectoryConfigsRequestSchema,
  DescribeDirectoryConfigsResultSchema,
  DirectoryConfigSchema,
  DirectoryConfigListSchema,
  DirectoryNameSchema,
  DirectoryNameListSchema,
  IntegerSchema,
  OrganizationalUnitDistinguishedNameSchema,
  OrganizationalUnitDistinguishedNamesListSchema,
  ResourceNotFoundExceptionSchema,
  ServiceAccountCredentialsSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDescribedirectoryconfigsModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDescribedirectoryconfigs = new Elysia()
  .model({
    AccountName: AccountNameSchema,
    AccountPassword: AccountPasswordSchema,
    Arn: ArnSchema,
    CertificateBasedAuthProperties: CertificateBasedAuthPropertiesSchema,
    CertificateBasedAuthStatus: CertificateBasedAuthStatusSchema,
    DescribeDirectoryConfigsRequest: DescribeDirectoryConfigsRequestSchema,
    DescribeDirectoryConfigsResult: DescribeDirectoryConfigsResultSchema,
    DirectoryConfig: DirectoryConfigSchema,
    DirectoryConfigList: DirectoryConfigListSchema,
    DirectoryName: DirectoryNameSchema,
    DirectoryNameList: DirectoryNameListSchema,
    Integer: IntegerSchema,
    OrganizationalUnitDistinguishedName: OrganizationalUnitDistinguishedNameSchema,
    OrganizationalUnitDistinguishedNamesList: OrganizationalUnitDistinguishedNamesListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceAccountCredentials: ServiceAccountCredentialsSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDescribedirectoryconfigsModel.DescribeDirectoryConfigsHeaders,
      body: 'DescribeDirectoryConfigsRequest',
      response: { 200: 'DescribeDirectoryConfigsResult', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a list that describes one or more specified Directory Config objects for AppStream 2.0, if the names for these objects are provided. Otherwise, all Directory Config objects in the account are described. These objects include the configuration information required to join fleets and image builders to Microsoft Active Directory domains. </p> <p>Although the response syntax in this topic includes the account password, this password is not returned in the actual response.</p>',
        operationId: 'DescribeDirectoryConfigs',
      },
    },
  )
