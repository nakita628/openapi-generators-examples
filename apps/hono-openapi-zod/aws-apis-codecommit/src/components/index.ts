import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApprovalRuleTemplateNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'ApprovalRuleTemplateName' })

export type ApprovalRuleTemplateName = z.infer<typeof ApprovalRuleTemplateNameSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/[\w\.-]+/)
  .min(1)
  .max(100)
  .meta({ ref: 'RepositoryName' })

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z.any().meta({ description: 'The name for the approval rule template. ' }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository that you want to associate with the template.',
        }),
    ),
  })
  .meta({ ref: 'AssociateApprovalRuleTemplateWithRepositoryInput' })

export type AssociateApprovalRuleTemplateWithRepositoryInput = z.infer<
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema
>

export const ApprovalRuleTemplateNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleTemplateNameRequiredException' })

export type ApprovalRuleTemplateNameRequiredException = z.infer<
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalRuleTemplateNameException' })

export type InvalidApprovalRuleTemplateNameException = z.infer<
  typeof InvalidApprovalRuleTemplateNameExceptionSchema
>

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleTemplateDoesNotExistException' })

export type ApprovalRuleTemplateDoesNotExistException = z.infer<
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema
>

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumRuleTemplatesAssociatedWithRepositoryException' })

export type MaximumRuleTemplatesAssociatedWithRepositoryException = z.infer<
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema
>

export const RepositoryNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNameRequiredException' })

export type RepositoryNameRequiredException = z.infer<typeof RepositoryNameRequiredExceptionSchema>

export const InvalidRepositoryNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryNameException' })

export type InvalidRepositoryNameException = z.infer<typeof InvalidRepositoryNameExceptionSchema>

export const RepositoryDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryDoesNotExistException' })

export type RepositoryDoesNotExistException = z.infer<typeof RepositoryDoesNotExistExceptionSchema>

export const EncryptionIntegrityChecksFailedExceptionSchema = z
  .any()
  .meta({ ref: 'EncryptionIntegrityChecksFailedException' })

export type EncryptionIntegrityChecksFailedException = z.infer<
  typeof EncryptionIntegrityChecksFailedExceptionSchema
>

export const EncryptionKeyAccessDeniedExceptionSchema = z
  .any()
  .meta({ ref: 'EncryptionKeyAccessDeniedException' })

export type EncryptionKeyAccessDeniedException = z.infer<
  typeof EncryptionKeyAccessDeniedExceptionSchema
>

export const EncryptionKeyDisabledExceptionSchema = z
  .any()
  .meta({ ref: 'EncryptionKeyDisabledException' })

export type EncryptionKeyDisabledException = z.infer<typeof EncryptionKeyDisabledExceptionSchema>

export const EncryptionKeyNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'EncryptionKeyNotFoundException' })

export type EncryptionKeyNotFoundException = z.infer<typeof EncryptionKeyNotFoundExceptionSchema>

export const EncryptionKeyUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'EncryptionKeyUnavailableException' })

export type EncryptionKeyUnavailableException = z.infer<
  typeof EncryptionKeyUnavailableExceptionSchema
>

export const RepositoryNameListSchema = z
  .array(RepositoryNameSchema)
  .meta({ ref: 'RepositoryNameList' })

export type RepositoryNameList = z.infer<typeof RepositoryNameListSchema>

