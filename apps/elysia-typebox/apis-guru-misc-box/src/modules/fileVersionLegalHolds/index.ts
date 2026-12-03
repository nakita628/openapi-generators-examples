import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FileSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FileVersionLegalHoldSchema,
  FileVersionLegalHoldsSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  LegalHoldPolicyMiniSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentBaseSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { FileVersionLegalHoldsModel } from './model'

export const fileVersionLegalHolds = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FileVersionLegalHold: FileVersionLegalHoldSchema,
    FileVersionLegalHolds: FileVersionLegalHoldsSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
    LegalHoldPolicyMini: LegalHoldPolicyMiniSchema,
    LegalHoldPolicyAssignment: LegalHoldPolicyAssignmentSchema,
    LegalHoldPolicyAssignmentBase: LegalHoldPolicyAssignmentBaseSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/file_version_legal_holds', ({ query }) => { throw new Error('Not implemented') }, {
    query: FileVersionLegalHoldsModel.get_file_version_legal_holdsQuery,
    response: { 200: 'FileVersionLegalHolds', default: 'ClientError' },
    detail: {
      tags: ['File version legal holds'],
      summary: 'List file version legal holds',
      description:
        'Get a list of file versions on legal hold for a legal hold\nassignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions for this policy ID.\n\nInstead, this API will only return file versions held in the legacy\narchitecture. Two new endpoints will available to request any file versions\nheld in the new architecture.\n\nFor file versions held in the new architecture, the `GET\n/legal_hold_policy_assignments/:id/file_versions_on_hold` API can be used to\nreturn all past file versions available for this policy assignment, and the\n`GET /legal_hold_policy_assignments/:id/files_on_hold` API can be used to\nreturn any current (latest) versions of a file under legal hold.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.\n\nOnce the re-architecture is completed this API will be deprecated.',
      operationId: 'get_file_version_legal_holds',
    },
  })
  .get('/file_version_legal_holds/:file_version_legal_hold_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileVersionLegalHoldsModel.get_file_version_legal_holds_idParams,
    response: { 200: 'FileVersionLegalHold', default: 'ClientError' },
    detail: {
      tags: ['File version legal holds'],
      summary: 'Get file version legal hold',
      description:
        'Retrieves information about the legal hold policies\nassigned to a file version.',
      operationId: 'get_file_version_legal_holds_id',
    },
  })
