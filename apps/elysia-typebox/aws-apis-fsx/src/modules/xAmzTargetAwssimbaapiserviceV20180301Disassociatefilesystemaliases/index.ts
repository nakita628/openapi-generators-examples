import { Elysia } from 'elysia'
import {
  AliasSchema,
  AliasLifecycleSchema,
  AliasesSchema,
  AlternateDNSNameSchema,
  AlternateDNSNamesSchema,
  BadRequestSchema,
  ClientRequestTokenSchema,
  DisassociateFileSystemAliasesRequestSchema,
  DisassociateFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DisassociatefilesystemaliasesModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Disassociatefilesystemaliases = new Elysia()
  .model({
    Alias: AliasSchema,
    AliasLifecycle: AliasLifecycleSchema,
    Aliases: AliasesSchema,
    AlternateDNSName: AlternateDNSNameSchema,
    AlternateDNSNames: AlternateDNSNamesSchema,
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DisassociateFileSystemAliasesRequest: DisassociateFileSystemAliasesRequestSchema,
    DisassociateFileSystemAliasesResponse: DisassociateFileSystemAliasesResponseSchema,
    FileSystemId: FileSystemIdSchema,
    FileSystemNotFound: FileSystemNotFoundSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwssimbaapiserviceV20180301DisassociatefilesystemaliasesModel.DisassociateFileSystemAliasesHeaders,
      body: 'DisassociateFileSystemAliasesRequest',
      response: {
        200: 'DisassociateFileSystemAliasesResponse',
        480: 'BadRequest',
        481: 'FileSystemNotFound',
        482: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Use this action to disassociate, or remove, one or more Domain Name Service (DNS) aliases from an Amazon FSx for Windows File Server file system. If you attempt to disassociate a DNS alias that is not associated with the file system, Amazon FSx responds with a 400 Bad Request. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a>.</p> <p>The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is disassociating with the file system.</p>',
        operationId: 'DisassociateFileSystemAliases',
      },
    },
  )