export const ErrorCodeSchema = z.string().meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository where the association was not made.' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'An error code that specifies whether the repository name was not valid or not found.',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'An error message that provides details about why the repository name was not found or not valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  })
  .meta({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesError' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError = z.infer<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = z
  .array(BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema)
  .meta({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList = z.infer<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = z
  .object({
    associatedRepositoryNames: z.intersection(
      RepositoryNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of names of the repositories that have been associated with the template.',
        }),
    ),
    errors: z.intersection(
      BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of any errors that might have occurred while attempting to create the association between the template and the repositories.',
        }),
    ),
  })
  .meta({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesOutput' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput = z.infer<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the template you want to associate with one or more repositories.',
        }),
    ),
    repositoryNames: z.intersection(
      RepositoryNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput = z.infer<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema
>

export const RepositoryNamesRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNamesRequiredException' })

export type RepositoryNamesRequiredException = z.infer<
  typeof RepositoryNamesRequiredExceptionSchema
>

export const MaximumRepositoryNamesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumRepositoryNamesExceededException' })

export type MaximumRepositoryNamesExceededException = z.infer<
  typeof MaximumRepositoryNamesExceededExceptionSchema
>

export const PathSchema = z.string().meta({ ref: 'Path' })

export type Path = z.infer<typeof PathSchema>

export const FileSizeSchema = z.int().meta({ ref: 'FileSize' })

export type FileSize = z.infer<typeof FileSizeSchema>

export const FileSizesSchema = z
  .object({
    source: z
      .intersection(
        FileSizeSchema,
        z
          .any()
          .meta({ description: 'The size of a file in the source of a merge or pull request.' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        FileSizeSchema,
        z
          .any()
          .meta({
            description: 'The size of a file in the destination of a merge or pull request.',
          }),
      )
      .exactOptional(),
    base: z
      .intersection(
        FileSizeSchema,
        z.any().meta({ description: 'The size of a file in the base of a merge or pull request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the size of files in a merge or pull request.' })
  .meta({ ref: 'FileSizes' })

export type FileSizes = z.infer<typeof FileSizesSchema>

export const FileModeTypeEnumSchema = z
  .enum(['EXECUTABLE', 'NORMAL', 'SYMLINK'])
  .meta({ ref: 'FileModeTypeEnum' })

export type FileModeTypeEnum = z.infer<typeof FileModeTypeEnumSchema>

export const FileModesSchema = z
  .object({
    source: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description: 'The file mode of a file in the source of a merge or pull request.',
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description: 'The file mode of a file in the destination of a merge or pull request.',
          }),
      )
      .exactOptional(),
    base: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({ description: 'The file mode of a file in the base of a merge or pull request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about file modes in a merge or pull request.' })
  .meta({ ref: 'FileModes' })

export type FileModes = z.infer<typeof FileModesSchema>

export const ObjectTypeEnumSchema = z
  .enum(['FILE', 'DIRECTORY', 'GIT_LINK', 'SYMBOLIC_LINK'])
  .meta({ ref: 'ObjectTypeEnum' })

export type ObjectTypeEnum = z.infer<typeof ObjectTypeEnumSchema>

export const ObjectTypesSchema = z
  .object({
    source: z
      .intersection(
        ObjectTypeEnumSchema,
        z.any().meta({ description: 'The type of the object in the source branch.' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        ObjectTypeEnumSchema,
        z.any().meta({ description: 'The type of the object in the destination branch.' }),
      )
      .exactOptional(),
    base: z
      .intersection(
        ObjectTypeEnumSchema,
        z.any().meta({ description: 'The type of the object in the base commit of the merge.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the type of an object in a merge operation.' })
  .meta({ ref: 'ObjectTypes' })

export type ObjectTypes = z.infer<typeof ObjectTypesSchema>

export const NumberOfConflictsSchema = z.int().meta({ ref: 'NumberOfConflicts' })

export type NumberOfConflicts = z.infer<typeof NumberOfConflictsSchema>

export const CapitalBooleanSchema = z.boolean().meta({ ref: 'CapitalBoolean' })

export type CapitalBoolean = z.infer<typeof CapitalBooleanSchema>

export const IsBinaryFileSchema = z
  .object({
    source: z
      .intersection(
        CapitalBooleanSchema,
        z
          .any()
          .meta({
            description:
              'The binary or non-binary status of file in the source of a merge or pull request.',
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        CapitalBooleanSchema,
        z
          .any()
          .meta({
            description:
              'The binary or non-binary status of a file in the destination of a merge or pull request.',
          }),
      )
      .exactOptional(),
    base: z
      .intersection(
        CapitalBooleanSchema,
        z
          .any()
          .meta({
            description:
              'The binary or non-binary status of a file in the base of a merge or pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about whether a file is binary or textual in a merge or pull request operation.',
  })
  .meta({ ref: 'IsBinaryFile' })

export type IsBinaryFile = z.infer<typeof IsBinaryFileSchema>

export const IsContentConflictSchema = z.boolean().meta({ ref: 'IsContentConflict' })

export type IsContentConflict = z.infer<typeof IsContentConflictSchema>

export const IsFileModeConflictSchema = z.boolean().meta({ ref: 'IsFileModeConflict' })

export type IsFileModeConflict = z.infer<typeof IsFileModeConflictSchema>

export const IsObjectTypeConflictSchema = z.boolean().meta({ ref: 'IsObjectTypeConflict' })

export type IsObjectTypeConflict = z.infer<typeof IsObjectTypeConflictSchema>

export const ChangeTypeEnumSchema = z.enum(['A', 'M', 'D']).meta({ ref: 'ChangeTypeEnum' })

export type ChangeTypeEnum = z.infer<typeof ChangeTypeEnumSchema>

export const MergeOperationsSchema = z
  .object({
    source: z
      .intersection(
        ChangeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The operation (add, modify, or delete) on a file in the source of a merge or pull request.',
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        ChangeTypeEnumSchema,
        z
          .any()
          .meta({
            description: 'The operation on a file in the destination of a merge or pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the file operation conflicts in a merge operation.' })
  .meta({ ref: 'MergeOperations' })

export type MergeOperations = z.infer<typeof MergeOperationsSchema>

export const ConflictMetadataSchema = z
  .object({
    filePath: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The path of the file that contains conflicts.' }),
      )
      .exactOptional(),
    fileSizes: z
      .intersection(
        FileSizesSchema,
        z
          .any()
          .meta({
            description:
              'The file sizes of the file in the source, destination, and base of the merge.',
          }),
      )
      .exactOptional(),
    fileModes: z
      .intersection(
        FileModesSchema,
        z
          .any()
          .meta({
            description:
              'The file modes of the file in the source, destination, and base of the merge.',
          }),
      )
      .exactOptional(),
    objectTypes: z
      .intersection(
        ObjectTypesSchema,
        z
          .any()
          .meta({
            description: 'Information about any object type conflicts in a merge operation.',
          }),
      )
      .exactOptional(),
    numberOfConflicts: z
      .intersection(
        NumberOfConflictsSchema,
        z
          .any()
          .meta({
            description:
              'The number of conflicts, including both hunk conflicts and metadata conflicts.',
          }),
      )
      .exactOptional(),
    isBinaryFile: z
      .intersection(
        IsBinaryFileSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value (true or false) indicating whether the file is binary or textual in the source, destination, and base of the merge.',
          }),
      )
      .exactOptional(),
    contentConflict: z
      .intersection(
        IsContentConflictSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value indicating whether there are conflicts in the content of a file.',
          }),
      )
      .exactOptional(),
    fileModeConflict: z
      .intersection(
        IsFileModeConflictSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value indicating whether there are conflicts in the file mode of a file.',
          }),
      )
      .exactOptional(),
    objectTypeConflict: z
      .intersection(
        IsObjectTypeConflictSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value (true or false) indicating whether there are conflicts between the branches in the object type of a file, folder, or submodule.',
          }),
      )
      .exactOptional(),
    mergeOperations: z
      .intersection(
        MergeOperationsSchema,
        z
          .any()
          .meta({
            description:
              'Whether an add, modify, or delete operation caused the conflict between the source and destination of the merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the metadata for a conflict in a merge operation.' })
  .meta({ ref: 'ConflictMetadata' })

export type ConflictMetadata = z.infer<typeof ConflictMetadataSchema>

export const IsHunkConflictSchema = z.boolean().meta({ ref: 'IsHunkConflict' })

export type IsHunkConflict = z.infer<typeof IsHunkConflictSchema>

export const LineNumberSchema = z.int().meta({ ref: 'LineNumber' })

export type LineNumber = z.infer<typeof LineNumberSchema>

export const HunkContentSchema = z.string().meta({ ref: 'HunkContent' })

export type HunkContent = z.infer<typeof HunkContentSchema>

export const MergeHunkDetailSchema = z
  .object({
    startLine: z
      .intersection(
        LineNumberSchema,
        z.any().meta({ description: 'The start position of the hunk in the merge result.' }),
      )
      .exactOptional(),
    endLine: z
      .intersection(
        LineNumberSchema,
        z.any().meta({ description: 'The end position of the hunk in the merge result.' }),
      )
      .exactOptional(),
    hunkContent: z
      .intersection(
        HunkContentSchema,
        z
          .any()
          .meta({
            description:
              'The base-64 encoded content of the hunk merged region that might contain a conflict.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
  })
  .meta({ ref: 'MergeHunkDetail' })

export type MergeHunkDetail = z.infer<typeof MergeHunkDetailSchema>

export const MergeHunkSchema = z
  .object({
    isConflict: z
      .intersection(
        IsHunkConflictSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur when the same file or the same lines in a file were modified in both the source and destination of a merge or pull request. Valid values include true, false, and null. True when the hunk represents a conflict and one or more files contains a line conflict. File mode conflicts in a merge do not set this to true.',
          }),
      )
      .exactOptional(),
    source: z
      .intersection(
        MergeHunkDetailSchema,
        z
          .any()
          .meta({
            description:
              'Information about the merge hunk in the source of a merge or pull request.',
          }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        MergeHunkDetailSchema,
        z
          .any()
          .meta({
            description:
              'Information about the merge hunk in the destination of a merge or pull request.',
          }),
      )
      .exactOptional(),
    base: z
      .intersection(
        MergeHunkDetailSchema,
        z
          .any()
          .meta({
            description: 'Information about the merge hunk in the base of a merge or pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about merge hunks in a merge or pull request operation.' })
  .meta({ ref: 'MergeHunk' })

export type MergeHunk = z.infer<typeof MergeHunkSchema>

export const MergeHunksSchema = z.array(MergeHunkSchema).meta({ ref: 'MergeHunks' })

export type MergeHunks = z.infer<typeof MergeHunksSchema>

export const ConflictSchema = z
  .object({
    conflictMetadata: z
      .intersection(
        ConflictMetadataSchema,
        z.any().meta({ description: 'Metadata about a conflict in a merge operation.' }),
      )
      .exactOptional(),
    mergeHunks: z
      .intersection(
        MergeHunksSchema,
        z
          .any()
          .meta({
            description:
              'A list of hunks that contain the differences between files or lines causing the conflict.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about conflicts in a merge operation.' })
  .meta({ ref: 'Conflict' })

export type Conflict = z.infer<typeof ConflictSchema>

export const ConflictsSchema = z.array(ConflictSchema).meta({ ref: 'Conflicts' })

export type Conflicts = z.infer<typeof ConflictsSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ExceptionNameSchema = z.string().meta({ ref: 'ExceptionName' })

export type ExceptionName = z.infer<typeof ExceptionNameSchema>

export const MessageSchema = z.string().meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const BatchDescribeMergeConflictsErrorSchema = z
  .object({
    filePath: z.intersection(PathSchema, z.any().meta({ description: 'The path to the file.' })),
    exceptionName: z.intersection(
      ExceptionNameSchema,
      z.any().meta({ description: 'The name of the exception.' }),
    ),
    message: z.intersection(
      MessageSchema,
      z.any().meta({ description: 'The message provided by the exception.' }),
    ),
  })
  .meta({
    description: 'Returns information about errors in a BatchDescribeMergeConflicts operation.',
  })
  .meta({ ref: 'BatchDescribeMergeConflictsError' })

export type BatchDescribeMergeConflictsError = z.infer<
  typeof BatchDescribeMergeConflictsErrorSchema
>

export const BatchDescribeMergeConflictsErrorsSchema = z
  .array(BatchDescribeMergeConflictsErrorSchema)
  .meta({ ref: 'BatchDescribeMergeConflictsErrors' })

export type BatchDescribeMergeConflictsErrors = z.infer<
  typeof BatchDescribeMergeConflictsErrorsSchema
>

export const ObjectIdSchema = z.string().meta({ ref: 'ObjectId' })

export type ObjectId = z.infer<typeof ObjectIdSchema>

export const BatchDescribeMergeConflictsOutputSchema = z
  .object({
    conflicts: z.intersection(
      ConflictsSchema,
      z
        .any()
        .meta({
          description:
            'A list of conflicts for each file, including the conflict metadata and the hunks of the differences between the files.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
    errors: z
      .intersection(
        BatchDescribeMergeConflictsErrorsSchema,
        z
          .any()
          .meta({
            description:
              'A list of any errors returned while describing the merge conflicts for each file.',
          }),
      )
      .exactOptional(),
    destinationCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        }),
    ),
    sourceCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the source commit specifier that was used in the merge evaluation.',
        }),
    ),
    baseCommitId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The commit ID of the merge base.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDescribeMergeConflictsOutput' })

export type BatchDescribeMergeConflictsOutput = z.infer<
  typeof BatchDescribeMergeConflictsOutputSchema
>

export const CommitNameSchema = z.string().meta({ ref: 'CommitName' })

export type CommitName = z.infer<typeof CommitNameSchema>

export const MergeOptionTypeEnumSchema = z
  .enum(['FAST_FORWARD_MERGE', 'SQUASH_MERGE', 'THREE_WAY_MERGE'])
  .meta({ ref: 'MergeOptionTypeEnum' })

export type MergeOptionTypeEnum = z.infer<typeof MergeOptionTypeEnumSchema>

export const MaxResultsSchema = z.int().meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const FilePathsSchema = z.array(PathSchema).meta({ ref: 'FilePaths' })

export type FilePaths = z.infer<typeof FilePathsSchema>

export const ConflictDetailLevelTypeEnumSchema = z
  .enum(['FILE_LEVEL', 'LINE_LEVEL'])
  .meta({ ref: 'ConflictDetailLevelTypeEnum' })

export type ConflictDetailLevelTypeEnum = z.infer<typeof ConflictDetailLevelTypeEnumSchema>

export const ConflictResolutionStrategyTypeEnumSchema = z
  .enum(['NONE', 'ACCEPT_SOURCE', 'ACCEPT_DESTINATION', 'AUTOMERGE'])
  .meta({ ref: 'ConflictResolutionStrategyTypeEnum' })

export type ConflictResolutionStrategyTypeEnum = z.infer<
  typeof ConflictResolutionStrategyTypeEnumSchema
>

export const BatchDescribeMergeConflictsInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository that contains the merge conflicts you want to review.',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    mergeOption: z.intersection(
      MergeOptionTypeEnumSchema,
      z
        .any()
        .meta({ description: 'The merge option or strategy you want to use to merge the code.' }),
    ),
    maxMergeHunks: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of merge hunks to include in the output.' }),
      )
      .exactOptional(),
    maxConflictFiles: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of files to include in the output.' }),
      )
      .exactOptional(),
    filePaths: z
      .intersection(
        FilePathsSchema,
        z
          .any()
          .meta({
            description:
              'The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.',
          }),
      )
      .exactOptional(),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDescribeMergeConflictsInput' })

export type BatchDescribeMergeConflictsInput = z.infer<
  typeof BatchDescribeMergeConflictsInputSchema
>

export const MergeOptionRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'MergeOptionRequiredException' })

export type MergeOptionRequiredException = z.infer<typeof MergeOptionRequiredExceptionSchema>

export const InvalidMergeOptionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidMergeOptionException' })

export type InvalidMergeOptionException = z.infer<typeof InvalidMergeOptionExceptionSchema>

export const InvalidContinuationTokenExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidContinuationTokenException' })

export type InvalidContinuationTokenException = z.infer<
  typeof InvalidContinuationTokenExceptionSchema
>

export const CommitRequiredExceptionSchema = z.any().meta({ ref: 'CommitRequiredException' })

export type CommitRequiredException = z.infer<typeof CommitRequiredExceptionSchema>

export const CommitDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'CommitDoesNotExistException' })

export type CommitDoesNotExistException = z.infer<typeof CommitDoesNotExistExceptionSchema>

export const InvalidCommitExceptionSchema = z.any().meta({ ref: 'InvalidCommitException' })

export type InvalidCommitException = z.infer<typeof InvalidCommitExceptionSchema>

export const TipsDivergenceExceededExceptionSchema = z
  .any()
  .meta({ ref: 'TipsDivergenceExceededException' })

export type TipsDivergenceExceededException = z.infer<typeof TipsDivergenceExceededExceptionSchema>

export const InvalidMaxConflictFilesExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidMaxConflictFilesException' })

export type InvalidMaxConflictFilesException = z.infer<
  typeof InvalidMaxConflictFilesExceptionSchema
>

export const InvalidMaxMergeHunksExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidMaxMergeHunksException' })

export type InvalidMaxMergeHunksException = z.infer<typeof InvalidMaxMergeHunksExceptionSchema>

export const InvalidConflictDetailLevelExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConflictDetailLevelException' })

export type InvalidConflictDetailLevelException = z.infer<
  typeof InvalidConflictDetailLevelExceptionSchema
>

export const InvalidConflictResolutionStrategyExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConflictResolutionStrategyException' })

export type InvalidConflictResolutionStrategyException = z.infer<
  typeof InvalidConflictResolutionStrategyExceptionSchema
>

export const MaximumFileContentToLoadExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumFileContentToLoadExceededException' })

export type MaximumFileContentToLoadExceededException = z.infer<
  typeof MaximumFileContentToLoadExceededExceptionSchema
>

export const MaximumItemsToCompareExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumItemsToCompareExceededException' })

export type MaximumItemsToCompareExceededException = z.infer<
  typeof MaximumItemsToCompareExceededExceptionSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository where the association with the template was not able to be removed.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'An error code that specifies whether the repository name was not valid or not found.',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'An error message that provides details about why the repository name was either not found or not valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  })
  .meta({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesError' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError = z.infer<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = z
  .array(BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema)
  .meta({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList = z.infer<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = z
  .object({
    disassociatedRepositoryNames: z.intersection(
      RepositoryNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of repository names that have had their association with the template removed.',
        }),
    ),
    errors: z.intersection(
      BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of any errors that might have occurred while attempting to remove the association between the template and the repositories.',
        }),
    ),
  })
  .meta({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput = z.infer<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the template that you want to disassociate from one or more repositories.',
        }),
    ),
    repositoryNames: z.intersection(
      RepositoryNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput = z.infer<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema
>

export const ParentListSchema = z.array(ObjectIdSchema).meta({ ref: 'ParentList' })

export type ParentList = z.infer<typeof ParentListSchema>

export const NameSchema = z.string().meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const EmailSchema = z.string().meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const DateSchema = z.string().meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const UserInfoSchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the user who made the specified commit.' }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description: 'The email address associated with the user who made the commit, if any.',
          }),
      )
      .exactOptional(),
    date: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date when the specified commit was commited, in timestamp format with GMT offset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the user who made a specified commit.' })
  .meta({ ref: 'UserInfo' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AdditionalDataSchema = z.string().meta({ ref: 'AdditionalData' })

export type AdditionalData = z.infer<typeof AdditionalDataSchema>

export const CommitSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The full SHA ID of the specified commit. ' }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'Tree information for the specified commit.' }),
      )
      .exactOptional(),
    parents: z
      .intersection(
        ParentListSchema,
        z
          .any()
          .meta({
            description:
              'A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The commit message associated with the specified commit.' }),
      )
      .exactOptional(),
    author: z
      .intersection(
        UserInfoSchema,
        z
          .any()
          .meta({
            description:
              'Information about the author of the specified commit. Information includes the date in timestamp format with GMT offset, the name of the author, and the email address for the author, as configured in Git.',
          }),
      )
      .exactOptional(),
    committer: z
      .intersection(
        UserInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the person who committed the specified commit, also known as the committer. Information includes the date in timestamp format with GMT offset, the name of the committer, and the email address for the committer, as configured in Git.</p> <p>For more information about the difference between an author and a committer in Git, see <a href="http://git-scm.com/book/ch2-3.html">Viewing the Commit History</a> in Pro Git by Scott Chacon and Ben Straub.</p>',
          }),
      )
      .exactOptional(),
    additionalData: z
      .intersection(
        AdditionalDataSchema,
        z.any().meta({ description: 'Any other data associated with the specified commit.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a specific commit.' })
  .meta({ ref: 'Commit' })

export type Commit = z.infer<typeof CommitSchema>

export const CommitObjectsListSchema = z.array(CommitSchema).meta({ ref: 'CommitObjectsList' })

export type CommitObjectsList = z.infer<typeof CommitObjectsListSchema>

export const BatchGetCommitsErrorSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description: 'A commit ID that either could not be found or was not in a valid format.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'An error code that specifies whether the commit ID was not valid or not found.',
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'An error message that provides detail about why the commit ID either was not found or was not valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about errors in a BatchGetCommits operation.' })
  .meta({ ref: 'BatchGetCommitsError' })

export type BatchGetCommitsError = z.infer<typeof BatchGetCommitsErrorSchema>

export const BatchGetCommitsErrorsListSchema = z
  .array(BatchGetCommitsErrorSchema)
  .meta({ ref: 'BatchGetCommitsErrorsList' })

export type BatchGetCommitsErrorsList = z.infer<typeof BatchGetCommitsErrorsListSchema>

export const BatchGetCommitsOutputSchema = z
  .object({
    commits: z
      .intersection(
        CommitObjectsListSchema,
        z
          .any()
          .meta({
            description:
              'An array of commit data type objects, each of which contains information about a specified commit.',
          }),
      )
      .exactOptional(),
    errors: z
      .intersection(
        BatchGetCommitsErrorsListSchema,
        z
          .any()
          .meta({
            description:
              'Returns any commit IDs for which information could not be found. For example, if one of the commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the ID returns an error object with more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchGetCommitsOutput' })

export type BatchGetCommitsOutput = z.infer<typeof BatchGetCommitsOutputSchema>

export const CommitIdsInputListSchema = z.array(ObjectIdSchema).meta({ ref: 'CommitIdsInputList' })

export type CommitIdsInputList = z.infer<typeof CommitIdsInputListSchema>

export const BatchGetCommitsInputSchema = z
  .object({
    commitIds: z.intersection(
      CommitIdsInputListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the commits.' }),
    ),
  })
  .meta({ ref: 'BatchGetCommitsInput' })

export type BatchGetCommitsInput = z.infer<typeof BatchGetCommitsInputSchema>

export const CommitIdsListRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'CommitIdsListRequiredException' })

export type CommitIdsListRequiredException = z.infer<typeof CommitIdsListRequiredExceptionSchema>

export const CommitIdsLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'CommitIdsLimitExceededException' })

export type CommitIdsLimitExceededException = z.infer<typeof CommitIdsLimitExceededExceptionSchema>

export const AccountIdSchema = z.string().meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const RepositoryIdSchema = z.string().meta({ ref: 'RepositoryId' })

export type RepositoryId = z.infer<typeof RepositoryIdSchema>

export const RepositoryDescriptionSchema = z
  .string()
  .max(1000)
  .meta({ ref: 'RepositoryDescription' })

export type RepositoryDescription = z.infer<typeof RepositoryDescriptionSchema>

export const BranchNameSchema = z.string().min(1).max(256).meta({ ref: 'BranchName' })

export type BranchName = z.infer<typeof BranchNameSchema>

export const LastModifiedDateSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastModifiedDate' })

export type LastModifiedDate = z.infer<typeof LastModifiedDateSchema>

export const CreationDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationDate' })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const CloneUrlHttpSchema = z.string().meta({ ref: 'CloneUrlHttp' })

export type CloneUrlHttp = z.infer<typeof CloneUrlHttpSchema>

export const CloneUrlSshSchema = z.string().meta({ ref: 'CloneUrlSsh' })

export type CloneUrlSsh = z.infer<typeof CloneUrlSshSchema>

export const ArnSchema = z.string().meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const RepositoryMetadataSchema = z
  .object({
    accountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID of the AWS account associated with the repository.' }),
      )
      .exactOptional(),
    repositoryId: z
      .intersection(RepositoryIdSchema, z.any().meta({ description: 'The ID of the repository.' }))
      .exactOptional(),
    repositoryName: z
      .intersection(RepositoryNameSchema, z.any().meta({ description: "The repository's name." }))
      .exactOptional(),
    repositoryDescription: z
      .intersection(
        RepositoryDescriptionSchema,
        z.any().meta({ description: 'A comment or description about the repository.' }),
      )
      .exactOptional(),
    defaultBranch: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: "The repository's default branch name." }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        LastModifiedDateSchema,
        z
          .any()
          .meta({
            description: 'The date and time the repository was last modified, in timestamp format.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({
            description: 'The date and time the repository was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    cloneUrlHttp: z
      .intersection(
        CloneUrlHttpSchema,
        z.any().meta({ description: 'The URL to use for cloning the repository over HTTPS.' }),
      )
      .exactOptional(),
    cloneUrlSsh: z
      .intersection(
        CloneUrlSshSchema,
        z.any().meta({ description: 'The URL to use for cloning the repository over SSH.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a repository.' })
  .meta({ ref: 'RepositoryMetadata' })

export type RepositoryMetadata = z.infer<typeof RepositoryMetadataSchema>

export const RepositoryMetadataListSchema = z
  .array(RepositoryMetadataSchema)
  .meta({ ref: 'RepositoryMetadataList' })

export type RepositoryMetadataList = z.infer<typeof RepositoryMetadataListSchema>

export const RepositoryNotFoundListSchema = z
  .array(RepositoryNameSchema)
  .meta({ ref: 'RepositoryNotFoundList' })

export type RepositoryNotFoundList = z.infer<typeof RepositoryNotFoundListSchema>

export const BatchGetRepositoriesOutputSchema = z
  .object({
    repositories: z
      .intersection(
        RepositoryMetadataListSchema,
        z
          .any()
          .meta({
            description: 'A list of repositories returned by the batch get repositories operation.',
          }),
      )
      .exactOptional(),
    repositoriesNotFound: z
      .intersection(
        RepositoryNotFoundListSchema,
        z
          .any()
          .meta({
            description:
              'Returns a list of repository names for which information could not be found.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a batch get repositories operation.' })
  .meta({ ref: 'BatchGetRepositoriesOutput' })

export type BatchGetRepositoriesOutput = z.infer<typeof BatchGetRepositoriesOutputSchema>

export const BatchGetRepositoriesInputSchema = z
  .object({
    repositoryNames: z.intersection(
      RepositoryNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a batch get repositories operation.' })
  .meta({ ref: 'BatchGetRepositoriesInput' })

export type BatchGetRepositoriesInput = z.infer<typeof BatchGetRepositoriesInputSchema>

export const ApprovalRuleTemplateIdSchema = z.string().meta({ ref: 'ApprovalRuleTemplateId' })

export type ApprovalRuleTemplateId = z.infer<typeof ApprovalRuleTemplateIdSchema>

export const ApprovalRuleTemplateDescriptionSchema = z
  .string()
  .min(0)
  .max(1000)
  .meta({ ref: 'ApprovalRuleTemplateDescription' })

export type ApprovalRuleTemplateDescription = z.infer<typeof ApprovalRuleTemplateDescriptionSchema>

export const ApprovalRuleTemplateContentSchema = z
  .string()
  .min(1)
  .max(3000)
  .meta({ ref: 'ApprovalRuleTemplateContent' })

export type ApprovalRuleTemplateContent = z.infer<typeof ApprovalRuleTemplateContentSchema>

export const RuleContentSha256Schema = z.string().meta({ ref: 'RuleContentSha256' })

export type RuleContentSha256 = z.infer<typeof RuleContentSha256Schema>

export const ApprovalRuleTemplateSchema = z
  .object({
    approvalRuleTemplateId: z
      .intersection(
        ApprovalRuleTemplateIdSchema,
        z.any().meta({ description: 'The system-generated ID of the approval rule template.' }),
      )
      .exactOptional(),
    approvalRuleTemplateName: z
      .intersection(
        ApprovalRuleTemplateNameSchema,
        z.any().meta({ description: 'The name of the approval rule template.' }),
      )
      .exactOptional(),
    approvalRuleTemplateDescription: z
      .intersection(
        ApprovalRuleTemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the approval rule template.' }),
      )
      .exactOptional(),
    approvalRuleTemplateContent: z
      .intersection(
        ApprovalRuleTemplateContentSchema,
        z.any().meta({ description: 'The content of the approval rule template.' }),
      )
      .exactOptional(),
    ruleContentSha256: z
      .intersection(
        RuleContentSha256Schema,
        z
          .any()
          .meta({
            description:
              'The SHA-256 hash signature for the content of the approval rule template.',
          }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        LastModifiedDateSchema,
        z
          .any()
          .meta({
            description:
              'The date the approval rule template was most recently changed, in timestamp format.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({
            description: 'The date the approval rule template was created, in timestamp format.',
          }),
      )
      .exactOptional(),
    lastModifiedUser: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about an approval rule template.' })
  .meta({ ref: 'ApprovalRuleTemplate' })

export type ApprovalRuleTemplate = z.infer<typeof ApprovalRuleTemplateSchema>

export const CreateApprovalRuleTemplateOutputSchema = z
  .object({
    approvalRuleTemplate: z.intersection(
      ApprovalRuleTemplateSchema,
      z
        .any()
        .meta({ description: 'The content and structure of the created approval rule template.' }),
    ),
  })
  .meta({ ref: 'CreateApprovalRuleTemplateOutput' })

export type CreateApprovalRuleTemplateOutput = z.infer<
  typeof CreateApprovalRuleTemplateOutputSchema
>

export const CreateApprovalRuleTemplateInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.',
        }),
    ),
    approvalRuleTemplateContent: z.intersection(
      ApprovalRuleTemplateContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        }),
    ),
    approvalRuleTemplateDescription: z
      .intersection(
        ApprovalRuleTemplateDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateApprovalRuleTemplateInput' })

export type CreateApprovalRuleTemplateInput = z.infer<typeof CreateApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleTemplateNameAlreadyExistsException' })

export type ApprovalRuleTemplateNameAlreadyExistsException = z.infer<
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleTemplateContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleTemplateContentRequiredException' })

export type ApprovalRuleTemplateContentRequiredException = z.infer<
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateContentExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalRuleTemplateContentException' })

export type InvalidApprovalRuleTemplateContentException = z.infer<
  typeof InvalidApprovalRuleTemplateContentExceptionSchema
>

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalRuleTemplateDescriptionException' })

export type InvalidApprovalRuleTemplateDescriptionException = z.infer<
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema
>

export const NumberOfRuleTemplatesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'NumberOfRuleTemplatesExceededException' })

export type NumberOfRuleTemplatesExceededException = z.infer<
  typeof NumberOfRuleTemplatesExceededExceptionSchema
>

export const CommitIdSchema = z.string().meta({ ref: 'CommitId' })

export type CommitId = z.infer<typeof CommitIdSchema>

export const CreateBranchInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository in which you want to create the new branch.',
        }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: 'The name of the new branch to create.' }),
    ),
    commitId: z.intersection(
      CommitIdSchema,
      z.any().meta({ description: 'The ID of the commit to point the new branch to.' }),
    ),
  })
  .meta({ description: 'Represents the input of a create branch operation.' })
  .meta({ ref: 'CreateBranchInput' })

export type CreateBranchInput = z.infer<typeof CreateBranchInputSchema>

export const BranchNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'BranchNameRequiredException' })

export type BranchNameRequiredException = z.infer<typeof BranchNameRequiredExceptionSchema>

export const BranchNameExistsExceptionSchema = z.any().meta({ ref: 'BranchNameExistsException' })

export type BranchNameExistsException = z.infer<typeof BranchNameExistsExceptionSchema>

export const InvalidBranchNameExceptionSchema = z.any().meta({ ref: 'InvalidBranchNameException' })

export type InvalidBranchNameException = z.infer<typeof InvalidBranchNameExceptionSchema>

export const CommitIdRequiredExceptionSchema = z.any().meta({ ref: 'CommitIdRequiredException' })

export type CommitIdRequiredException = z.infer<typeof CommitIdRequiredExceptionSchema>

export const InvalidCommitIdExceptionSchema = z.any().meta({ ref: 'InvalidCommitIdException' })

export type InvalidCommitIdException = z.infer<typeof InvalidCommitIdExceptionSchema>

export const FileMetadataSchema = z
  .object({
    absolutePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The full path to the file to be added or updated, including the name of the file.',
          }),
      )
      .exactOptional(),
    blobId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The blob ID that contains the file information.' }),
      )
      .exactOptional(),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A file to be added, updated, or deleted as part of a commit.' })
  .meta({ ref: 'FileMetadata' })

export type FileMetadata = z.infer<typeof FileMetadataSchema>

export const FilesMetadataSchema = z.array(FileMetadataSchema).meta({ ref: 'FilesMetadata' })

export type FilesMetadata = z.infer<typeof FilesMetadataSchema>

export const CreateCommitOutputSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit that contains your committed file changes.',
          }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full SHA-1 pointer of the tree information for the commit that contains the commited file changes.',
          }),
      )
      .exactOptional(),
    filesAdded: z
      .intersection(
        FilesMetadataSchema,
        z.any().meta({ description: 'The files added as part of the committed file changes.' }),
      )
      .exactOptional(),
    filesUpdated: z
      .intersection(
        FilesMetadataSchema,
        z.any().meta({ description: 'The files updated as part of the commited file changes.' }),
      )
      .exactOptional(),
    filesDeleted: z
      .intersection(
        FilesMetadataSchema,
        z.any().meta({ description: 'The files deleted as part of the committed file changes.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateCommitOutput' })

export type CreateCommitOutput = z.infer<typeof CreateCommitOutputSchema>

export const KeepEmptyFoldersSchema = z.boolean().meta({ ref: 'KeepEmptyFolders' })

export type KeepEmptyFolders = z.infer<typeof KeepEmptyFoldersSchema>

export const FileContentSchema = z.string().max(6291456).meta({ ref: 'FileContent' })

export type FileContent = z.infer<typeof FileContentSchema>

export const IsMoveSchema = z.boolean().meta({ ref: 'IsMove' })

export type IsMove = z.infer<typeof IsMoveSchema>

export const SourceFileSpecifierSchema = z
  .object({
    filePath: z.intersection(
      PathSchema,
      z.any().meta({ description: 'The full path to the file, including the name of the file.' }),
    ),
    isMove: z
      .intersection(
        IsMoveSchema,
        z.any().meta({ description: 'Whether to remove the source file from the parent commit.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a source file that is part of changes made in a commit.',
  })
  .meta({ ref: 'SourceFileSpecifier' })

export type SourceFileSpecifier = z.infer<typeof SourceFileSpecifierSchema>

export const PutFileEntrySchema = z
  .object({
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The full path to the file in the repository, including the name of the file.',
        }),
    ),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          }),
      )
      .exactOptional(),
    fileContent: z
      .intersection(
        FileContentSchema,
        z
          .any()
          .meta({ description: 'The content of the file, if a source file is not specified.' }),
      )
      .exactOptional(),
    sourceFile: z
      .intersection(
        SourceFileSpecifierSchema,
        z
          .any()
          .meta({
            description:
              'The name and full path of the file that contains the changes you want to make as part of the commit, if you are not providing the file content directly.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a file added or updated as part of a commit.' })
  .meta({ ref: 'PutFileEntry' })

export type PutFileEntry = z.infer<typeof PutFileEntrySchema>

export const PutFileEntriesSchema = z.array(PutFileEntrySchema).meta({ ref: 'PutFileEntries' })

export type PutFileEntries = z.infer<typeof PutFileEntriesSchema>

export const DeleteFileEntrySchema = z
  .object({
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description: 'The full path of the file to be deleted, including the name of the file.',
        }),
    ),
  })
  .meta({ description: 'A file that is deleted as part of a commit.' })
  .meta({ ref: 'DeleteFileEntry' })

export type DeleteFileEntry = z.infer<typeof DeleteFileEntrySchema>

export const DeleteFileEntriesSchema = z
  .array(DeleteFileEntrySchema)
  .meta({ ref: 'DeleteFileEntries' })

export type DeleteFileEntries = z.infer<typeof DeleteFileEntriesSchema>

export const SetFileModeEntrySchema = z
  .object({
    filePath: z.intersection(
      PathSchema,
      z.any().meta({ description: 'The full path to the file, including the name of the file.' }),
    ),
    fileMode: z.intersection(
      FileModeTypeEnumSchema,
      z.any().meta({ description: 'The file mode for the file.' }),
    ),
  })
  .meta({ description: 'Information about the file mode changes.' })
  .meta({ ref: 'SetFileModeEntry' })

export type SetFileModeEntry = z.infer<typeof SetFileModeEntrySchema>

export const SetFileModeEntriesSchema = z
  .array(SetFileModeEntrySchema)
  .meta({ ref: 'SetFileModeEntries' })

export type SetFileModeEntries = z.infer<typeof SetFileModeEntriesSchema>

