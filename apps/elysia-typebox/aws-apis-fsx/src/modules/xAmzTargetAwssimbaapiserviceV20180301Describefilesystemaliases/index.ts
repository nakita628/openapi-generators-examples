import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasLifecycleSchema,
  AliasesSchema,
  AlternateDNSNameSchema,
  BadRequestSchema,
  ClientRequestTokenSchema,
  DescribeFileSystemAliasesRequestSchema,
  DescribeFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Describefilesystemaliases = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasLifecycle: AliasLifecycleSchema,
    Aliases: AliasesSchema,
    AlternateDNSName: AlternateDNSNameSchema,
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DescribeFileSystemAliasesRequest: DescribeFileSystemAliasesRequestSchema,
    DescribeFileSystemAliasesResponse: DescribeFileSystemAliasesResponseSchema,
    FileSystemId: FileSystemIdSchema,
    FileSystemNotFound: FileSystemNotFoundSchema,
    InternalServerError: InternalServerErrorSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileSystemAliases',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel.DescribeFileSystemAliasesQuery,
      headers:
        XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel.DescribeFileSystemAliasesHeaders,
      body: 'DescribeFileSystemAliasesRequest',
      response: {
        200: 'DescribeFileSystemAliasesResponse',
        480: 'BadRequest',
        481: 'FileSystemNotFound',
        482: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Returns the DNS aliases that are associated with the specified Amazon FSx for Windows File Server file system. A history of all DNS aliases that have been associated with and disassociated from the file system is available in the list of <a>AdministrativeAction</a> provided in the <a>DescribeFileSystems</a> operation response.',
        operationId: 'DescribeFileSystemAliases',
      },
    },
  )
