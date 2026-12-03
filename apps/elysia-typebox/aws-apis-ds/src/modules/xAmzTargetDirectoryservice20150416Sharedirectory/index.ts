import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidTargetExceptionSchema,
  NotesSchema,
  OrganizationsExceptionSchema,
  ServiceExceptionSchema,
  ShareDirectoryRequestSchema,
  ShareDirectoryResultSchema,
  ShareLimitExceededExceptionSchema,
  ShareMethodSchema,
  ShareTargetSchema,
  TargetIdSchema,
  TargetTypeSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416SharedirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Sharedirectory = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientException: ClientExceptionSchema,
    DirectoryAlreadySharedException: DirectoryAlreadySharedExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidTargetException: InvalidTargetExceptionSchema,
    Notes: NotesSchema,
    OrganizationsException: OrganizationsExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ShareDirectoryRequest: ShareDirectoryRequestSchema,
    ShareDirectoryResult: ShareDirectoryResultSchema,
    ShareLimitExceededException: ShareLimitExceededExceptionSchema,
    ShareMethod: ShareMethodSchema,
    ShareTarget: ShareTargetSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.ShareDirectory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416SharedirectoryModel.ShareDirectoryHeaders,
    body: 'ShareDirectoryRequest',
    response: {
      200: 'ShareDirectoryResult',
      480: 'DirectoryAlreadySharedException',
      481: 'EntityDoesNotExistException',
      482: 'InvalidTargetException',
      483: 'InvalidParameterException',
      484: 'ClientException',
      485: 'ShareLimitExceededException',
      486: 'OrganizationsException',
      487: 'AccessDeniedException',
      488: 'UnsupportedOperationException',
      489: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Shares a specified directory (<code>DirectoryId</code>) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region.</p> <p>When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account.</p> <p>The <code>ShareMethod</code> parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (<code>ORGANIZATIONS</code>). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (<code>HANDSHAKE</code>).</p> <p>The <code>ShareNotes</code> parameter is only used when <code>HANDSHAKE</code> is called, which sends a directory sharing request to the directory consumer. </p>',
      operationId: 'ShareDirectory',
    },
  })