export const CreateCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository where you create the commit.' }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: 'The name of the branch where you create the commit.' }),
    ),
    parentCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z.any().meta({ description: 'The email address of the person who created the commit.' }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
          }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    putFiles: z
      .intersection(
        PutFileEntriesSchema,
        z.any().meta({ description: 'The files to add or update in this commit.' }),
      )
      .exactOptional(),
    deleteFiles: z
      .intersection(
        DeleteFileEntriesSchema,
        z
          .any()
          .meta({
            description:
              'The files to delete in this commit. These files still exist in earlier commits.',
          }),
      )
      .exactOptional(),
    setFileModes: z
      .intersection(
        SetFileModeEntriesSchema,
        z.any().meta({ description: 'The file modes to update for files in this commit.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateCommitInput' })

export type CreateCommitInput = z.infer<typeof CreateCommitInputSchema>

export const ParentCommitIdRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ParentCommitIdRequiredException' })

export type ParentCommitIdRequiredException = z.infer<typeof ParentCommitIdRequiredExceptionSchema>

export const InvalidParentCommitIdExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParentCommitIdException' })

export type InvalidParentCommitIdException = z.infer<typeof InvalidParentCommitIdExceptionSchema>

export const ParentCommitDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'ParentCommitDoesNotExistException' })

export type ParentCommitDoesNotExistException = z.infer<
  typeof ParentCommitDoesNotExistExceptionSchema
>

export const ParentCommitIdOutdatedExceptionSchema = z
  .any()
  .meta({ ref: 'ParentCommitIdOutdatedException' })

export type ParentCommitIdOutdatedException = z.infer<typeof ParentCommitIdOutdatedExceptionSchema>

export const BranchDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'BranchDoesNotExistException' })

export type BranchDoesNotExistException = z.infer<typeof BranchDoesNotExistExceptionSchema>

export const BranchNameIsTagNameExceptionSchema = z
  .any()
  .meta({ ref: 'BranchNameIsTagNameException' })

export type BranchNameIsTagNameException = z.infer<typeof BranchNameIsTagNameExceptionSchema>

export const FileEntryRequiredExceptionSchema = z.any().meta({ ref: 'FileEntryRequiredException' })

export type FileEntryRequiredException = z.infer<typeof FileEntryRequiredExceptionSchema>

export const MaximumFileEntriesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumFileEntriesExceededException' })

export type MaximumFileEntriesExceededException = z.infer<
  typeof MaximumFileEntriesExceededExceptionSchema
>

export const PutFileEntryConflictExceptionSchema = z
  .any()
  .meta({ ref: 'PutFileEntryConflictException' })

export type PutFileEntryConflictException = z.infer<typeof PutFileEntryConflictExceptionSchema>

export const SourceFileOrContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'SourceFileOrContentRequiredException' })

export type SourceFileOrContentRequiredException = z.infer<
  typeof SourceFileOrContentRequiredExceptionSchema
>

export const FileContentAndSourceFileSpecifiedExceptionSchema = z
  .any()
  .meta({ ref: 'FileContentAndSourceFileSpecifiedException' })

export type FileContentAndSourceFileSpecifiedException = z.infer<
  typeof FileContentAndSourceFileSpecifiedExceptionSchema
>

export const PathRequiredExceptionSchema = z.any().meta({ ref: 'PathRequiredException' })

export type PathRequiredException = z.infer<typeof PathRequiredExceptionSchema>

export const InvalidPathExceptionSchema = z.any().meta({ ref: 'InvalidPathException' })

export type InvalidPathException = z.infer<typeof InvalidPathExceptionSchema>

export const SamePathRequestExceptionSchema = z.any().meta({ ref: 'SamePathRequestException' })

export type SamePathRequestException = z.infer<typeof SamePathRequestExceptionSchema>

export const FileDoesNotExistExceptionSchema = z.any().meta({ ref: 'FileDoesNotExistException' })

export type FileDoesNotExistException = z.infer<typeof FileDoesNotExistExceptionSchema>

export const FileContentSizeLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'FileContentSizeLimitExceededException' })

export type FileContentSizeLimitExceededException = z.infer<
  typeof FileContentSizeLimitExceededExceptionSchema
>

export const FolderContentSizeLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'FolderContentSizeLimitExceededException' })

export type FolderContentSizeLimitExceededException = z.infer<
  typeof FolderContentSizeLimitExceededExceptionSchema
>

export const InvalidDeletionParameterExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidDeletionParameterException' })

export type InvalidDeletionParameterException = z.infer<
  typeof InvalidDeletionParameterExceptionSchema
>

export const RestrictedSourceFileExceptionSchema = z
  .any()
  .meta({ ref: 'RestrictedSourceFileException' })

export type RestrictedSourceFileException = z.infer<typeof RestrictedSourceFileExceptionSchema>

export const FileModeRequiredExceptionSchema = z.any().meta({ ref: 'FileModeRequiredException' })

export type FileModeRequiredException = z.infer<typeof FileModeRequiredExceptionSchema>

export const InvalidFileModeExceptionSchema = z.any().meta({ ref: 'InvalidFileModeException' })

export type InvalidFileModeException = z.infer<typeof InvalidFileModeExceptionSchema>

export const NameLengthExceededExceptionSchema = z
  .any()
  .meta({ ref: 'NameLengthExceededException' })

export type NameLengthExceededException = z.infer<typeof NameLengthExceededExceptionSchema>

export const InvalidEmailExceptionSchema = z.any().meta({ ref: 'InvalidEmailException' })

export type InvalidEmailException = z.infer<typeof InvalidEmailExceptionSchema>

export const CommitMessageLengthExceededExceptionSchema = z
  .any()
  .meta({ ref: 'CommitMessageLengthExceededException' })

export type CommitMessageLengthExceededException = z.infer<
  typeof CommitMessageLengthExceededExceptionSchema
>

export const NoChangeExceptionSchema = z.any().meta({ ref: 'NoChangeException' })

export type NoChangeException = z.infer<typeof NoChangeExceptionSchema>

export const FileNameConflictsWithDirectoryNameExceptionSchema = z
  .any()
  .meta({ ref: 'FileNameConflictsWithDirectoryNameException' })

export type FileNameConflictsWithDirectoryNameException = z.infer<
  typeof FileNameConflictsWithDirectoryNameExceptionSchema
>

export const DirectoryNameConflictsWithFileNameExceptionSchema = z
  .any()
  .meta({ ref: 'DirectoryNameConflictsWithFileNameException' })

export type DirectoryNameConflictsWithFileNameException = z.infer<
  typeof DirectoryNameConflictsWithFileNameExceptionSchema
>

export const FilePathConflictsWithSubmodulePathExceptionSchema = z
  .any()
  .meta({ ref: 'FilePathConflictsWithSubmodulePathException' })

export type FilePathConflictsWithSubmodulePathException = z.infer<
  typeof FilePathConflictsWithSubmodulePathExceptionSchema
>

export const PullRequestIdSchema = z.string().meta({ ref: 'PullRequestId' })

export type PullRequestId = z.infer<typeof PullRequestIdSchema>

export const TitleSchema = z.string().max(150).meta({ ref: 'Title' })

export type Title = z.infer<typeof TitleSchema>

export const DescriptionSchema = z.string().max(10240).meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const PullRequestStatusEnumSchema = z
  .enum(['OPEN', 'CLOSED'])
  .meta({ ref: 'PullRequestStatusEnum' })

export type PullRequestStatusEnum = z.infer<typeof PullRequestStatusEnumSchema>

export const ReferenceNameSchema = z.string().meta({ ref: 'ReferenceName' })

export type ReferenceName = z.infer<typeof ReferenceNameSchema>

export const IsMergedSchema = z.boolean().meta({ ref: 'IsMerged' })

export type IsMerged = z.infer<typeof IsMergedSchema>

export const MergeMetadataSchema = z
  .object({
    isMerged: z
      .intersection(
        IsMergedSchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the merge has been made.' }),
      )
      .exactOptional(),
    mergedBy: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who merged the branches.',
          }),
      )
      .exactOptional(),
    mergeCommitId: z
      .intersection(
        CommitIdSchema,
        z.any().meta({ description: 'The commit ID for the merge commit, if any.' }),
      )
      .exactOptional(),
    mergeOption: z
      .intersection(
        MergeOptionTypeEnumSchema,
        z.any().meta({ description: 'The merge strategy used in the merge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
  })
  .meta({ ref: 'MergeMetadata' })

export type MergeMetadata = z.infer<typeof MergeMetadataSchema>

export const PullRequestTargetSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository that contains the pull request source and destination branches.',
          }),
      )
      .exactOptional(),
    sourceReference: z
      .intersection(
        ReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
          }),
      )
      .exactOptional(),
    destinationReference: z
      .intersection(
        ReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The branch of the repository where the pull request changes are merged. Also known as the destination branch. ',
          }),
      )
      .exactOptional(),
    destinationCommit: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID that is the tip of the destination branch. This is the commit where the pull request was or will be merged.',
          }),
      )
      .exactOptional(),
    sourceCommit: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the tip of the source branch used to create the pull request. If the pull request branch is updated by a push while the pull request is open, the commit ID changes to reflect the new tip of the branch.',
          }),
      )
      .exactOptional(),
    mergeBase: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          }),
      )
      .exactOptional(),
    mergeMetadata: z
      .intersection(
        MergeMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Returns metadata about the state of the merge, including whether the merge has been made.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a pull request target.' })
  .meta({ ref: 'PullRequestTarget' })

export type PullRequestTarget = z.infer<typeof PullRequestTargetSchema>

export const PullRequestTargetListSchema = z
  .array(PullRequestTargetSchema)
  .meta({ ref: 'PullRequestTargetList' })

export type PullRequestTargetList = z.infer<typeof PullRequestTargetListSchema>

export const ClientRequestTokenSchema = z.string().meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const RevisionIdSchema = z.string().meta({ ref: 'RevisionId' })

export type RevisionId = z.infer<typeof RevisionIdSchema>

export const ApprovalRuleIdSchema = z.string().meta({ ref: 'ApprovalRuleId' })

export type ApprovalRuleId = z.infer<typeof ApprovalRuleIdSchema>

export const ApprovalRuleNameSchema = z.string().min(1).max(100).meta({ ref: 'ApprovalRuleName' })

export type ApprovalRuleName = z.infer<typeof ApprovalRuleNameSchema>

export const ApprovalRuleContentSchema = z
  .string()
  .min(1)
  .max(3000)
  .meta({ ref: 'ApprovalRuleContent' })

export type ApprovalRuleContent = z.infer<typeof ApprovalRuleContentSchema>

export const OriginApprovalRuleTemplateSchema = z
  .object({
    approvalRuleTemplateId: z
      .intersection(
        ApprovalRuleTemplateIdSchema,
        z.any().meta({ description: 'The ID of the template that created the approval rule.' }),
      )
      .exactOptional(),
    approvalRuleTemplateName: z
      .intersection(
        ApprovalRuleTemplateNameSchema,
        z.any().meta({ description: 'The name of the template that created the approval rule.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about the template that created the approval rule for a pull request.',
  })
  .meta({ ref: 'OriginApprovalRuleTemplate' })

export type OriginApprovalRuleTemplate = z.infer<typeof OriginApprovalRuleTemplateSchema>

export const ApprovalRuleSchema = z
  .object({
    approvalRuleId: z
      .intersection(
        ApprovalRuleIdSchema,
        z.any().meta({ description: 'The system-generated ID of the approval rule.' }),
      )
      .exactOptional(),
    approvalRuleName: z
      .intersection(
        ApprovalRuleNameSchema,
        z.any().meta({ description: 'The name of the approval rule.' }),
      )
      .exactOptional(),
    approvalRuleContent: z
      .intersection(
        ApprovalRuleContentSchema,
        z.any().meta({ description: 'The content of the approval rule.' }),
      )
      .exactOptional(),
    ruleContentSha256: z
      .intersection(
        RuleContentSha256Schema,
        z
          .any()
          .meta({
            description: 'The SHA-256 hash signature for the content of the approval rule.',
          }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        LastModifiedDateSchema,
        z
          .any()
          .meta({
            description:
              'The date the approval rule was most recently changed, in timestamp format.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({ description: 'The date the approval rule was created, in timestamp format.' }),
      )
      .exactOptional(),
    lastModifiedUser: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule.',
          }),
      )
      .exactOptional(),
    originApprovalRuleTemplate: z
      .intersection(
        OriginApprovalRuleTemplateSchema,
        z.any().meta({ description: 'The approval rule template used to create the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about an approval rule.' })
  .meta({ ref: 'ApprovalRule' })

export type ApprovalRule = z.infer<typeof ApprovalRuleSchema>

export const ApprovalRulesListSchema = z
  .array(ApprovalRuleSchema)
  .meta({ ref: 'ApprovalRulesList' })

export type ApprovalRulesList = z.infer<typeof ApprovalRulesListSchema>

export const PullRequestSchema = z
  .object({
    pullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The system-generated ID of the pull request. ' }),
      )
      .exactOptional(),
    title: z
      .intersection(
        TitleSchema,
        z
          .any()
          .meta({
            description:
              'The user-defined title of the pull request. This title is displayed in the list of pull requests to other repository users.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The user-defined description of the pull request. This description can be used to clarify what should be reviewed and other details of the request.',
          }),
      )
      .exactOptional(),
    lastActivityDate: z
      .intersection(
        LastModifiedDateSchema,
        z
          .any()
          .meta({
            description:
              'The day and time of the last user or system activity on the pull request, in timestamp format.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the pull request was originally created, in timestamp format.',
          }),
      )
      .exactOptional(),
    pullRequestStatus: z
      .intersection(
        PullRequestStatusEnumSchema,
        z
          .any()
          .meta({
            description:
              'The status of the pull request. Pull request status can only change from <code>OPEN</code> to <code>CLOSED</code>.',
          }),
      )
      .exactOptional(),
    authorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the pull request.',
          }),
      )
      .exactOptional(),
    pullRequestTargets: z
      .intersection(
        PullRequestTargetListSchema,
        z
          .any()
          .meta({
            description:
              'The targets of the pull request, including the source branch and destination branch for the pull request.',
          }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          }),
      )
      .exactOptional(),
    revisionId: z
      .intersection(
        RevisionIdSchema,
        z.any().meta({ description: 'The system-generated revision ID for the pull request.' }),
      )
      .exactOptional(),
    approvalRules: z
      .intersection(
        ApprovalRulesListSchema,
        z.any().meta({ description: 'The approval rules applied to the pull request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a pull request.' })
  .meta({ ref: 'PullRequest' })

export type PullRequest = z.infer<typeof PullRequestSchema>

export const CreatePullRequestOutputSchema = z
  .object({
    pullRequest: z.intersection(
      PullRequestSchema,
      z.any().meta({ description: 'Information about the newly created pull request.' }),
    ),
  })
  .meta({ ref: 'CreatePullRequestOutput' })

export type CreatePullRequestOutput = z.infer<typeof CreatePullRequestOutputSchema>

export const TargetSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the pull request.' }),
    ),
    sourceReference: z.intersection(
      ReferenceNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
        }),
    ),
    destinationReference: z
      .intersection(
        ReferenceNameSchema,
        z
          .any()
          .meta({
            description:
              'The branch of the repository where the pull request changes are merged. Also known as the destination branch.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a target for a pull request.' })
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const TargetListSchema = z.array(TargetSchema).meta({ ref: 'TargetList' })

export type TargetList = z.infer<typeof TargetListSchema>

export const CreatePullRequestInputSchema = z
  .object({
    title: z.intersection(
      TitleSchema,
      z
        .any()
        .meta({
          description:
            'The title of the pull request. This title is used to identify the pull request to other users in the repository.',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the pull request.' }),
      )
      .exactOptional(),
    targets: z.intersection(
      TargetListSchema,
      z
        .any()
        .meta({
          description:
            'The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).',
        }),
    ),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePullRequestInput' })

export type CreatePullRequestInput = z.infer<typeof CreatePullRequestInputSchema>

export const ClientRequestTokenRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ClientRequestTokenRequiredException' })

export type ClientRequestTokenRequiredException = z.infer<
  typeof ClientRequestTokenRequiredExceptionSchema
>

export const InvalidClientRequestTokenExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidClientRequestTokenException' })

export type InvalidClientRequestTokenException = z.infer<
  typeof InvalidClientRequestTokenExceptionSchema
>

export const IdempotencyParameterMismatchExceptionSchema = z
  .any()
  .meta({ ref: 'IdempotencyParameterMismatchException' })

export type IdempotencyParameterMismatchException = z.infer<
  typeof IdempotencyParameterMismatchExceptionSchema
>

export const ReferenceNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ReferenceNameRequiredException' })

export type ReferenceNameRequiredException = z.infer<typeof ReferenceNameRequiredExceptionSchema>

export const InvalidReferenceNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidReferenceNameException' })

export type InvalidReferenceNameException = z.infer<typeof InvalidReferenceNameExceptionSchema>

export const ReferenceDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'ReferenceDoesNotExistException' })

export type ReferenceDoesNotExistException = z.infer<typeof ReferenceDoesNotExistExceptionSchema>

export const ReferenceTypeNotSupportedExceptionSchema = z
  .any()
  .meta({ ref: 'ReferenceTypeNotSupportedException' })

export type ReferenceTypeNotSupportedException = z.infer<
  typeof ReferenceTypeNotSupportedExceptionSchema
>

export const TitleRequiredExceptionSchema = z.any().meta({ ref: 'TitleRequiredException' })

export type TitleRequiredException = z.infer<typeof TitleRequiredExceptionSchema>

export const InvalidTitleExceptionSchema = z.any().meta({ ref: 'InvalidTitleException' })

export type InvalidTitleException = z.infer<typeof InvalidTitleExceptionSchema>

export const InvalidDescriptionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidDescriptionException' })

export type InvalidDescriptionException = z.infer<typeof InvalidDescriptionExceptionSchema>

export const TargetsRequiredExceptionSchema = z.any().meta({ ref: 'TargetsRequiredException' })

export type TargetsRequiredException = z.infer<typeof TargetsRequiredExceptionSchema>

export const InvalidTargetsExceptionSchema = z.any().meta({ ref: 'InvalidTargetsException' })

export type InvalidTargetsException = z.infer<typeof InvalidTargetsExceptionSchema>

export const TargetRequiredExceptionSchema = z.any().meta({ ref: 'TargetRequiredException' })

export type TargetRequiredException = z.infer<typeof TargetRequiredExceptionSchema>

export const InvalidTargetExceptionSchema = z.any().meta({ ref: 'InvalidTargetException' })

export type InvalidTargetException = z.infer<typeof InvalidTargetExceptionSchema>

export const MultipleRepositoriesInPullRequestExceptionSchema = z
  .any()
  .meta({ ref: 'MultipleRepositoriesInPullRequestException' })

export type MultipleRepositoriesInPullRequestException = z.infer<
  typeof MultipleRepositoriesInPullRequestExceptionSchema
>

export const MaximumOpenPullRequestsExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumOpenPullRequestsExceededException' })

export type MaximumOpenPullRequestsExceededException = z.infer<
  typeof MaximumOpenPullRequestsExceededExceptionSchema
>

export const SourceAndDestinationAreSameExceptionSchema = z
  .any()
  .meta({ ref: 'SourceAndDestinationAreSameException' })

export type SourceAndDestinationAreSameException = z.infer<
  typeof SourceAndDestinationAreSameExceptionSchema
>

export const CreatePullRequestApprovalRuleOutputSchema = z
  .object({
    approvalRule: z.intersection(
      ApprovalRuleSchema,
      z.any().meta({ description: 'Information about the created approval rule.' }),
    ),
  })
  .meta({ ref: 'CreatePullRequestApprovalRuleOutput' })

export type CreatePullRequestApprovalRuleOutput = z.infer<
  typeof CreatePullRequestApprovalRuleOutputSchema
>

export const CreatePullRequestApprovalRuleInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request for which you want to create the approval rule.',
        }),
    ),
    approvalRuleName: z.intersection(
      ApprovalRuleNameSchema,
      z.any().meta({ description: 'The name for the approval rule.' }),
    ),
    approvalRuleContent: z.intersection(
      ApprovalRuleContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'CreatePullRequestApprovalRuleInput' })

export type CreatePullRequestApprovalRuleInput = z.infer<
  typeof CreatePullRequestApprovalRuleInputSchema
>

export const ApprovalRuleNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleNameRequiredException' })

export type ApprovalRuleNameRequiredException = z.infer<
  typeof ApprovalRuleNameRequiredExceptionSchema
>

export const InvalidApprovalRuleNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalRuleNameException' })

export type InvalidApprovalRuleNameException = z.infer<
  typeof InvalidApprovalRuleNameExceptionSchema
>

export const ApprovalRuleNameAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleNameAlreadyExistsException' })

export type ApprovalRuleNameAlreadyExistsException = z.infer<
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleContentRequiredException' })

export type ApprovalRuleContentRequiredException = z.infer<
  typeof ApprovalRuleContentRequiredExceptionSchema
>

export const InvalidApprovalRuleContentExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalRuleContentException' })

export type InvalidApprovalRuleContentException = z.infer<
  typeof InvalidApprovalRuleContentExceptionSchema
>

export const NumberOfRulesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'NumberOfRulesExceededException' })

