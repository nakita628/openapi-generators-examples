import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasLifecycleSchema,
  AliasesSchema,
  AlternateDNSNameSchema,
  AlternateDNSNamesSchema,
  AssociateFileSystemAliasesRequestSchema,
  AssociateFileSystemAliasesResponseSchema,
  BadRequestSchema,
  ClientRequestTokenSchema,
  FileSystemIdSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Associatefilesystemaliases = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasLifecycle: AliasLifecycleSchema,
    Aliases: AliasesSchema,
    AlternateDNSName: AlternateDNSNameSchema,
    AlternateDNSNames: AlternateDNSNamesSchema,
    AssociateFileSystemAliasesRequest: AssociateFileSystemAliasesRequestSchema,
    AssociateFileSystemAliasesResponse: AssociateFileSystemAliasesResponseSchema,
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    FileSystemId: FileSystemIdSchema,
    FileSystemNotFound: FileSystemNotFoundSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.AssociateFileSystemAliases',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel.AssociateFileSystemAliasesHeaders,
      body: 'AssociateFileSystemAliasesRequest',
      response: {
        200: 'AssociateFileSystemAliasesResponse',
        480: 'BadRequest',
        481: 'FileSystemNotFound',
        482: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Use this action to associate one or more Domain Name Server (DNS) aliases with an existing Amazon FSx for Windows File Server file system. A file system can have a maximum of 50 DNS aliases associated with it at any one time. If you try to associate a DNS alias that is already associated with the file system, FSx takes no action on that alias in the request. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a> and <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/walkthrough05-file-system-custom-CNAME.html">Walkthrough 5: Using DNS aliases to access your file system</a>, including additional steps you must take to be able to access your file system using a DNS alias.</p> <p>The system response shows the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system.</p>',
        operationId: 'AssociateFileSystemAliases',
      },
    },
  )
