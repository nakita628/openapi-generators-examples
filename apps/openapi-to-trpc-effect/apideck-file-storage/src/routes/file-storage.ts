import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateDriveGroupResponseSchema,
  CreateDriveResponseSchema,
  CreateFileResponseSchema,
  CreateFolderResponseSchema,
  CreateSharedLinkResponseSchema,
  CreateUploadSessionResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  DeleteDriveGroupResponseSchema,
  DeleteDriveResponseSchema,
  DeleteFileResponseSchema,
  DeleteFolderResponseSchema,
  DeleteSharedLinkResponseSchema,
  DeleteUploadSessionResponseSchema,
  DescriptionSchema,
  DriveGroupsFilterSchema,
  DrivesFilterSchema,
  ExpiresAtSchema,
  FileSizeSchema,
  FilesFilterSchema,
  FilesSortSchema,
  GetDriveGroupResponseSchema,
  GetDriveGroupsResponseSchema,
  GetDriveResponseSchema,
  GetDrivesResponseSchema,
  GetFileResponseSchema,
  GetFilesResponseSchema,
  GetFolderResponseSchema,
  GetSharedLinkResponseSchema,
  GetSharedLinksResponseSchema,
  GetUploadSessionResponseSchema,
  IdSchema,
  ParentFolderIdSchema,
  PassThroughQuerySchema,
  SharedLinkTargetSchema,
  UpdateDriveGroupResponseSchema,
  UpdateDriveResponseSchema,
  UpdateFileResponseSchema,
  UpdateFolderResponseSchema,
  UpdateSharedLinkResponseSchema,
  UpdateUploadSessionResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
} from '../components'

const t = initTRPC.create()

export const fileStorageRouter = t.router({
  getFileStorageDriveGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(DriveGroupsFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDriveGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDriveGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(DescriptionSchema),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the drive group',
              jsonSchemaExamples: ['accounting'],
            }),
          ),
          id: IdSchema,
          name: Schema.String.annotate({
            description: 'The name of the drive group',
            jsonSchemaExamples: ['accounting'],
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDriveGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDriveGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDriveGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDriveGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDriveGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDriveGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(DescriptionSchema),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the drive group',
              jsonSchemaExamples: ['accounting'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the drive group',
            jsonSchemaExamples: ['accounting'],
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDriveGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(DrivesFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDrivesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(DescriptionSchema),
          id: IdSchema,
          name: Schema.String.annotate({
            description: 'The name of the drive',
            jsonSchemaExamples: ['Project Resources'],
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDriveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrivesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDriveResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDrivesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDriveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDrivesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(DescriptionSchema),
          name: Schema.String.annotate({
            description: 'The name of the drive',
            jsonSchemaExamples: ['Project Resources'],
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDriveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(FilesFilterSchema),
          sort: Schema.optionalKey(FilesSortSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFilesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          drive_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the drive to filter on',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          query: Schema.String.annotate({
            description: 'The query to search for. May match across multiple fields.',
            jsonSchemaExamples: ['logo jpg'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFilesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of the file.',
              jsonSchemaExamples: ['Renamed PDF Document'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the file.',
              jsonSchemaExamples: ['New Name.pdf'],
            }),
          ),
          parent_folder_id: Schema.optionalKey(ParentFolderIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of the folder.',
              jsonSchemaExamples: ['My Personal Documents'],
            }),
          ),
          drive_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the drive to create the folder in.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          name: Schema.String.annotate({
            description: 'The name of the folder.',
            jsonSchemaExamples: ['Documents'],
          }),
          parent_folder_id: ParentFolderIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFolderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of the folder.',
              jsonSchemaExamples: ['My Personal Documents'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the folder.',
              jsonSchemaExamples: ['Documents'],
            }),
          ),
          parent_folder_id: Schema.optionalKey(ParentFolderIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFoldersIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the folder.',
              jsonSchemaExamples: ['Documents'],
            }),
          ),
          parent_folder_id: ParentFolderIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSharedLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageSharedLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          download_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that can be used to download the file.',
              jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
            }),
          ),
          expires_at: Schema.optionalKey(ExpiresAtSchema),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional password for the shared link.',
              writeOnly: true,
            }),
          ),
          password_protected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicated if the shared link is password protected.',
              readOnly: true,
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['public', 'company']).annotate({
              description: 'The scope of the shared link.',
              jsonSchemaExamples: ['company'],
            }),
          ),
          target: Schema.optionalKey(SharedLinkTargetSchema),
          target_id: Schema.String.annotate({
            description: 'The ID of the file or folder to link.',
            writeOnly: true,
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that can be used to view the file.',
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSharedLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSharedLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageSharedLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSharedLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageSharedLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          download_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that can be used to download the file.',
              jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
            }),
          ),
          expires_at: Schema.optionalKey(ExpiresAtSchema),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional password for the shared link.',
              writeOnly: true,
            }),
          ),
          password_protected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicated if the shared link is password protected.',
              readOnly: true,
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['public', 'company']).annotate({
              description: 'The scope of the shared link.',
              jsonSchemaExamples: ['company'],
            }),
          ),
          target: Schema.optionalKey(SharedLinkTargetSchema),
          target_id: Schema.String.annotate({
            description: 'The ID of the file or folder to link.',
            writeOnly: true,
          }),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL that can be used to view the file.',
              jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSharedLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          drive_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the drive to upload to.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the file.',
            jsonSchemaExamples: ['Documents'],
          }),
          parent_folder_id: ParentFolderIdSchema,
          size: FileSizeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUploadSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageUploadSessionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUploadSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFileStorageUploadSessionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          part_number: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({ jsonSchemaExamples: [0] }),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUploadSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageUploadSessionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUploadSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessionsIdFinish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