export type NumberOfRulesExceededException = z.infer<typeof NumberOfRulesExceededExceptionSchema>

export const PullRequestDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestDoesNotExistException' })

export type PullRequestDoesNotExistException = z.infer<
  typeof PullRequestDoesNotExistExceptionSchema
>

export const InvalidPullRequestIdExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidPullRequestIdException' })

export type InvalidPullRequestIdException = z.infer<typeof InvalidPullRequestIdExceptionSchema>

export const PullRequestIdRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestIdRequiredException' })

export type PullRequestIdRequiredException = z.infer<typeof PullRequestIdRequiredExceptionSchema>

export const PullRequestAlreadyClosedExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestAlreadyClosedException' })

export type PullRequestAlreadyClosedException = z.infer<
  typeof PullRequestAlreadyClosedExceptionSchema
>

export const CreateRepositoryOutputSchema = z
  .object({
    repositoryMetadata: z
      .intersection(
        RepositoryMetadataSchema,
        z.any().meta({ description: 'Information about the newly created repository.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a create repository operation.' })
  .meta({ ref: 'CreateRepositoryOutput' })

export type CreateRepositoryOutput = z.infer<typeof CreateRepositoryOutputSchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagsMap' })

export type TagsMap = z.infer<typeof TagsMapSchema>

export const CreateRepositoryInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>',
        }),
    ),
    repositoryDescription: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description: 'One or more tag key-value pairs to use when tagging this repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a create repository operation.' })
  .meta({ ref: 'CreateRepositoryInput' })

export type CreateRepositoryInput = z.infer<typeof CreateRepositoryInputSchema>

export const RepositoryNameExistsExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNameExistsException' })

export type RepositoryNameExistsException = z.infer<typeof RepositoryNameExistsExceptionSchema>

export const InvalidRepositoryDescriptionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryDescriptionException' })

export type InvalidRepositoryDescriptionException = z.infer<
  typeof InvalidRepositoryDescriptionExceptionSchema
>

export const RepositoryLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryLimitExceededException' })

export type RepositoryLimitExceededException = z.infer<
  typeof RepositoryLimitExceededExceptionSchema
>

export const InvalidTagsMapExceptionSchema = z.any().meta({ ref: 'InvalidTagsMapException' })

export type InvalidTagsMapException = z.infer<typeof InvalidTagsMapExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const InvalidSystemTagUsageExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidSystemTagUsageException' })

export type InvalidSystemTagUsageException = z.infer<typeof InvalidSystemTagUsageExceptionSchema>

export const TagPolicyExceptionSchema = z.any().meta({ ref: 'TagPolicyException' })

export type TagPolicyException = z.infer<typeof TagPolicyExceptionSchema>

export const CreateUnreferencedMergeCommitOutputSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description: 'The full commit ID of the commit that contains your merge results.',
          }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full SHA-1 pointer of the tree information for the commit that contains the merge results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUnreferencedMergeCommitOutput' })

export type CreateUnreferencedMergeCommitOutput = z.infer<
  typeof CreateUnreferencedMergeCommitOutputSchema
>

export const ReplacementTypeEnumSchema = z
  .enum(['KEEP_BASE', 'KEEP_SOURCE', 'KEEP_DESTINATION', 'USE_NEW_CONTENT'])
  .meta({ ref: 'ReplacementTypeEnum' })

export type ReplacementTypeEnum = z.infer<typeof ReplacementTypeEnumSchema>

export const ReplaceContentEntrySchema = z
  .object({
    filePath: z.intersection(
      PathSchema,
      z.any().meta({ description: 'The path of the conflicting file.' }),
    ),
    replacementType: z.intersection(
      ReplacementTypeEnumSchema,
      z
        .any()
        .meta({
          description: 'The replacement type to use when determining how to resolve the conflict.',
        }),
    ),
    content: z
      .intersection(
        FileContentSchema,
        z
          .any()
          .meta({
            description:
              'The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT.',
          }),
      )
      .exactOptional(),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z.any().meta({ description: 'The file mode to apply during conflict resoltion.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  })
  .meta({ ref: 'ReplaceContentEntry' })

export type ReplaceContentEntry = z.infer<typeof ReplaceContentEntrySchema>

export const ReplaceContentEntriesSchema = z
  .array(ReplaceContentEntrySchema)
  .meta({ ref: 'ReplaceContentEntries' })

export type ReplaceContentEntries = z.infer<typeof ReplaceContentEntriesSchema>

export const ConflictResolutionSchema = z
  .object({
    replaceContents: z
      .intersection(
        ReplaceContentEntriesSchema,
        z
          .any()
          .meta({
            description: 'Files to have content replaced as part of the merge conflict resolution.',
          }),
      )
      .exactOptional(),
    deleteFiles: z
      .intersection(
        DeleteFileEntriesSchema,
        z
          .any()
          .meta({ description: 'Files to be deleted as part of the merge conflict resolution.' }),
      )
      .exactOptional(),
    setFileModes: z
      .intersection(
        SetFileModeEntriesSchema,
        z
          .any()
          .meta({
            description: 'File modes that are set as part of the merge conflict resolution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  })
  .meta({ ref: 'ConflictResolution' })

export type ConflictResolution = z.infer<typeof ConflictResolutionSchema>

export const CreateUnreferencedMergeCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository where you want to create the unreferenced merge commit.',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    mergeOption: z.intersection(
      MergeOptionTypeEnumSchema,
      z
        .any()
        .meta({ description: 'The merge option or strategy you want to use to merge the code.' }),
    ),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description: 'The email address for the person who created the unreferenced commit.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The commit message for the unreferenced commit.' }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    conflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUnreferencedMergeCommitInput' })

export type CreateUnreferencedMergeCommitInput = z.infer<
  typeof CreateUnreferencedMergeCommitInputSchema
>

export const InvalidConflictResolutionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConflictResolutionException' })

export type InvalidConflictResolutionException = z.infer<
  typeof InvalidConflictResolutionExceptionSchema
>

export const ManualMergeRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ManualMergeRequiredException' })

export type ManualMergeRequiredException = z.infer<typeof ManualMergeRequiredExceptionSchema>

export const MaximumConflictResolutionEntriesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumConflictResolutionEntriesExceededException' })

export type MaximumConflictResolutionEntriesExceededException = z.infer<
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema
>

export const MultipleConflictResolutionEntriesExceptionSchema = z
  .any()
  .meta({ ref: 'MultipleConflictResolutionEntriesException' })

export type MultipleConflictResolutionEntriesException = z.infer<
  typeof MultipleConflictResolutionEntriesExceptionSchema
>

export const ReplacementTypeRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ReplacementTypeRequiredException' })

export type ReplacementTypeRequiredException = z.infer<
  typeof ReplacementTypeRequiredExceptionSchema
>

export const InvalidReplacementTypeExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidReplacementTypeException' })

export type InvalidReplacementTypeException = z.infer<typeof InvalidReplacementTypeExceptionSchema>

export const ReplacementContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ReplacementContentRequiredException' })

export type ReplacementContentRequiredException = z.infer<
  typeof ReplacementContentRequiredExceptionSchema
>

export const InvalidReplacementContentExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidReplacementContentException' })

export type InvalidReplacementContentException = z.infer<
  typeof InvalidReplacementContentExceptionSchema
>

export const ConcurrentReferenceUpdateExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentReferenceUpdateException' })

export type ConcurrentReferenceUpdateException = z.infer<
  typeof ConcurrentReferenceUpdateExceptionSchema
>

export const DeleteApprovalRuleTemplateOutputSchema = z
  .object({
    approvalRuleTemplateId: z.intersection(
      ApprovalRuleTemplateIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
        }),
    ),
  })
  .meta({ ref: 'DeleteApprovalRuleTemplateOutput' })

export type DeleteApprovalRuleTemplateOutput = z.infer<
  typeof DeleteApprovalRuleTemplateOutputSchema
>

export const DeleteApprovalRuleTemplateInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z.any().meta({ description: 'The name of the approval rule template to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteApprovalRuleTemplateInput' })

export type DeleteApprovalRuleTemplateInput = z.infer<typeof DeleteApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateInUseExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleTemplateInUseException' })

export type ApprovalRuleTemplateInUseException = z.infer<
  typeof ApprovalRuleTemplateInUseExceptionSchema
>

export const BranchInfoSchema = z
  .object({
    branchName: z
      .intersection(BranchNameSchema, z.any().meta({ description: 'The name of the branch.' }))
      .exactOptional(),
    commitId: z
      .intersection(
        CommitIdSchema,
        z.any().meta({ description: 'The ID of the last commit made to the branch.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a branch.' })
  .meta({ ref: 'BranchInfo' })

export type BranchInfo = z.infer<typeof BranchInfoSchema>

export const DeleteBranchOutputSchema = z
  .object({
    deletedBranch: z
      .intersection(
        BranchInfoSchema,
        z
          .any()
          .meta({
            description:
              'Information about the branch deleted by the operation, including the branch name and the commit ID that was the tip of the branch.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a delete branch operation.' })
  .meta({ ref: 'DeleteBranchOutput' })

export type DeleteBranchOutput = z.infer<typeof DeleteBranchOutputSchema>

export const DeleteBranchInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository that contains the branch to be deleted.',
        }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: 'The name of the branch to delete.' }),
    ),
  })
  .meta({ description: 'Represents the input of a delete branch operation.' })
  .meta({ ref: 'DeleteBranchInput' })

export type DeleteBranchInput = z.infer<typeof DeleteBranchInputSchema>

export const DefaultBranchCannotBeDeletedExceptionSchema = z
  .any()
  .meta({ ref: 'DefaultBranchCannotBeDeletedException' })

export type DefaultBranchCannotBeDeletedException = z.infer<
  typeof DefaultBranchCannotBeDeletedExceptionSchema
>

export const CommentIdSchema = z.string().meta({ ref: 'CommentId' })

export type CommentId = z.infer<typeof CommentIdSchema>

export const ContentSchema = z.string().meta({ ref: 'Content' })

export type Content = z.infer<typeof ContentSchema>

export const IsCommentDeletedSchema = z.boolean().meta({ ref: 'IsCommentDeleted' })

export type IsCommentDeleted = z.infer<typeof IsCommentDeletedSchema>

export const ReactionValueSchema = z.string().meta({ ref: 'ReactionValue' })

export type ReactionValue = z.infer<typeof ReactionValueSchema>

export const CallerReactionsSchema = z.array(ReactionValueSchema).meta({ ref: 'CallerReactions' })

export type CallerReactions = z.infer<typeof CallerReactionsSchema>

export const CountSchema = z.int().meta({ ref: 'Count' })

export type Count = z.infer<typeof CountSchema>

export const ReactionCountsMapSchema = z
  .record(z.string(), CountSchema)
  .meta({ ref: 'ReactionCountsMap' })

export type ReactionCountsMap = z.infer<typeof ReactionCountsMapSchema>

export const CommentSchema = z
  .object({
    commentId: z
      .intersection(
        CommentIdSchema,
        z.any().meta({ description: 'The system-generated comment ID.' }),
      )
      .exactOptional(),
    content: z
      .intersection(ContentSchema, z.any().meta({ description: 'The content of the comment.' }))
      .exactOptional(),
    inReplyTo: z
      .intersection(
        CommentIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the comment for which this comment is a reply, if any.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z
          .any()
          .meta({ description: 'The date and time the comment was created, in timestamp format.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        LastModifiedDateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the comment was most recently modified, in timestamp format.',
          }),
      )
      .exactOptional(),
    authorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the person who posted the comment.',
          }),
      )
      .exactOptional(),
    deleted: z
      .intersection(
        IsCommentDeletedSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the comment has been deleted.',
          }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          }),
      )
      .exactOptional(),
    callerReactions: z
      .intersection(
        CallerReactionsSchema,
        z
          .any()
          .meta({
            description:
              'The emoji reactions to a comment, if any, submitted by the user whose credentials are associated with the call to the API.',
          }),
      )
      .exactOptional(),
    reactionCounts: z
      .intersection(
        ReactionCountsMapSchema,
        z
          .any()
          .meta({
            description:
              'A string to integer map that represents the number of individual users who have responded to a comment with the specified reactions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a specific comment.' })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const DeleteCommentContentOutputSchema = z
  .object({
    comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'Information about the comment you just deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteCommentContentOutput' })

export type DeleteCommentContentOutput = z.infer<typeof DeleteCommentContentOutputSchema>

export const DeleteCommentContentInputSchema = z
  .object({
    commentId: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        }),
    ),
  })
  .meta({ ref: 'DeleteCommentContentInput' })

export type DeleteCommentContentInput = z.infer<typeof DeleteCommentContentInputSchema>

export const CommentDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'CommentDoesNotExistException' })

export type CommentDoesNotExistException = z.infer<typeof CommentDoesNotExistExceptionSchema>

export const CommentIdRequiredExceptionSchema = z.any().meta({ ref: 'CommentIdRequiredException' })

export type CommentIdRequiredException = z.infer<typeof CommentIdRequiredExceptionSchema>

export const InvalidCommentIdExceptionSchema = z.any().meta({ ref: 'InvalidCommentIdException' })

export type InvalidCommentIdException = z.infer<typeof InvalidCommentIdExceptionSchema>

export const CommentDeletedExceptionSchema = z.any().meta({ ref: 'CommentDeletedException' })

export type CommentDeletedException = z.infer<typeof CommentDeletedExceptionSchema>

export const DeleteFileOutputSchema = z
  .object({
    commitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The full commit ID of the commit that contains the change that deletes the file.',
        }),
    ),
    blobId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({ description: 'The blob ID removed from the tree as part of deleting the file.' }),
    ),
    treeId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The full SHA-1 pointer of the tree information for the commit that contains the delete file change.',
        }),
    ),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified path to the file to be deleted, including the full name and extension of that file.',
        }),
    ),
  })
  .meta({ ref: 'DeleteFileOutput' })

export type DeleteFileOutput = z.infer<typeof DeleteFileOutputSchema>

export const DeleteFileInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the file to delete.' }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the branch where the commit that deletes the file is made.',
        }),
    ),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.',
        }),
    ),
    parentCommitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.',
        }),
    ),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteFileInput' })

export type DeleteFileInput = z.infer<typeof DeleteFileInputSchema>

export const DeletePullRequestApprovalRuleOutputSchema = z
  .object({
    approvalRuleId: z.intersection(
      ApprovalRuleIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'DeletePullRequestApprovalRuleOutput' })

export type DeletePullRequestApprovalRuleOutput = z.infer<
  typeof DeletePullRequestApprovalRuleOutputSchema
>

export const DeletePullRequestApprovalRuleInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request that contains the approval rule you want to delete.',
        }),
    ),
    approvalRuleName: z.intersection(
      ApprovalRuleNameSchema,
      z.any().meta({ description: 'The name of the approval rule you want to delete.' }),
    ),
  })
  .meta({ ref: 'DeletePullRequestApprovalRuleInput' })

export type DeletePullRequestApprovalRuleInput = z.infer<
  typeof DeletePullRequestApprovalRuleInputSchema
>

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = z
  .any()
  .meta({ ref: 'CannotDeleteApprovalRuleFromTemplateException' })

export type CannotDeleteApprovalRuleFromTemplateException = z.infer<
  typeof CannotDeleteApprovalRuleFromTemplateExceptionSchema
>

export const DeleteRepositoryOutputSchema = z
  .object({
    repositoryId: z
      .intersection(
        RepositoryIdSchema,
        z.any().meta({ description: 'The ID of the repository that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a delete repository operation.' })
  .meta({ ref: 'DeleteRepositoryOutput' })

export type DeleteRepositoryOutput = z.infer<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository to delete.' }),
    ),
  })
  .meta({ description: 'Represents the input of a delete repository operation.' })
  .meta({ ref: 'DeleteRepositoryInput' })

export type DeleteRepositoryInput = z.infer<typeof DeleteRepositoryInputSchema>

export const DescribeMergeConflictsOutputSchema = z
  .object({
    conflictMetadata: z.intersection(
      ConflictMetadataSchema,
      z.any().meta({ description: 'Contains metadata about the conflicts found in the merge.' }),
    ),
    mergeHunks: z.intersection(
      MergeHunksSchema,
      z
        .any()
        .meta({
          description: 'A list of merge hunks of the differences between the files or lines.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
    destinationCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        }),
    ),
    sourceCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the source commit specifier that was used in the merge evaluation.',
        }),
    ),
    baseCommitId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The commit ID of the merge base.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeMergeConflictsOutput' })

export type DescribeMergeConflictsOutput = z.infer<typeof DescribeMergeConflictsOutputSchema>

export const DescribeMergeConflictsInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository where you want to get information about a merge conflict.',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    mergeOption: z.intersection(
      MergeOptionTypeEnumSchema,
      z
        .any()
        .meta({ description: 'The merge option or strategy you want to use to merge the code.' }),
    ),
    maxMergeHunks: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of merge hunks to include in the output.' }),
      )
      .exactOptional(),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({ description: 'The path of the target files used to describe the conflicts. ' }),
    ),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeMergeConflictsInput' })

export type DescribeMergeConflictsInput = z.infer<typeof DescribeMergeConflictsInputSchema>

export const EventDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'EventDate' })

export type EventDate = z.infer<typeof EventDateSchema>

export const PullRequestEventTypeSchema = z
  .enum([
    'PULL_REQUEST_CREATED',
    'PULL_REQUEST_STATUS_CHANGED',
    'PULL_REQUEST_SOURCE_REFERENCE_UPDATED',
    'PULL_REQUEST_MERGE_STATE_CHANGED',
    'PULL_REQUEST_APPROVAL_RULE_CREATED',
    'PULL_REQUEST_APPROVAL_RULE_UPDATED',
    'PULL_REQUEST_APPROVAL_RULE_DELETED',
    'PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN',
    'PULL_REQUEST_APPROVAL_STATE_CHANGED',
  ])
  .meta({ ref: 'PullRequestEventType' })

export type PullRequestEventType = z.infer<typeof PullRequestEventTypeSchema>

export const PullRequestCreatedEventMetadataSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository where the pull request was created.' }),
      )
      .exactOptional(),
    sourceCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID on the source branch used when the pull request was created.',
          }),
      )
      .exactOptional(),
    destinationCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the tip of the branch specified as the destination branch when the pull request was created.',
          }),
      )
      .exactOptional(),
    mergeBase: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata about the pull request that is used when comparing the pull request source with its destination.',
  })
  .meta({ ref: 'PullRequestCreatedEventMetadata' })

export type PullRequestCreatedEventMetadata = z.infer<typeof PullRequestCreatedEventMetadataSchema>

export const PullRequestStatusChangedEventMetadataSchema = z
  .object({
    pullRequestStatus: z
      .intersection(
        PullRequestStatusEnumSchema,
        z.any().meta({ description: 'The changed status of the pull request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a change to the status of a pull request.' })
  .meta({ ref: 'PullRequestStatusChangedEventMetadata' })

export type PullRequestStatusChangedEventMetadata = z.infer<
  typeof PullRequestStatusChangedEventMetadataSchema
>

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository where the pull request was updated.' }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was updated.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the source branch that was the tip of the branch at the time the pull request was updated.',
          }),
      )
      .exactOptional(),
    mergeBase: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an update to the source branch of a pull request.' })
  .meta({ ref: 'PullRequestSourceReferenceUpdatedEventMetadata' })

export type PullRequestSourceReferenceUpdatedEventMetadata = z.infer<
  typeof PullRequestSourceReferenceUpdatedEventMetadataSchema
>

export const PullRequestMergedStateChangedEventMetadataSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository where the pull request was created.' }),
      )
      .exactOptional(),
    destinationReference: z
      .intersection(
        ReferenceNameSchema,
        z
          .any()
          .meta({ description: 'The name of the branch that the pull request is merged into.' }),
      )
      .exactOptional(),
    mergeMetadata: z
      .intersection(
        MergeMetadataSchema,
        z.any().meta({ description: 'Information about the merge state change event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about the change in the merge state for a pull request event. ',
  })
  .meta({ ref: 'PullRequestMergedStateChangedEventMetadata' })

export type PullRequestMergedStateChangedEventMetadata = z.infer<
  typeof PullRequestMergedStateChangedEventMetadataSchema
>

export const ApprovalRuleEventMetadataSchema = z
  .object({
    approvalRuleName: z
      .intersection(
        ApprovalRuleNameSchema,
        z.any().meta({ description: 'The name of the approval rule.' }),
      )
      .exactOptional(),
    approvalRuleId: z
      .intersection(
        ApprovalRuleIdSchema,
        z.any().meta({ description: 'The system-generated ID of the approval rule.' }),
      )
      .exactOptional(),
    approvalRuleContent: z
      .intersection(
        ApprovalRuleContentSchema,
        z.any().meta({ description: 'The content of the approval rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about an event for an approval rule.' })
  .meta({ ref: 'ApprovalRuleEventMetadata' })

export type ApprovalRuleEventMetadata = z.infer<typeof ApprovalRuleEventMetadataSchema>

export const ApprovalStateSchema = z.enum(['APPROVE', 'REVOKE']).meta({ ref: 'ApprovalState' })

export type ApprovalState = z.infer<typeof ApprovalStateSchema>

export const ApprovalStateChangedEventMetadataSchema = z
  .object({
    revisionId: z
      .intersection(
        RevisionIdSchema,
        z
          .any()
          .meta({
            description: 'The revision ID of the pull request when the approval state changed.',
          }),
      )
      .exactOptional(),
    approvalStatus: z
      .intersection(
        ApprovalStateSchema,
        z.any().meta({ description: 'The approval status for the pull request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returns information about a change in the approval state for a pull request.',
  })
  .meta({ ref: 'ApprovalStateChangedEventMetadata' })

export type ApprovalStateChangedEventMetadata = z.infer<
  typeof ApprovalStateChangedEventMetadataSchema
>

export const OverrideStatusSchema = z.enum(['OVERRIDE', 'REVOKE']).meta({ ref: 'OverrideStatus' })

export type OverrideStatus = z.infer<typeof OverrideStatusSchema>

export const ApprovalRuleOverriddenEventMetadataSchema = z
  .object({
    revisionId: z
      .intersection(
        RevisionIdSchema,
        z
          .any()
          .meta({
            description: 'The revision ID of the pull request when the override event occurred.',
          }),
      )
      .exactOptional(),
    overrideStatus: z
      .intersection(
        OverrideStatusSchema,
        z.any().meta({ description: 'The status of the override event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about an override event for approval rules for a pull request.',
  })
  .meta({ ref: 'ApprovalRuleOverriddenEventMetadata' })

export type ApprovalRuleOverriddenEventMetadata = z.infer<
  typeof ApprovalRuleOverriddenEventMetadataSchema
>

export const PullRequestEventSchema = z
  .object({
    pullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The system-generated ID of the pull request.' }),
      )
      .exactOptional(),
    eventDate: z
      .intersection(
        EventDateSchema,
        z
          .any()
          .meta({
            description: 'The day and time of the pull request event, in timestamp format.',
          }),
      )
      .exactOptional(),
    pullRequestEventType: z
      .intersection(
        PullRequestEventTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the pull request event (for example, a status change event (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).',
          }),
      )
      .exactOptional(),
    actorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
          }),
      )
      .exactOptional(),
    pullRequestCreatedEventMetadata: z
      .intersection(
        PullRequestCreatedEventMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about the source and destination branches for the pull request.',
          }),
      )
      .exactOptional(),
    pullRequestStatusChangedEventMetadata: z
      .intersection(
        PullRequestStatusChangedEventMetadataSchema,
        z
          .any()
          .meta({
            description: 'Information about the change in status for the pull request event.',
          }),
      )
      .exactOptional(),
    pullRequestSourceReferenceUpdatedEventMetadata: z
      .intersection(
        PullRequestSourceReferenceUpdatedEventMetadataSchema,
        z
          .any()
          .meta({
            description: 'Information about the updated source branch for the pull request event. ',
          }),
      )
      .exactOptional(),
    pullRequestMergedStateChangedEventMetadata: z
      .intersection(
        PullRequestMergedStateChangedEventMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about the change in mergability state for the pull request event.',
          }),
      )
      .exactOptional(),
    approvalRuleEventMetadata: z
      .intersection(
        ApprovalRuleEventMetadataSchema,
        z.any().meta({ description: 'Information about a pull request event.' }),
      )
      .exactOptional(),
    approvalStateChangedEventMetadata: z
      .intersection(
        ApprovalStateChangedEventMetadataSchema,
        z
          .any()
          .meta({ description: 'Information about an approval state change for a pull request.' }),
      )
      .exactOptional(),
    approvalRuleOverriddenEventMetadata: z
      .intersection(
        ApprovalRuleOverriddenEventMetadataSchema,
        z
          .any()
          .meta({
            description: 'Information about an approval rule override event for a pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a pull request event.' })
  .meta({ ref: 'PullRequestEvent' })

export type PullRequestEvent = z.infer<typeof PullRequestEventSchema>

export const PullRequestEventListSchema = z
  .array(PullRequestEventSchema)
  .meta({ ref: 'PullRequestEventList' })

export type PullRequestEventList = z.infer<typeof PullRequestEventListSchema>

export const DescribePullRequestEventsOutputSchema = z
  .object({
    pullRequestEvents: z.intersection(
      PullRequestEventListSchema,
      z.any().meta({ description: 'Information about the pull request events.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePullRequestEventsOutput' })

export type DescribePullRequestEventsOutput = z.infer<typeof DescribePullRequestEventsOutputSchema>

export const DescribePullRequestEventsInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    pullRequestEventType: z
      .intersection(
        PullRequestEventTypeSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The pull request event type about which you want to return information.',
          }),
      )
      .exactOptional(),
    actorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePullRequestEventsInput' })

export type DescribePullRequestEventsInput = z.infer<typeof DescribePullRequestEventsInputSchema>

export const InvalidPullRequestEventTypeExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidPullRequestEventTypeException' })

export type InvalidPullRequestEventTypeException = z.infer<
  typeof InvalidPullRequestEventTypeExceptionSchema
>

export const InvalidActorArnExceptionSchema = z.any().meta({ ref: 'InvalidActorArnException' })

export type InvalidActorArnException = z.infer<typeof InvalidActorArnExceptionSchema>

export const ActorDoesNotExistExceptionSchema = z.any().meta({ ref: 'ActorDoesNotExistException' })

export type ActorDoesNotExistException = z.infer<typeof ActorDoesNotExistExceptionSchema>

export const InvalidMaxResultsExceptionSchema = z.any().meta({ ref: 'InvalidMaxResultsException' })

export type InvalidMaxResultsException = z.infer<typeof InvalidMaxResultsExceptionSchema>

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the approval rule template to disassociate from a specified repository.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository you want to disassociate from the template.',
        }),
    ),
  })
  .meta({ ref: 'DisassociateApprovalRuleTemplateFromRepositoryInput' })

export type DisassociateApprovalRuleTemplateFromRepositoryInput = z.infer<
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema
>

export const ApprovedSchema = z.boolean().meta({ ref: 'Approved' })

export type Approved = z.infer<typeof ApprovedSchema>

export const OverriddenSchema = z.boolean().meta({ ref: 'Overridden' })

export type Overridden = z.infer<typeof OverriddenSchema>

export const ApprovalRulesSatisfiedListSchema = z
  .array(ApprovalRuleNameSchema)
  .meta({ ref: 'ApprovalRulesSatisfiedList' })

export type ApprovalRulesSatisfiedList = z.infer<typeof ApprovalRulesSatisfiedListSchema>

export const ApprovalRulesNotSatisfiedListSchema = z
  .array(ApprovalRuleNameSchema)
  .meta({ ref: 'ApprovalRulesNotSatisfiedList' })

export type ApprovalRulesNotSatisfiedList = z.infer<typeof ApprovalRulesNotSatisfiedListSchema>

export const EvaluationSchema = z
  .object({
    approved: z
      .intersection(
        ApprovedSchema,
        z.any().meta({ description: 'Whether the state of the pull request is approved.' }),
      )
      .exactOptional(),
    overridden: z
      .intersection(
        OverriddenSchema,
        z
          .any()
          .meta({
            description:
              'Whether the approval rule requirements for the pull request have been overridden and no longer need to be met.',
          }),
      )
      .exactOptional(),
    approvalRulesSatisfied: z
      .intersection(
        ApprovalRulesSatisfiedListSchema,
        z
          .any()
          .meta({
            description: 'The names of the approval rules that have had their conditions met.',
          }),
      )
      .exactOptional(),
    approvalRulesNotSatisfied: z
      .intersection(
        ApprovalRulesNotSatisfiedListSchema,
        z
          .any()
          .meta({
            description: 'The names of the approval rules that have not had their conditions met.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  })
  .meta({ ref: 'Evaluation' })

export type Evaluation = z.infer<typeof EvaluationSchema>

export const EvaluatePullRequestApprovalRulesOutputSchema = z
  .object({
    evaluation: z.intersection(
      EvaluationSchema,
      z
        .any()
        .meta({
          description:
            'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
        }),
    ),
  })
  .meta({ ref: 'EvaluatePullRequestApprovalRulesOutput' })

export type EvaluatePullRequestApprovalRulesOutput = z.infer<
  typeof EvaluatePullRequestApprovalRulesOutputSchema
>

export const EvaluatePullRequestApprovalRulesInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({ description: 'The system-generated ID of the pull request you want to evaluate.' }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
        }),
    ),
  })
  .meta({ ref: 'EvaluatePullRequestApprovalRulesInput' })

export type EvaluatePullRequestApprovalRulesInput = z.infer<
  typeof EvaluatePullRequestApprovalRulesInputSchema
>

export const InvalidRevisionIdExceptionSchema = z.any().meta({ ref: 'InvalidRevisionIdException' })

export type InvalidRevisionIdException = z.infer<typeof InvalidRevisionIdExceptionSchema>

export const RevisionIdRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RevisionIdRequiredException' })

export type RevisionIdRequiredException = z.infer<typeof RevisionIdRequiredExceptionSchema>

export const RevisionNotCurrentExceptionSchema = z
  .any()
  .meta({ ref: 'RevisionNotCurrentException' })

export type RevisionNotCurrentException = z.infer<typeof RevisionNotCurrentExceptionSchema>

export const GetApprovalRuleTemplateOutputSchema = z
  .object({
    approvalRuleTemplate: z.intersection(
      ApprovalRuleTemplateSchema,
      z.any().meta({ description: 'The content and structure of the approval rule template.' }),
    ),
  })
  .meta({ ref: 'GetApprovalRuleTemplateOutput' })

export type GetApprovalRuleTemplateOutput = z.infer<typeof GetApprovalRuleTemplateOutputSchema>

export const GetApprovalRuleTemplateInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the approval rule template for which you want to get information.',
        }),
    ),
  })
  .meta({ ref: 'GetApprovalRuleTemplateInput' })

export type GetApprovalRuleTemplateInput = z.infer<typeof GetApprovalRuleTemplateInputSchema>

export const BlobSchema = z.string().meta({ ref: 'blob' })

export type Blob = z.infer<typeof BlobSchema>

export const GetBlobOutputSchema = z
  .object({
    content: z.intersection(
      BlobSchema,
      z.any().meta({ description: 'The content of the blob, usually a file.' }),
    ),
  })
  .meta({ description: 'Represents the output of a get blob operation.' })
  .meta({ ref: 'GetBlobOutput' })

export type GetBlobOutput = z.infer<typeof GetBlobOutputSchema>

export const GetBlobInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the blob.' }),
    ),
    blobId: z.intersection(
      ObjectIdSchema,
      z.any().meta({ description: 'The ID of the blob, which is its SHA-1 pointer.' }),
    ),
  })
  .meta({ description: 'Represents the input of a get blob operation.' })
  .meta({ ref: 'GetBlobInput' })

export type GetBlobInput = z.infer<typeof GetBlobInputSchema>

export const BlobIdRequiredExceptionSchema = z.any().meta({ ref: 'BlobIdRequiredException' })

export type BlobIdRequiredException = z.infer<typeof BlobIdRequiredExceptionSchema>

export const InvalidBlobIdExceptionSchema = z.any().meta({ ref: 'InvalidBlobIdException' })

export type InvalidBlobIdException = z.infer<typeof InvalidBlobIdExceptionSchema>

export const BlobIdDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'BlobIdDoesNotExistException' })

export type BlobIdDoesNotExistException = z.infer<typeof BlobIdDoesNotExistExceptionSchema>

export const FileTooLargeExceptionSchema = z.any().meta({ ref: 'FileTooLargeException' })

export type FileTooLargeException = z.infer<typeof FileTooLargeExceptionSchema>

export const GetBranchOutputSchema = z
  .object({
    branch: z
      .intersection(BranchInfoSchema, z.any().meta({ description: 'The name of the branch.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a get branch operation.' })
  .meta({ ref: 'GetBranchOutput' })

export type GetBranchOutput = z.infer<typeof GetBranchOutputSchema>

export const GetBranchInputSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository that contains the branch for which you want to retrieve information.',
          }),
      )
      .exactOptional(),
    branchName: z
      .intersection(
        BranchNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the branch for which you want to retrieve information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a get branch operation.' })
  .meta({ ref: 'GetBranchInput' })

export type GetBranchInput = z.infer<typeof GetBranchInputSchema>

export const GetCommentOutputSchema = z
  .object({
    comment: z
      .intersection(CommentSchema, z.any().meta({ description: 'The contents of the comment.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentOutput' })

export type GetCommentOutput = z.infer<typeof GetCommentOutputSchema>

export const GetCommentInputSchema = z
  .object({
    commentId: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        }),
    ),
  })
  .meta({ ref: 'GetCommentInput' })

export type GetCommentInput = z.infer<typeof GetCommentInputSchema>

export const ReactionEmojiSchema = z.string().meta({ ref: 'ReactionEmoji' })

export type ReactionEmoji = z.infer<typeof ReactionEmojiSchema>

export const ReactionShortCodeSchema = z.string().meta({ ref: 'ReactionShortCode' })

export type ReactionShortCode = z.infer<typeof ReactionShortCodeSchema>

export const ReactionUnicodeSchema = z.string().meta({ ref: 'ReactionUnicode' })

export type ReactionUnicode = z.infer<typeof ReactionUnicodeSchema>

export const ReactionValueFormatsSchema = z
  .object({
    emoji: z
      .intersection(
        ReactionEmojiSchema,
        z
          .any()
          .meta({
            description:
              'The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly differently on different operating systems.',
          }),
      )
      .exactOptional(),
    shortCode: z
      .intersection(
        ReactionShortCodeSchema,
        z
          .any()
          .meta({
            description:
              'The emoji short code for the reaction. Short codes are interpreted slightly differently on different operating systems. ',
          }),
      )
      .exactOptional(),
    unicode: z
      .intersection(
        ReactionUnicodeSchema,
        z.any().meta({ description: 'The Unicode codepoint for the reaction.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  })
  .meta({ ref: 'ReactionValueFormats' })

export type ReactionValueFormats = z.infer<typeof ReactionValueFormatsSchema>

export const ReactionUsersListSchema = z.array(ArnSchema).meta({ ref: 'ReactionUsersList' })

export type ReactionUsersList = z.infer<typeof ReactionUsersListSchema>

export const ReactionForCommentSchema = z
  .object({
    reaction: z
      .intersection(
        ReactionValueFormatsSchema,
        z.any().meta({ description: 'The reaction for a specified comment.' }),
      )
      .exactOptional(),
    reactionUsers: z
      .intersection(
        ReactionUsersListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of users who have provided reactions to the comment.',
          }),
      )
      .exactOptional(),
    reactionsFromDeletedUsersCount: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'A numerical count of users who reacted with the specified emoji whose identities have been subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions might still appear in total reaction counts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the reaction values provided by users on a comment.' })
  .meta({ ref: 'ReactionForComment' })

export type ReactionForComment = z.infer<typeof ReactionForCommentSchema>

export const ReactionsForCommentListSchema = z
  .array(ReactionForCommentSchema)
  .meta({ ref: 'ReactionsForCommentList' })

export type ReactionsForCommentList = z.infer<typeof ReactionsForCommentListSchema>

export const GetCommentReactionsOutputSchema = z
  .object({
    reactionsForComment: z.intersection(
      ReactionsForCommentListSchema,
      z.any().meta({ description: 'An array of reactions to the specified comment.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentReactionsOutput' })

export type GetCommentReactionsOutput = z.infer<typeof GetCommentReactionsOutputSchema>

export const GetCommentReactionsInputSchema = z
  .object({
    commentId: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the comment for which you want to get reactions information.',
        }),
    ),
    reactionUserArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results. ',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentReactionsInput' })

export type GetCommentReactionsInput = z.infer<typeof GetCommentReactionsInputSchema>

export const InvalidReactionUserArnExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidReactionUserArnException' })

export type InvalidReactionUserArnException = z.infer<typeof InvalidReactionUserArnExceptionSchema>

export const PositionSchema = z.int().meta({ ref: 'Position' })

export type Position = z.infer<typeof PositionSchema>

export const RelativeFileVersionEnumSchema = z
  .enum(['BEFORE', 'AFTER'])
  .meta({ ref: 'RelativeFileVersionEnum' })

export type RelativeFileVersionEnum = z.infer<typeof RelativeFileVersionEnumSchema>

export const LocationSchema = z
  .object({
    filePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The name of the file being compared, including its extension and subdirectory, if any.',
          }),
      )
      .exactOptional(),
    filePosition: z
      .intersection(
        PositionSchema,
        z
          .any()
          .meta({
            description: 'The position of a change in a compared file, in line number format.',
          }),
      )
      .exactOptional(),
    relativeFileVersion: z
      .intersection(
        RelativeFileVersionEnumSchema,
        z
          .any()
          .meta({
            description:
              'In a comparison of commits or a pull request, whether the change is in the before or after of that comparison.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const CommentsSchema = z.array(CommentSchema).meta({ ref: 'Comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const CommentsForComparedCommitSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository that contains the compared commits.' }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit used to establish the before of the comparison.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit used to establish the after of the comparison.',
          }),
      )
      .exactOptional(),
    beforeBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full blob ID of the commit used to establish the before of the comparison.',
          }),
      )
      .exactOptional(),
    afterBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full blob ID of the commit used to establish the after of the comparison.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({
            description:
              'Location information about the comment on the comparison, including the file name, line number, and whether the version of the file where the comment was made is BEFORE or AFTER.',
          }),
      )
      .exactOptional(),
    comments: z
      .intersection(
        CommentsSchema,
        z
          .any()
          .meta({
            description:
              'An array of comment objects. Each comment object contains information about a comment on the comparison between commits.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returns information about comments on the comparison between two commits.',
  })
  .meta({ ref: 'CommentsForComparedCommit' })

export type CommentsForComparedCommit = z.infer<typeof CommentsForComparedCommitSchema>

export const CommentsForComparedCommitDataSchema = z
  .array(CommentsForComparedCommitSchema)
  .meta({ ref: 'CommentsForComparedCommitData' })

export type CommentsForComparedCommitData = z.infer<typeof CommentsForComparedCommitDataSchema>

export const GetCommentsForComparedCommitOutputSchema = z
  .object({
    commentsForComparedCommitData: z
      .intersection(
        CommentsForComparedCommitDataSchema,
        z.any().meta({ description: 'A list of comment objects on the compared commit.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentsForComparedCommitOutput' })

export type GetCommentsForComparedCommitOutput = z.infer<
  typeof GetCommentsForComparedCommitOutputSchema
>

export const GetCommentsForComparedCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where you want to compare commits.' }),
    ),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'To establish the directionality of the comparison, the full commit ID of the before commit.',
          }),
      )
      .exactOptional(),
    afterCommitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description:
            'To establish the directionality of the comparison, the full commit ID of the after commit.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that when provided in a request, returns the next batch of the results. ',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentsForComparedCommitInput' })

export type GetCommentsForComparedCommitInput = z.infer<
  typeof GetCommentsForComparedCommitInputSchema
>

export const CommentsForPullRequestSchema = z
  .object({
    pullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The system-generated ID of the pull request.' }),
      )
      .exactOptional(),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository that contains the pull request.' }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit that was the tip of the destination branch when the pull request was created. This commit is superceded by the after commit in the source branch when and if you merge the source branch into the destination branch.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit that was the tip of the source branch at the time the comment was made. ',
          }),
      )
      .exactOptional(),
    beforeBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full blob ID of the file on which you want to comment on the destination commit.',
          }),
      )
      .exactOptional(),
    afterBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full blob ID of the file on which you want to comment on the source commit.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({
            description:
              'Location information about the comment on the pull request, including the file name, line number, and whether the version of the file where the comment was made is BEFORE (destination branch) or AFTER (source branch).',
          }),
      )
      .exactOptional(),
    comments: z
      .intersection(
        CommentsSchema,
        z
          .any()
          .meta({
            description:
              'An array of comment objects. Each comment object contains information about a comment on the pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about comments on a pull request.' })
  .meta({ ref: 'CommentsForPullRequest' })

export type CommentsForPullRequest = z.infer<typeof CommentsForPullRequestSchema>

export const CommentsForPullRequestDataSchema = z
  .array(CommentsForPullRequestSchema)
  .meta({ ref: 'CommentsForPullRequestData' })

export type CommentsForPullRequestData = z.infer<typeof CommentsForPullRequestDataSchema>

export const GetCommentsForPullRequestOutputSchema = z
  .object({
    commentsForPullRequestData: z
      .intersection(
        CommentsForPullRequestDataSchema,
        z.any().meta({ description: 'An array of comment objects on the pull request.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentsForPullRequestOutput' })

export type GetCommentsForPullRequestOutput = z.infer<typeof GetCommentsForPullRequestOutputSchema>

export const GetCommentsForPullRequestInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name of the repository that contains the pull request.' }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCommentsForPullRequestInput' })

export type GetCommentsForPullRequestInput = z.infer<typeof GetCommentsForPullRequestInputSchema>

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryNotAssociatedWithPullRequestException' })

export type RepositoryNotAssociatedWithPullRequestException = z.infer<
  typeof RepositoryNotAssociatedWithPullRequestExceptionSchema
>

export const GetCommitOutputSchema = z
  .object({
    commit: z.intersection(
      CommitSchema,
      z
        .any()
        .meta({
          description:
            'A commit data type object that contains information about the specified commit.',
        }),
    ),
  })
  .meta({ description: 'Represents the output of a get commit operation.' })
  .meta({ ref: 'GetCommitOutput' })

export type GetCommitOutput = z.infer<typeof GetCommitOutputSchema>

export const GetCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository to which the commit was made.' }),
    ),
    commitId: z.intersection(
      ObjectIdSchema,
      z.any().meta({ description: 'The commit ID. Commit IDs are the full SHA ID of the commit.' }),
    ),
  })
  .meta({ description: 'Represents the input of a get commit operation.' })
  .meta({ ref: 'GetCommitInput' })

export type GetCommitInput = z.infer<typeof GetCommitInputSchema>

export const CommitIdDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'CommitIdDoesNotExistException' })

export type CommitIdDoesNotExistException = z.infer<typeof CommitIdDoesNotExistExceptionSchema>

export const ModeSchema = z.string().meta({ ref: 'Mode' })

export type Mode = z.infer<typeof ModeSchema>

export const BlobMetadataSchema = z
  .object({
    blobId: z
      .intersection(ObjectIdSchema, z.any().meta({ description: 'The full ID of the blob.' }))
      .exactOptional(),
    path: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The path to the blob and associated file name, if any.' }),
      )
      .exactOptional(),
    mode: z
      .intersection(
        ModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The file mode permissions of the blob. File mode permission codes include:</p> <ul> <li> <p> <code>100644</code> indicates read/write</p> </li> <li> <p> <code>100755</code> indicates read/write/execute</p> </li> <li> <p> <code>160000</code> indicates a submodule</p> </li> <li> <p> <code>120000</code> indicates a symlink</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a specific Git blob object.' })
  .meta({ ref: 'BlobMetadata' })

export type BlobMetadata = z.infer<typeof BlobMetadataSchema>

export const DifferenceSchema = z
  .object({
    beforeBlob: z
      .intersection(
        BlobMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about a <code>beforeBlob</code> data type object, including the ID, the file mode permission code, and the path.',
          }),
      )
      .exactOptional(),
    afterBlob: z
      .intersection(
        BlobMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Information about an <code>afterBlob</code> data type object, including the ID, the file mode permission code, and the path.',
          }),
      )
      .exactOptional(),
    changeType: z
      .intersection(
        ChangeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Whether the change type of the difference is an addition (A), deletion (D), or modification (M).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a set of differences for a commit specifier.' })
  .meta({ ref: 'Difference' })

export type Difference = z.infer<typeof DifferenceSchema>

export const DifferenceListSchema = z.array(DifferenceSchema).meta({ ref: 'DifferenceList' })

export type DifferenceList = z.infer<typeof DifferenceListSchema>

export const GetDifferencesOutputSchema = z
  .object({
    differences: z
      .intersection(
        DifferenceListSchema,
        z
          .any()
          .meta({
            description:
              'A data type object that contains information about the differences, including whether the difference is added, modified, or deleted (A, D, M).',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDifferencesOutput' })

export type GetDifferencesOutput = z.infer<typeof GetDifferencesOutputSchema>

export const LimitSchema = z.int().meta({ ref: 'Limit' })

export type Limit = z.infer<typeof LimitSchema>

export const GetDifferencesInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where you want to get differences.' }),
    ),
    beforeCommitSpecifier: z
      .intersection(
        CommitNameSchema,
        z
          .any()
          .meta({
            description:
              'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
          }),
      )
      .exactOptional(),
    afterCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
        }),
    ),
    beforePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
          }),
      )
      .exactOptional(),
    afterPath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDifferencesInput' })

export type GetDifferencesInput = z.infer<typeof GetDifferencesInputSchema>

export const PathDoesNotExistExceptionSchema = z.any().meta({ ref: 'PathDoesNotExistException' })

export type PathDoesNotExistException = z.infer<typeof PathDoesNotExistExceptionSchema>

export const ObjectSizeSchema = z.int().meta({ ref: 'ObjectSize' })

export type ObjectSize = z.infer<typeof ObjectSizeSchema>

export const GetFileOutputSchema = z
  .object({
    commitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The full commit ID of the commit that contains the content returned by GetFile.',
        }),
    ),
    blobId: z.intersection(
      ObjectIdSchema,
      z.any().meta({ description: 'The blob ID of the object that represents the file content.' }),
    ),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified path to the specified file. Returns the name and extension of the file.',
        }),
    ),
    fileMode: z.intersection(
      FileModeTypeEnumSchema,
      z
        .any()
        .meta({
          description:
            '<p>The extrapolated file mode permissions of the blob. Valid values include strings such as EXECUTABLE and not numeric values.</p> <note> <p>The file mode permissions returned by this API are not the standard file mode permission values, such as 100644, but rather extrapolated values. See the supported return values.</p> </note>',
        }),
    ),
    fileSize: z.intersection(
      ObjectSizeSchema,
      z.any().meta({ description: 'The size of the contents of the file, in bytes.' }),
    ),
    fileContent: z.intersection(
      FileContentSchema,
      z
        .any()
        .meta({
          description:
            'The base-64 encoded binary data object that represents the content of the file.',
        }),
    ),
  })
  .meta({ ref: 'GetFileOutput' })

export type GetFileOutput = z.infer<typeof GetFileOutputSchema>

export const GetFileInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the file.' }),
    ),
    commitSpecifier: z
      .intersection(
        CommitNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.',
          }),
      )
      .exactOptional(),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.',
        }),
    ),
  })
  .meta({ ref: 'GetFileInput' })

export type GetFileInput = z.infer<typeof GetFileInputSchema>

export const FolderSchema = z
  .object({
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
          }),
      )
      .exactOptional(),
    absolutePath: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The fully qualified path of the folder in the repository.' }),
      )
      .exactOptional(),
    relativePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path of the specified folder from the folder where the query originated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a folder in a repository.' })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const FolderListSchema = z.array(FolderSchema).meta({ ref: 'FolderList' })

export type FolderList = z.infer<typeof FolderListSchema>

export const FileSchema = z
  .object({
    blobId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The blob ID that contains the file information.' }),
      )
      .exactOptional(),
    absolutePath: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The fully qualified path to the file in the repository.' }),
      )
      .exactOptional(),
    relativePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path of the file from the folder where the query originated.',
          }),
      )
      .exactOptional(),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a file in a repository.' })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const FileListSchema = z.array(FileSchema).meta({ ref: 'FileList' })

export type FileList = z.infer<typeof FileListSchema>

export const SymbolicLinkSchema = z
  .object({
    blobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description: 'The blob ID that contains the information about the symbolic link.',
          }),
      )
      .exactOptional(),
    absolutePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description: 'The fully qualified path to the folder that contains the symbolic link.',
          }),
      )
      .exactOptional(),
    relativePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path of the symbolic link from the folder where the query originated.',
          }),
      )
      .exactOptional(),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The file mode permissions of the blob that cotains information about the symbolic link.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a symbolic link in a repository folder.' })
  .meta({ ref: 'SymbolicLink' })

export type SymbolicLink = z.infer<typeof SymbolicLinkSchema>

export const SymbolicLinkListSchema = z.array(SymbolicLinkSchema).meta({ ref: 'SymbolicLinkList' })

export type SymbolicLinkList = z.infer<typeof SymbolicLinkListSchema>

export const SubModuleSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The commit ID that contains the reference to the submodule.' }),
      )
      .exactOptional(),
    absolutePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified path to the folder that contains the reference to the submodule.',
          }),
      )
      .exactOptional(),
    relativePath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path of the submodule from the folder where the query originated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a submodule reference in a repository folder.' })
  .meta({ ref: 'SubModule' })

export type SubModule = z.infer<typeof SubModuleSchema>

export const SubModuleListSchema = z.array(SubModuleSchema).meta({ ref: 'SubModuleList' })

export type SubModuleList = z.infer<typeof SubModuleListSchema>

export const GetFolderOutputSchema = z
  .object({
    commitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The full commit ID used as a reference for the returned version of the folder content.',
        }),
    ),
    folderPath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description: 'The fully qualified path of the folder whose contents are returned.',
        }),
    ),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
          }),
      )
      .exactOptional(),
    subFolders: z
      .intersection(
        FolderListSchema,
        z
          .any()
          .meta({
            description: 'The list of folders that exist under the specified folder, if any.',
          }),
      )
      .exactOptional(),
    files: z
      .intersection(
        FileListSchema,
        z.any().meta({ description: 'The list of files in the specified folder, if any.' }),
      )
      .exactOptional(),
    symbolicLinks: z
      .intersection(
        SymbolicLinkListSchema,
        z
          .any()
          .meta({
            description:
              'The list of symbolic links to other files and folders in the specified folder, if any.',
          }),
      )
      .exactOptional(),
    subModules: z
      .intersection(
        SubModuleListSchema,
        z.any().meta({ description: 'The list of submodules in the specified folder, if any.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetFolderOutput' })

export type GetFolderOutput = z.infer<typeof GetFolderOutputSchema>

export const GetFolderInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository.' }),
    ),
    commitSpecifier: z
      .intersection(
        CommitNameSchema,
        z
          .any()
          .meta({
            description:
              "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
          }),
      )
      .exactOptional(),
    folderPath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ',
        }),
    ),
  })
  .meta({ ref: 'GetFolderInput' })

export type GetFolderInput = z.infer<typeof GetFolderInputSchema>

export const FolderDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'FolderDoesNotExistException' })

export type FolderDoesNotExistException = z.infer<typeof FolderDoesNotExistExceptionSchema>

export const GetMergeCommitOutputSchema = z
  .object({
    sourceCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the source commit specifier that was used in the merge evaluation.',
          }),
      )
      .exactOptional(),
    destinationCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID of the destination commit specifier that was used in the merge evaluation.',
          }),
      )
      .exactOptional(),
    baseCommitId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The commit ID of the merge base.' }),
      )
      .exactOptional(),
    mergedCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The commit ID for the merge commit created when the source branch was merged into the destination branch. If the fast-forward merge strategy was used, there is no merge commit.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMergeCommitOutput' })

export type GetMergeCommitOutput = z.infer<typeof GetMergeCommitOutputSchema>

export const GetMergeCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository that contains the merge commit about which you want to get information.',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMergeCommitInput' })

export type GetMergeCommitInput = z.infer<typeof GetMergeCommitInputSchema>

export const IsMergeableSchema = z.boolean().meta({ ref: 'IsMergeable' })

export type IsMergeable = z.infer<typeof IsMergeableSchema>

export const ConflictMetadataListSchema = z
  .array(ConflictMetadataSchema)
  .meta({ ref: 'ConflictMetadataList' })

export type ConflictMetadataList = z.infer<typeof ConflictMetadataListSchema>

export const GetMergeConflictsOutputSchema = z
  .object({
    mergeable: z.intersection(
      IsMergeableSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether the code is mergeable by the specified merge option.',
        }),
    ),
    destinationCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        }),
    ),
    sourceCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the source commit specifier that was used in the merge evaluation.',
        }),
    ),
    baseCommitId: z
      .intersection(
        ObjectIdSchema,
        z.any().meta({ description: 'The commit ID of the merge base.' }),
      )
      .exactOptional(),
    conflictMetadataList: z.intersection(
      ConflictMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'A list of metadata for any conflicting files. If the specified merge strategy is FAST_FORWARD_MERGE, this list is always empty.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that can be used in a request to return the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMergeConflictsOutput' })

export type GetMergeConflictsOutput = z.infer<typeof GetMergeConflictsOutputSchema>

export const GetMergeConflictsInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where the pull request was created.' }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    mergeOption: z.intersection(
      MergeOptionTypeEnumSchema,
      z
        .any()
        .meta({ description: 'The merge option or strategy you want to use to merge the code. ' }),
    ),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    maxConflictFiles: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of files to include in the output.' }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMergeConflictsInput' })

export type GetMergeConflictsInput = z.infer<typeof GetMergeConflictsInputSchema>

export const InvalidDestinationCommitSpecifierExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidDestinationCommitSpecifierException' })

export type InvalidDestinationCommitSpecifierException = z.infer<
  typeof InvalidDestinationCommitSpecifierExceptionSchema
>

export const InvalidSourceCommitSpecifierExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidSourceCommitSpecifierException' })

export type InvalidSourceCommitSpecifierException = z.infer<
  typeof InvalidSourceCommitSpecifierExceptionSchema
>

export const MergeOptionsSchema = z.array(MergeOptionTypeEnumSchema).meta({ ref: 'MergeOptions' })

export type MergeOptions = z.infer<typeof MergeOptionsSchema>

export const GetMergeOptionsOutputSchema = z
  .object({
    mergeOptions: z.intersection(
      MergeOptionsSchema,
      z.any().meta({ description: 'The merge option or strategy used to merge the code.' }),
    ),
    sourceCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the source commit specifier that was used in the merge evaluation.',
        }),
    ),
    destinationCommitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        }),
    ),
    baseCommitId: z.intersection(
      ObjectIdSchema,
      z.any().meta({ description: 'The commit ID of the merge base.' }),
    ),
  })
  .meta({ ref: 'GetMergeOptionsOutput' })

export type GetMergeOptionsOutput = z.infer<typeof GetMergeOptionsOutputSchema>

export const GetMergeOptionsInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository that contains the commits about which you want to get merge options.',
        }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMergeOptionsInput' })

export type GetMergeOptionsInput = z.infer<typeof GetMergeOptionsInputSchema>

export const GetPullRequestOutputSchema = z
  .object({
    pullRequest: z.intersection(
      PullRequestSchema,
      z.any().meta({ description: 'Information about the specified pull request.' }),
    ),
  })
  .meta({ ref: 'GetPullRequestOutput' })

export type GetPullRequestOutput = z.infer<typeof GetPullRequestOutputSchema>

export const GetPullRequestInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
  })
  .meta({ ref: 'GetPullRequestInput' })

export type GetPullRequestInput = z.infer<typeof GetPullRequestInputSchema>

export const ApprovalSchema = z
  .object({
    userArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      )
      .exactOptional(),
    approvalState: z
      .intersection(
        ApprovalStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the approval, APPROVE or REVOKE. REVOKE states are not stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about a specific approval on a pull request.' })
  .meta({ ref: 'Approval' })

export type Approval = z.infer<typeof ApprovalSchema>

export const ApprovalListSchema = z.array(ApprovalSchema).meta({ ref: 'ApprovalList' })

export type ApprovalList = z.infer<typeof ApprovalListSchema>

export const GetPullRequestApprovalStatesOutputSchema = z
  .object({
    approvals: z
      .intersection(
        ApprovalListSchema,
        z
          .any()
          .meta({ description: 'Information about users who have approved the pull request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPullRequestApprovalStatesOutput' })

export type GetPullRequestApprovalStatesOutput = z.infer<
  typeof GetPullRequestApprovalStatesOutputSchema
>

export const GetPullRequestApprovalStatesInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z.any().meta({ description: 'The system-generated ID for the pull request.' }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The system-generated ID for the pull request revision.' }),
    ),
  })
  .meta({ ref: 'GetPullRequestApprovalStatesInput' })

export type GetPullRequestApprovalStatesInput = z.infer<
  typeof GetPullRequestApprovalStatesInputSchema
>

export const GetPullRequestOverrideStateOutputSchema = z
  .object({
    overridden: z
      .intersection(
        OverriddenSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or whether all approval rules still apply (FALSE).',
          }),
      )
      .exactOptional(),
    overrider: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPullRequestOverrideStateOutput' })

export type GetPullRequestOverrideStateOutput = z.infer<
  typeof GetPullRequestOverrideStateOutputSchema
>

export const GetPullRequestOverrideStateInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).',
        }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.',
        }),
    ),
  })
  .meta({ ref: 'GetPullRequestOverrideStateInput' })

export type GetPullRequestOverrideStateInput = z.infer<
  typeof GetPullRequestOverrideStateInputSchema
>

export const GetRepositoryOutputSchema = z
  .object({
    repositoryMetadata: z
      .intersection(
        RepositoryMetadataSchema,
        z.any().meta({ description: 'Information about the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a get repository operation.' })
  .meta({ ref: 'GetRepositoryOutput' })

export type GetRepositoryOutput = z.infer<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository to get information about.' }),
    ),
  })
  .meta({ description: 'Represents the input of a get repository operation.' })
  .meta({ ref: 'GetRepositoryInput' })

export type GetRepositoryInput = z.infer<typeof GetRepositoryInputSchema>

export const RepositoryTriggersConfigurationIdSchema = z
  .string()
  .meta({ ref: 'RepositoryTriggersConfigurationId' })

export type RepositoryTriggersConfigurationId = z.infer<
  typeof RepositoryTriggersConfigurationIdSchema
>

export const RepositoryTriggerNameSchema = z.string().meta({ ref: 'RepositoryTriggerName' })

export type RepositoryTriggerName = z.infer<typeof RepositoryTriggerNameSchema>

export const RepositoryTriggerCustomDataSchema = z
  .string()
  .meta({ ref: 'RepositoryTriggerCustomData' })

export type RepositoryTriggerCustomData = z.infer<typeof RepositoryTriggerCustomDataSchema>

export const BranchNameListSchema = z.array(BranchNameSchema).meta({ ref: 'BranchNameList' })

export type BranchNameList = z.infer<typeof BranchNameListSchema>

export const RepositoryTriggerEventEnumSchema = z
  .enum(['all', 'updateReference', 'createReference', 'deleteReference'])
  .meta({ ref: 'RepositoryTriggerEventEnum' })

export type RepositoryTriggerEventEnum = z.infer<typeof RepositoryTriggerEventEnumSchema>

export const RepositoryTriggerEventListSchema = z
  .array(RepositoryTriggerEventEnumSchema)
  .meta({ ref: 'RepositoryTriggerEventList' })

export type RepositoryTriggerEventList = z.infer<typeof RepositoryTriggerEventListSchema>

export const RepositoryTriggerSchema = z
  .object({
    name: z.intersection(
      RepositoryTriggerNameSchema,
      z.any().meta({ description: 'The name of the trigger.' }),
    ),
    destinationArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in Amazon SNS).',
        }),
    ),
    customData: z
      .intersection(
        RepositoryTriggerCustomDataSchema,
        z
          .any()
          .meta({
            description:
              'Any custom data associated with the trigger to be included in the information sent to the target of the trigger.',
          }),
      )
      .exactOptional(),
    branches: z
      .intersection(
        BranchNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The branches to be included in the trigger configuration. If you specify an empty array, the trigger applies to all branches.</p> <note> <p>Although no content is required in the array, you must include the array itself.</p> </note>',
          }),
      )
      .exactOptional(),
    events: z.intersection(
      RepositoryTriggerEventListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The repository events that cause the trigger to run actions in another service, such as sending a notification through Amazon SNS. </p> <note> <p>The valid value "all" cannot be used with any other values.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Information about a trigger for a repository.' })
  .meta({ ref: 'RepositoryTrigger' })

export type RepositoryTrigger = z.infer<typeof RepositoryTriggerSchema>

export const RepositoryTriggersListSchema = z
  .array(RepositoryTriggerSchema)
  .meta({ ref: 'RepositoryTriggersList' })

export type RepositoryTriggersList = z.infer<typeof RepositoryTriggersListSchema>

export const GetRepositoryTriggersOutputSchema = z
  .object({
    configurationId: z
      .intersection(
        RepositoryTriggersConfigurationIdSchema,
        z.any().meta({ description: 'The system-generated unique ID for the trigger.' }),
      )
      .exactOptional(),
    triggers: z
      .intersection(
        RepositoryTriggersListSchema,
        z
          .any()
          .meta({ description: 'The JSON block of configuration information for each trigger.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a get repository triggers operation.' })
  .meta({ ref: 'GetRepositoryTriggersOutput' })

export type GetRepositoryTriggersOutput = z.infer<typeof GetRepositoryTriggersOutputSchema>

export const GetRepositoryTriggersInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository for which the trigger is configured.' }),
    ),
  })
  .meta({ description: 'Represents the input of a get repository triggers operation.' })
  .meta({ ref: 'GetRepositoryTriggersInput' })

export type GetRepositoryTriggersInput = z.infer<typeof GetRepositoryTriggersInputSchema>

export const ApprovalRuleTemplateNameListSchema = z
  .array(ApprovalRuleTemplateNameSchema)
  .meta({ ref: 'ApprovalRuleTemplateNameList' })

export type ApprovalRuleTemplateNameList = z.infer<typeof ApprovalRuleTemplateNameListSchema>

export const ListApprovalRuleTemplatesOutputSchema = z
  .object({
    approvalRuleTemplateNames: z
      .intersection(
        ApprovalRuleTemplateNameListSchema,
        z
          .any()
          .meta({
            description:
              'The names of all the approval rule templates found in the AWS Region for your AWS account.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the next results of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApprovalRuleTemplatesOutput' })

export type ListApprovalRuleTemplatesOutput = z.infer<typeof ListApprovalRuleTemplatesOutputSchema>

export const ListApprovalRuleTemplatesInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApprovalRuleTemplatesInput' })

export type ListApprovalRuleTemplatesInput = z.infer<typeof ListApprovalRuleTemplatesInputSchema>

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = z
  .object({
    approvalRuleTemplateNames: z
      .intersection(
        ApprovalRuleTemplateNameListSchema,
        z
          .any()
          .meta({
            description: 'The names of all approval rule templates associated with the repository.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the next results of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryOutput' })

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput = z.infer<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository for which you want to list all associated approval rule templates.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput' })

export type ListAssociatedApprovalRuleTemplatesForRepositoryInput = z.infer<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema
>

export const ListBranchesOutputSchema = z
  .object({
    branches: z
      .intersection(
        BranchNameListSchema,
        z.any().meta({ description: 'The list of branch names.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({ description: 'An enumeration token that returns the batch of the results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a list branches operation.' })
  .meta({ ref: 'ListBranchesOutput' })

export type ListBranchesOutput = z.infer<typeof ListBranchesOutputSchema>

export const ListBranchesInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository that contains the branches.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'An enumeration token that allows the operation to batch the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a list branches operation.' })
  .meta({ ref: 'ListBranchesInput' })

export type ListBranchesInput = z.infer<typeof ListBranchesInputSchema>

export const PullRequestIdListSchema = z
  .array(PullRequestIdSchema)
  .meta({ ref: 'PullRequestIdList' })

export type PullRequestIdList = z.infer<typeof PullRequestIdListSchema>

export const ListPullRequestsOutputSchema = z
  .object({
    pullRequestIds: z.intersection(
      PullRequestIdListSchema,
      z.any().meta({ description: 'The system-generated IDs of the pull requests.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the next results of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPullRequestsOutput' })

export type ListPullRequestsOutput = z.infer<typeof ListPullRequestsOutputSchema>

export const ListPullRequestsInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository for which you want to list pull requests.',
        }),
    ),
    authorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
          }),
      )
      .exactOptional(),
    pullRequestStatus: z
      .intersection(
        PullRequestStatusEnumSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPullRequestsInput' })

export type ListPullRequestsInput = z.infer<typeof ListPullRequestsInputSchema>

export const InvalidPullRequestStatusExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidPullRequestStatusException' })

export type InvalidPullRequestStatusException = z.infer<
  typeof InvalidPullRequestStatusExceptionSchema
>

export const InvalidAuthorArnExceptionSchema = z.any().meta({ ref: 'InvalidAuthorArnException' })

export type InvalidAuthorArnException = z.infer<typeof InvalidAuthorArnExceptionSchema>

export const AuthorDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'AuthorDoesNotExistException' })

export type AuthorDoesNotExistException = z.infer<typeof AuthorDoesNotExistExceptionSchema>

export const RepositoryNameIdPairSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z.any().meta({ description: 'The name associated with the repository.' }),
      )
      .exactOptional(),
    repositoryId: z
      .intersection(
        RepositoryIdSchema,
        z.any().meta({ description: 'The ID associated with the repository.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a repository name and ID.' })
  .meta({ ref: 'RepositoryNameIdPair' })

export type RepositoryNameIdPair = z.infer<typeof RepositoryNameIdPairSchema>

export const RepositoryNameIdPairListSchema = z
  .array(RepositoryNameIdPairSchema)
  .meta({ ref: 'RepositoryNameIdPairList' })

export type RepositoryNameIdPairList = z.infer<typeof RepositoryNameIdPairListSchema>

export const ListRepositoriesOutputSchema = z
  .object({
    repositories: z
      .intersection(
        RepositoryNameIdPairListSchema,
        z
          .any()
          .meta({
            description: 'Lists the repositories called by the list repositories operation.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a list repositories operation.' })
  .meta({ ref: 'ListRepositoriesOutput' })

export type ListRepositoriesOutput = z.infer<typeof ListRepositoriesOutputSchema>

export const SortByEnumSchema = z
  .enum(['repositoryName', 'lastModifiedDate'])
  .meta({ ref: 'SortByEnum' })

export type SortByEnum = z.infer<typeof SortByEnumSchema>

export const OrderEnumSchema = z.enum(['ascending', 'descending']).meta({ ref: 'OrderEnum' })

export type OrderEnum = z.infer<typeof OrderEnumSchema>

export const ListRepositoriesInputSchema = z
  .object({
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
          }),
      )
      .exactOptional(),
    sortBy: z
      .intersection(
        SortByEnumSchema,
        z
          .any()
          .meta({
            description: 'The criteria used to sort the results of a list repositories operation.',
          }),
      )
      .exactOptional(),
    order: z
      .intersection(
        OrderEnumSchema,
        z
          .any()
          .meta({
            description: 'The order in which to sort the results of a list repositories operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a list repositories operation.' })
  .meta({ ref: 'ListRepositoriesInput' })

export type ListRepositoriesInput = z.infer<typeof ListRepositoriesInputSchema>

export const InvalidSortByExceptionSchema = z.any().meta({ ref: 'InvalidSortByException' })

export type InvalidSortByException = z.infer<typeof InvalidSortByExceptionSchema>

export const InvalidOrderExceptionSchema = z.any().meta({ ref: 'InvalidOrderException' })

export type InvalidOrderException = z.infer<typeof InvalidOrderExceptionSchema>

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = z
  .object({
    repositoryNames: z
      .intersection(
        RepositoryNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list of repository names that are associated with the specified approval rule template.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the next results of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRepositoriesForApprovalRuleTemplateOutput' })

export type ListRepositoriesForApprovalRuleTemplateOutput = z.infer<
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema
>

export const ListRepositoriesForApprovalRuleTemplateInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the approval rule template for which you want to list repositories that are associated with that template.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'A non-zero, non-negative integer used to limit the number of returned results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRepositoriesForApprovalRuleTemplateInput' })

export type ListRepositoriesForApprovalRuleTemplateInput = z.infer<
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema
>

export const ListTagsForResourceOutputSchema = z
  .object({
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description:
              'A list of tag key and value pairs associated with the specified resource.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that allows the operation to batch the next results of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = z.string().meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
        }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ResourceArnRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceArnRequiredException' })

export type ResourceArnRequiredException = z.infer<typeof ResourceArnRequiredExceptionSchema>

export const InvalidResourceArnExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidResourceArnException' })

export type InvalidResourceArnException = z.infer<typeof InvalidResourceArnExceptionSchema>

export const MergeBranchesByFastForwardOutputSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The commit ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The tree ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesByFastForwardOutput' })

export type MergeBranchesByFastForwardOutput = z.infer<
  typeof MergeBranchesByFastForwardOutputSchema
>

export const MergeBranchesByFastForwardInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where you want to merge two branches.' }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    targetBranch: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The branch where the merge is applied.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesByFastForwardInput' })

export type MergeBranchesByFastForwardInput = z.infer<typeof MergeBranchesByFastForwardInputSchema>

export const InvalidTargetBranchExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidTargetBranchException' })

export type InvalidTargetBranchException = z.infer<typeof InvalidTargetBranchExceptionSchema>

export const MergeBranchesBySquashOutputSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The commit ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The tree ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesBySquashOutput' })

export type MergeBranchesBySquashOutput = z.infer<typeof MergeBranchesBySquashOutputSchema>

export const MergeBranchesBySquashInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where you want to merge two branches.' }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    targetBranch: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The branch where the merge is applied. ' }),
      )
      .exactOptional(),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The commit message for the merge.' }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    conflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesBySquashInput' })

export type MergeBranchesBySquashInput = z.infer<typeof MergeBranchesBySquashInputSchema>

export const MergeBranchesByThreeWayOutputSchema = z
  .object({
    commitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The commit ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
    treeId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({ description: 'The tree ID of the merge in the destination or target branch.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesByThreeWayOutput' })

export type MergeBranchesByThreeWayOutput = z.infer<typeof MergeBranchesByThreeWayOutputSchema>

export const MergeBranchesByThreeWayInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where you want to merge two branches.' }),
    ),
    sourceCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    destinationCommitSpecifier: z.intersection(
      CommitNameSchema,
      z
        .any()
        .meta({
          description:
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        }),
    ),
    targetBranch: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: 'The branch where the merge is applied. ' }),
      )
      .exactOptional(),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description: 'The commit message to include in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    conflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergeBranchesByThreeWayInput' })

export type MergeBranchesByThreeWayInput = z.infer<typeof MergeBranchesByThreeWayInputSchema>

export const MergePullRequestByFastForwardOutputSchema = z
  .object({
    pullRequest: z
      .intersection(
        PullRequestSchema,
        z
          .any()
          .meta({
            description: 'Information about the specified pull request, including the merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergePullRequestByFastForwardOutput' })

export type MergePullRequestByFastForwardOutput = z.infer<
  typeof MergePullRequestByFastForwardOutputSchema
>

export const MergePullRequestByFastForwardInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where the pull request was created.' }),
    ),
    sourceCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergePullRequestByFastForwardInput' })

export type MergePullRequestByFastForwardInput = z.infer<
  typeof MergePullRequestByFastForwardInputSchema
>

export const TipOfSourceReferenceIsDifferentExceptionSchema = z
  .any()
  .meta({ ref: 'TipOfSourceReferenceIsDifferentException' })

export type TipOfSourceReferenceIsDifferentException = z.infer<
  typeof TipOfSourceReferenceIsDifferentExceptionSchema
>

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestApprovalRulesNotSatisfiedException' })

export type PullRequestApprovalRulesNotSatisfiedException = z.infer<
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema
>

export const MergePullRequestBySquashOutputSchema = z
  .object({ pullRequest: PullRequestSchema.exactOptional() })
  .meta({ ref: 'MergePullRequestBySquashOutput' })

export type MergePullRequestBySquashOutput = z.infer<typeof MergePullRequestBySquashOutputSchema>

export const MergePullRequestBySquashInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where the pull request was created.' }),
    ),
    sourceCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          }),
      )
      .exactOptional(),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description: 'The commit message to include in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    conflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergePullRequestBySquashInput' })

export type MergePullRequestBySquashInput = z.infer<typeof MergePullRequestBySquashInputSchema>

export const MergePullRequestByThreeWayOutputSchema = z
  .object({ pullRequest: PullRequestSchema.exactOptional() })
  .meta({ ref: 'MergePullRequestByThreeWayOutput' })

export type MergePullRequestByThreeWayOutput = z.infer<
  typeof MergePullRequestByThreeWayOutputSchema
>

export const MergePullRequestByThreeWayInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The name of the repository where the pull request was created.' }),
    ),
    sourceCommitId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          }),
      )
      .exactOptional(),
    conflictDetailLevel: z
      .intersection(
        ConflictDetailLevelTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          }),
      )
      .exactOptional(),
    conflictResolutionStrategy: z
      .intersection(
        ConflictResolutionStrategyTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description: 'The commit message to include in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    authorName: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          }),
      )
      .exactOptional(),
    keepEmptyFolders: z
      .intersection(
        KeepEmptyFoldersSchema,
        z
          .any()
          .meta({
            description:
              'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          }),
      )
      .exactOptional(),
    conflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'MergePullRequestByThreeWayInput' })

export type MergePullRequestByThreeWayInput = z.infer<typeof MergePullRequestByThreeWayInputSchema>

export const OverridePullRequestApprovalRulesInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.',
        }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.',
        }),
    ),
    overrideStatus: z.intersection(
      OverrideStatusSchema,
      z
        .any()
        .meta({
          description:
            'Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.',
        }),
    ),
  })
  .meta({ ref: 'OverridePullRequestApprovalRulesInput' })

export type OverridePullRequestApprovalRulesInput = z.infer<
  typeof OverridePullRequestApprovalRulesInputSchema
>

export const InvalidOverrideStatusExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidOverrideStatusException' })

export type InvalidOverrideStatusException = z.infer<typeof InvalidOverrideStatusExceptionSchema>

export const OverrideStatusRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'OverrideStatusRequiredException' })

export type OverrideStatusRequiredException = z.infer<typeof OverrideStatusRequiredExceptionSchema>

export const OverrideAlreadySetExceptionSchema = z
  .any()
  .meta({ ref: 'OverrideAlreadySetException' })

export type OverrideAlreadySetException = z.infer<typeof OverrideAlreadySetExceptionSchema>

export const PostCommentForComparedCommitOutputSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository where you posted a comment on the comparison between commits.',
          }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'In the directionality you established, the full commit ID of the before commit.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'In the directionality you established, the full commit ID of the after commit.',
          }),
      )
      .exactOptional(),
    beforeBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description: 'In the directionality you established, the blob ID of the before blob.',
          }),
      )
      .exactOptional(),
    afterBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description: 'In the directionality you established, the blob ID of the after blob.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({
            description: 'The location of the comment in the comparison between the two commits.',
          }),
      )
      .exactOptional(),
    comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'The content of the comment you posted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PostCommentForComparedCommitOutput' })

export type PostCommentForComparedCommitOutput = z.infer<
  typeof PostCommentForComparedCommitOutputSchema
>

export const PostCommentForComparedCommitInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository where you want to post a comment on the comparison between commits.',
        }),
    ),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.',
          }),
      )
      .exactOptional(),
    afterCommitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description:
            'To establish the directionality of the comparison, the full commit ID of the after commit.',
        }),
    ),
    location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'The location of the comparison where you want to comment.' }),
      )
      .exactOptional(),
    content: z.intersection(
      ContentSchema,
      z.any().meta({ description: 'The content of the comment you want to make.' }),
    ),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PostCommentForComparedCommitInput' })

export type PostCommentForComparedCommitInput = z.infer<
  typeof PostCommentForComparedCommitInputSchema
>

export const CommentContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'CommentContentRequiredException' })

export type CommentContentRequiredException = z.infer<typeof CommentContentRequiredExceptionSchema>

export const CommentContentSizeLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'CommentContentSizeLimitExceededException' })

export type CommentContentSizeLimitExceededException = z.infer<
  typeof CommentContentSizeLimitExceededExceptionSchema
>

export const InvalidFileLocationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidFileLocationException' })

export type InvalidFileLocationException = z.infer<typeof InvalidFileLocationExceptionSchema>

export const InvalidRelativeFileVersionEnumExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRelativeFileVersionEnumException' })

export type InvalidRelativeFileVersionEnumException = z.infer<
  typeof InvalidRelativeFileVersionEnumExceptionSchema
>

export const InvalidFilePositionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidFilePositionException' })

export type InvalidFilePositionException = z.infer<typeof InvalidFilePositionExceptionSchema>

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = z
  .any()
  .meta({ ref: 'BeforeCommitIdAndAfterCommitIdAreSameException' })

export type BeforeCommitIdAndAfterCommitIdAreSameException = z.infer<
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema
>

export const PostCommentForPullRequestOutputSchema = z
  .object({
    repositoryName: z
      .intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the repository where you posted a comment on a pull request.',
          }),
      )
      .exactOptional(),
    pullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The system-generated ID of the pull request. ' }),
      )
      .exactOptional(),
    beforeCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the source branch used to create the pull request, or in the case of an updated pull request, the full commit ID of the commit used to update the pull request.',
          }),
      )
      .exactOptional(),
    afterCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The full commit ID of the commit in the destination branch where the pull request is merged.',
          }),
      )
      .exactOptional(),
    beforeBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'In the directionality of the pull request, the blob ID of the before blob.',
          }),
      )
      .exactOptional(),
    afterBlobId: z
      .intersection(
        ObjectIdSchema,
        z
          .any()
          .meta({
            description:
              'In the directionality of the pull request, the blob ID of the after blob.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationSchema,
        z.any().meta({ description: 'The location of the change where you posted your comment.' }),
      )
      .exactOptional(),
    comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'The content of the comment you posted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PostCommentForPullRequestOutput' })

export type PostCommentForPullRequestOutput = z.infer<typeof PostCommentForPullRequestOutputSchema>

export const PostCommentForPullRequestInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository where you want to post a comment on a pull request.',
        }),
    ),
    beforeCommitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description:
            'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
        }),
    ),
    afterCommitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description:
            'The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.',
        }),
    ),
    location: z
      .intersection(
        LocationSchema,
        z
          .any()
          .meta({
            description:
              'The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.',
          }),
      )
      .exactOptional(),
    content: z.intersection(
      ContentSchema,
      z.any().meta({ description: 'The content of your comment on the change.' }),
    ),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PostCommentForPullRequestInput' })

export type PostCommentForPullRequestInput = z.infer<typeof PostCommentForPullRequestInputSchema>

export const PostCommentReplyOutputSchema = z
  .object({
    comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'Information about the reply to a comment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PostCommentReplyOutput' })

export type PostCommentReplyOutput = z.infer<typeof PostCommentReplyOutputSchema>

export const PostCommentReplyInputSchema = z
  .object({
    inReplyTo: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        }),
    ),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          }),
      )
      .exactOptional(),
    content: z.intersection(
      ContentSchema,
      z.any().meta({ description: 'The contents of your reply to a comment.' }),
    ),
  })
  .meta({ ref: 'PostCommentReplyInput' })

export type PostCommentReplyInput = z.infer<typeof PostCommentReplyInputSchema>

export const PutCommentReactionInputSchema = z
  .object({
    commentId: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the comment to which you want to add or update a reaction.',
        }),
    ),
    reactionValue: z.intersection(
      ReactionValueSchema,
      z
        .any()
        .meta({
          description:
            'The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table">AWS CodeCommit User Guide</a>.',
        }),
    ),
  })
  .meta({ ref: 'PutCommentReactionInput' })

export type PutCommentReactionInput = z.infer<typeof PutCommentReactionInputSchema>

export const InvalidReactionValueExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidReactionValueException' })

export type InvalidReactionValueException = z.infer<typeof InvalidReactionValueExceptionSchema>

export const ReactionValueRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ReactionValueRequiredException' })

export type ReactionValueRequiredException = z.infer<typeof ReactionValueRequiredExceptionSchema>

export const ReactionLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ReactionLimitExceededException' })

export type ReactionLimitExceededException = z.infer<typeof ReactionLimitExceededExceptionSchema>

export const PutFileOutputSchema = z
  .object({
    commitId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({ description: 'The full SHA ID of the commit that contains this file change.' }),
    ),
    blobId: z.intersection(
      ObjectIdSchema,
      z.any().meta({ description: 'The ID of the blob, which is its SHA-1 pointer.' }),
    ),
    treeId: z.intersection(
      ObjectIdSchema,
      z
        .any()
        .meta({
          description:
            'The full SHA-1 pointer of the tree information for the commit that contains this file change.',
        }),
    ),
  })
  .meta({ ref: 'PutFileOutput' })

export type PutFileOutput = z.infer<typeof PutFileOutputSchema>

export const PutFileInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository where you want to add or update the file.',
        }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.',
        }),
    ),
    fileContent: z.intersection(
      FileContentSchema,
      z.any().meta({ description: 'The content of the file, in binary object format. ' }),
    ),
    filePath: z.intersection(
      PathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>',
        }),
    ),
    fileMode: z
      .intersection(
        FileModeTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The file mode permissions of the blob. Valid file mode permissions are listed here.',
          }),
      )
      .exactOptional(),
    parentCommitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({ description: 'An email address for the person adding or updating the file.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutFileInput' })

export type PutFileInput = z.infer<typeof PutFileInputSchema>

export const FileContentRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'FileContentRequiredException' })

export type FileContentRequiredException = z.infer<typeof FileContentRequiredExceptionSchema>

export const SameFileContentExceptionSchema = z.any().meta({ ref: 'SameFileContentException' })

export type SameFileContentException = z.infer<typeof SameFileContentExceptionSchema>

export const PutRepositoryTriggersOutputSchema = z
  .object({
    configurationId: z
      .intersection(
        RepositoryTriggersConfigurationIdSchema,
        z
          .any()
          .meta({
            description: 'The system-generated unique ID for the create or update operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a put repository triggers operation.' })
  .meta({ ref: 'PutRepositoryTriggersOutput' })

export type PutRepositoryTriggersOutput = z.infer<typeof PutRepositoryTriggersOutputSchema>

export const PutRepositoryTriggersInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository where you want to create or update the trigger.',
        }),
    ),
    triggers: z.intersection(
      RepositoryTriggersListSchema,
      z
        .any()
        .meta({ description: 'The JSON block of configuration information for each trigger.' }),
    ),
  })
  .meta({ description: 'Represents the input of a put repository triggers operation.' })
  .meta({ ref: 'PutRepositoryTriggersInput' })

export type PutRepositoryTriggersInput = z.infer<typeof PutRepositoryTriggersInputSchema>

export const RepositoryTriggersListRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryTriggersListRequiredException' })

export type RepositoryTriggersListRequiredException = z.infer<
  typeof RepositoryTriggersListRequiredExceptionSchema
>

export const MaximumRepositoryTriggersExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumRepositoryTriggersExceededException' })

export type MaximumRepositoryTriggersExceededException = z.infer<
  typeof MaximumRepositoryTriggersExceededExceptionSchema
>

export const InvalidRepositoryTriggerNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerNameException' })

export type InvalidRepositoryTriggerNameException = z.infer<
  typeof InvalidRepositoryTriggerNameExceptionSchema
>

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerDestinationArnException' })

export type InvalidRepositoryTriggerDestinationArnException = z.infer<
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema
>

export const InvalidRepositoryTriggerRegionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerRegionException' })

export type InvalidRepositoryTriggerRegionException = z.infer<
  typeof InvalidRepositoryTriggerRegionExceptionSchema
>

export const InvalidRepositoryTriggerCustomDataExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerCustomDataException' })

export type InvalidRepositoryTriggerCustomDataException = z.infer<
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema
>

export const MaximumBranchesExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumBranchesExceededException' })

export type MaximumBranchesExceededException = z.infer<
  typeof MaximumBranchesExceededExceptionSchema
>

export const InvalidRepositoryTriggerBranchNameExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerBranchNameException' })

export type InvalidRepositoryTriggerBranchNameException = z.infer<
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema
>

export const InvalidRepositoryTriggerEventsExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRepositoryTriggerEventsException' })

export type InvalidRepositoryTriggerEventsException = z.infer<
  typeof InvalidRepositoryTriggerEventsExceptionSchema
>

export const RepositoryTriggerNameRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryTriggerNameRequiredException' })

export type RepositoryTriggerNameRequiredException = z.infer<
  typeof RepositoryTriggerNameRequiredExceptionSchema
>

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryTriggerDestinationArnRequiredException' })

export type RepositoryTriggerDestinationArnRequiredException = z.infer<
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema
>

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryTriggerBranchNameListRequiredException' })

export type RepositoryTriggerBranchNameListRequiredException = z.infer<
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema
>

export const RepositoryTriggerEventsListRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'RepositoryTriggerEventsListRequiredException' })

export type RepositoryTriggerEventsListRequiredException = z.infer<
  typeof RepositoryTriggerEventsListRequiredExceptionSchema
>

export const TagResourceInputSchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
        }),
    ),
    tags: z.intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The key-value pair to use when tagging this repository.' }),
    ),
  })
  .meta({ ref: 'TagResourceInput' })

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const TagsMapRequiredExceptionSchema = z.any().meta({ ref: 'TagsMapRequiredException' })

export type TagsMapRequiredException = z.infer<typeof TagsMapRequiredExceptionSchema>

export const RepositoryTriggerNameListSchema = z
  .array(RepositoryTriggerNameSchema)
  .meta({ ref: 'RepositoryTriggerNameList' })

export type RepositoryTriggerNameList = z.infer<typeof RepositoryTriggerNameListSchema>

export const RepositoryTriggerExecutionFailureMessageSchema = z
  .string()
  .meta({ ref: 'RepositoryTriggerExecutionFailureMessage' })

export type RepositoryTriggerExecutionFailureMessage = z.infer<
  typeof RepositoryTriggerExecutionFailureMessageSchema
>

export const RepositoryTriggerExecutionFailureSchema = z
  .object({
    trigger: z
      .intersection(
        RepositoryTriggerNameSchema,
        z.any().meta({ description: 'The name of the trigger that did not run.' }),
      )
      .exactOptional(),
    failureMessage: z
      .intersection(
        RepositoryTriggerExecutionFailureMessageSchema,
        z.any().meta({ description: 'Message information about the trigger that did not run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A trigger failed to run.' })
  .meta({ ref: 'RepositoryTriggerExecutionFailure' })

export type RepositoryTriggerExecutionFailure = z.infer<
  typeof RepositoryTriggerExecutionFailureSchema
>

export const RepositoryTriggerExecutionFailureListSchema = z
  .array(RepositoryTriggerExecutionFailureSchema)
  .meta({ ref: 'RepositoryTriggerExecutionFailureList' })

export type RepositoryTriggerExecutionFailureList = z.infer<
  typeof RepositoryTriggerExecutionFailureListSchema
>

export const TestRepositoryTriggersOutputSchema = z
  .object({
    successfulExecutions: z
      .intersection(
        RepositoryTriggerNameListSchema,
        z
          .any()
          .meta({
            description:
              'The list of triggers that were successfully tested. This list provides the names of the triggers that were successfully tested, separated by commas.',
          }),
      )
      .exactOptional(),
    failedExecutions: z
      .intersection(
        RepositoryTriggerExecutionFailureListSchema,
        z
          .any()
          .meta({
            description:
              'The list of triggers that were not tested. This list provides the names of the triggers that could not be tested, separated by commas.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a test repository triggers operation.' })
  .meta({ ref: 'TestRepositoryTriggersOutput' })

export type TestRepositoryTriggersOutput = z.infer<typeof TestRepositoryTriggersOutputSchema>

export const TestRepositoryTriggersInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The name of the repository in which to test the triggers.' }),
    ),
    triggers: z.intersection(
      RepositoryTriggersListSchema,
      z.any().meta({ description: 'The list of triggers to test.' }),
    ),
  })
  .meta({ description: 'Represents the input of a test repository triggers operation.' })
  .meta({ ref: 'TestRepositoryTriggersInput' })

export type TestRepositoryTriggersInput = z.infer<typeof TestRepositoryTriggersInputSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeysListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeysList' })

export type TagKeysList = z.infer<typeof TagKeysListSchema>

export const UntagResourceInputSchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to which you want to remove tags.',
        }),
    ),
    tagKeys: z.intersection(
      TagKeysListSchema,
      z
        .any()
        .meta({
          description: 'The tag key for each tag that you want to remove from the resource.',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceInput' })

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const TagKeysListRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'TagKeysListRequiredException' })

export type TagKeysListRequiredException = z.infer<typeof TagKeysListRequiredExceptionSchema>

export const InvalidTagKeysListExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidTagKeysListException' })

export type InvalidTagKeysListException = z.infer<typeof InvalidTagKeysListExceptionSchema>

export const UpdateApprovalRuleTemplateContentOutputSchema = z
  .object({ approvalRuleTemplate: ApprovalRuleTemplateSchema })
  .meta({ ref: 'UpdateApprovalRuleTemplateContentOutput' })

export type UpdateApprovalRuleTemplateContentOutput = z.infer<
  typeof UpdateApprovalRuleTemplateContentOutputSchema
>

export const UpdateApprovalRuleTemplateContentInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the approval rule template where you want to update the content of the rule. ',
        }),
    ),
    newRuleContent: z.intersection(
      ApprovalRuleTemplateContentSchema,
      z
        .any()
        .meta({
          description:
            'The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.',
        }),
    ),
    existingRuleContentSha256: z
      .intersection(
        RuleContentSha256Schema,
        z
          .any()
          .meta({
            description:
              'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateApprovalRuleTemplateContentInput' })

export type UpdateApprovalRuleTemplateContentInput = z.infer<
  typeof UpdateApprovalRuleTemplateContentInputSchema
>

export const InvalidRuleContentSha256ExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidRuleContentSha256Exception' })

export type InvalidRuleContentSha256Exception = z.infer<
  typeof InvalidRuleContentSha256ExceptionSchema
>

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = z
  .object({
    approvalRuleTemplate: z.intersection(
      ApprovalRuleTemplateSchema,
      z
        .any()
        .meta({ description: 'The structure and content of the updated approval rule template.' }),
    ),
  })
  .meta({ ref: 'UpdateApprovalRuleTemplateDescriptionOutput' })

export type UpdateApprovalRuleTemplateDescriptionOutput = z.infer<
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema
>

export const UpdateApprovalRuleTemplateDescriptionInputSchema = z
  .object({
    approvalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the template for which you want to update the description.',
        }),
    ),
    approvalRuleTemplateDescription: z.intersection(
      ApprovalRuleTemplateDescriptionSchema,
      z.any().meta({ description: 'The updated description of the approval rule template.' }),
    ),
  })
  .meta({ ref: 'UpdateApprovalRuleTemplateDescriptionInput' })

export type UpdateApprovalRuleTemplateDescriptionInput = z.infer<
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema
>

export const UpdateApprovalRuleTemplateNameOutputSchema = z
  .object({
    approvalRuleTemplate: z.intersection(
      ApprovalRuleTemplateSchema,
      z
        .any()
        .meta({ description: 'The structure and content of the updated approval rule template.' }),
    ),
  })
  .meta({ ref: 'UpdateApprovalRuleTemplateNameOutput' })

export type UpdateApprovalRuleTemplateNameOutput = z.infer<
  typeof UpdateApprovalRuleTemplateNameOutputSchema
>

export const UpdateApprovalRuleTemplateNameInputSchema = z
  .object({
    oldApprovalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z.any().meta({ description: 'The current name of the approval rule template.' }),
    ),
    newApprovalRuleTemplateName: z.intersection(
      ApprovalRuleTemplateNameSchema,
      z
        .any()
        .meta({ description: 'The new name you want to apply to the approval rule template.' }),
    ),
  })
  .meta({ ref: 'UpdateApprovalRuleTemplateNameInput' })

export type UpdateApprovalRuleTemplateNameInput = z.infer<
  typeof UpdateApprovalRuleTemplateNameInputSchema
>

export const UpdateCommentOutputSchema = z
  .object({
    comment: z
      .intersection(
        CommentSchema,
        z.any().meta({ description: 'Information about the updated comment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateCommentOutput' })

export type UpdateCommentOutput = z.infer<typeof UpdateCommentOutputSchema>

export const UpdateCommentInputSchema = z
  .object({
    commentId: z.intersection(
      CommentIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        }),
    ),
    content: z.intersection(
      ContentSchema,
      z
        .any()
        .meta({
          description: 'The updated content to replace the existing content of the comment.',
        }),
    ),
  })
  .meta({ ref: 'UpdateCommentInput' })

export type UpdateCommentInput = z.infer<typeof UpdateCommentInputSchema>

export const CommentNotCreatedByCallerExceptionSchema = z
  .any()
  .meta({ ref: 'CommentNotCreatedByCallerException' })

export type CommentNotCreatedByCallerException = z.infer<
  typeof CommentNotCreatedByCallerExceptionSchema
>

export const UpdateDefaultBranchInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the repository to set or change the default branch for.',
        }),
    ),
    defaultBranchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: 'The name of the branch to set as the default.' }),
    ),
  })
  .meta({ description: 'Represents the input of an update default branch operation.' })
  .meta({ ref: 'UpdateDefaultBranchInput' })

export type UpdateDefaultBranchInput = z.infer<typeof UpdateDefaultBranchInputSchema>

export const UpdatePullRequestApprovalRuleContentOutputSchema = z
  .object({
    approvalRule: z.intersection(
      ApprovalRuleSchema,
      z.any().meta({ description: 'Information about the updated approval rule.' }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestApprovalRuleContentOutput' })

export type UpdatePullRequestApprovalRuleContentOutput = z.infer<
  typeof UpdatePullRequestApprovalRuleContentOutputSchema
>

export const UpdatePullRequestApprovalRuleContentInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z.any().meta({ description: 'The system-generated ID of the pull request.' }),
    ),
    approvalRuleName: z.intersection(
      ApprovalRuleNameSchema,
      z.any().meta({ description: 'The name of the approval rule you want to update.' }),
    ),
    existingRuleContentSha256: z
      .intersection(
        RuleContentSha256Schema,
        z
          .any()
          .meta({
            description:
              'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
          }),
      )
      .exactOptional(),
    newRuleContent: z.intersection(
      ApprovalRuleContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestApprovalRuleContentInput' })

export type UpdatePullRequestApprovalRuleContentInput = z.infer<
  typeof UpdatePullRequestApprovalRuleContentInputSchema
>

export const ApprovalRuleDoesNotExistExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalRuleDoesNotExistException' })

export type ApprovalRuleDoesNotExistException = z.infer<
  typeof ApprovalRuleDoesNotExistExceptionSchema
>

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = z
  .any()
  .meta({ ref: 'CannotModifyApprovalRuleFromTemplateException' })

export type CannotModifyApprovalRuleFromTemplateException = z.infer<
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema
>

export const UpdatePullRequestApprovalStateInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z.any().meta({ description: 'The system-generated ID of the pull request.' }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z.any().meta({ description: 'The system-generated ID of the revision.' }),
    ),
    approvalState: z.intersection(
      ApprovalStateSchema,
      z
        .any()
        .meta({
          description: 'The approval state to associate with the user on the pull request.',
        }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestApprovalStateInput' })

export type UpdatePullRequestApprovalStateInput = z.infer<
  typeof UpdatePullRequestApprovalStateInputSchema
>

export const InvalidApprovalStateExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApprovalStateException' })

export type InvalidApprovalStateException = z.infer<typeof InvalidApprovalStateExceptionSchema>

export const ApprovalStateRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'ApprovalStateRequiredException' })

export type ApprovalStateRequiredException = z.infer<typeof ApprovalStateRequiredExceptionSchema>

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestCannotBeApprovedByAuthorException' })

export type PullRequestCannotBeApprovedByAuthorException = z.infer<
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema
>

export const MaximumNumberOfApprovalsExceededExceptionSchema = z
  .any()
  .meta({ ref: 'MaximumNumberOfApprovalsExceededException' })

export type MaximumNumberOfApprovalsExceededException = z.infer<
  typeof MaximumNumberOfApprovalsExceededExceptionSchema
>

export const UpdatePullRequestDescriptionOutputSchema = z
  .object({
    pullRequest: z.intersection(
      PullRequestSchema,
      z.any().meta({ description: 'Information about the updated pull request.' }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestDescriptionOutput' })

export type UpdatePullRequestDescriptionOutput = z.infer<
  typeof UpdatePullRequestDescriptionOutputSchema
>

export const UpdatePullRequestDescriptionInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    description: z.intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The updated content of the description for the pull request. This content replaces the existing description.',
        }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestDescriptionInput' })

export type UpdatePullRequestDescriptionInput = z.infer<
  typeof UpdatePullRequestDescriptionInputSchema
>

export const UpdatePullRequestStatusOutputSchema = z
  .object({
    pullRequest: z.intersection(
      PullRequestSchema,
      z.any().meta({ description: 'Information about the pull request.' }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestStatusOutput' })

export type UpdatePullRequestStatusOutput = z.infer<typeof UpdatePullRequestStatusOutputSchema>

export const UpdatePullRequestStatusInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    pullRequestStatus: z.intersection(
      PullRequestStatusEnumSchema,
      z
        .any()
        .meta({
          description:
            'The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.',
        }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestStatusInput' })

export type UpdatePullRequestStatusInput = z.infer<typeof UpdatePullRequestStatusInputSchema>

export const InvalidPullRequestStatusUpdateExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidPullRequestStatusUpdateException' })

export type InvalidPullRequestStatusUpdateException = z.infer<
  typeof InvalidPullRequestStatusUpdateExceptionSchema
>

export const PullRequestStatusRequiredExceptionSchema = z
  .any()
  .meta({ ref: 'PullRequestStatusRequiredException' })

export type PullRequestStatusRequiredException = z.infer<
  typeof PullRequestStatusRequiredExceptionSchema
>

export const UpdatePullRequestTitleOutputSchema = z
  .object({
    pullRequest: z.intersection(
      PullRequestSchema,
      z.any().meta({ description: 'Information about the updated pull request.' }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestTitleOutput' })

export type UpdatePullRequestTitleOutput = z.infer<typeof UpdatePullRequestTitleOutputSchema>

export const UpdatePullRequestTitleInputSchema = z
  .object({
    pullRequestId: z.intersection(
      PullRequestIdSchema,
      z
        .any()
        .meta({
          description:
            'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        }),
    ),
    title: z.intersection(
      TitleSchema,
      z
        .any()
        .meta({
          description: 'The updated title of the pull request. This replaces the existing title.',
        }),
    ),
  })
  .meta({ ref: 'UpdatePullRequestTitleInput' })

export type UpdatePullRequestTitleInput = z.infer<typeof UpdatePullRequestTitleInputSchema>

export const UpdateRepositoryDescriptionInputSchema = z
  .object({
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository to set or change the comment or description for.',
        }),
    ),
    repositoryDescription: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an update repository description operation.' })
  .meta({ ref: 'UpdateRepositoryDescriptionInput' })

export type UpdateRepositoryDescriptionInput = z.infer<
  typeof UpdateRepositoryDescriptionInputSchema
>

export const UpdateRepositoryNameInputSchema = z
  .object({
    oldName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The current name of the repository.' }),
    ),
    newName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The new name for the repository.' }),
    ),
  })
  .meta({ description: 'Represents the input of an update repository description operation.' })
  .meta({ ref: 'UpdateRepositoryNameInput' })

export type UpdateRepositoryNameInput = z.infer<typeof UpdateRepositoryNameInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
