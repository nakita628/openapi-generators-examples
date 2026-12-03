import { t } from 'elysia'

export const ApprovalRuleTemplateNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const RepositoryNameSchema = t.String({
  pattern: '[\\w\\.-]+',
  minLength: 1,
  maxLength: 100,
})

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'AssociateApprovalRuleTemplateWithRepositoryInput' },
)

export const ApprovalRuleTemplateNameRequiredExceptionSchema = t.Unknown()

export const InvalidApprovalRuleTemplateNameExceptionSchema = t.Unknown()

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = t.Unknown()

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = t.Unknown()

export const RepositoryNameRequiredExceptionSchema = t.Unknown()

export const InvalidRepositoryNameExceptionSchema = t.Unknown()

export const RepositoryDoesNotExistExceptionSchema = t.Unknown()

export const EncryptionIntegrityChecksFailedExceptionSchema = t.Unknown()

export const EncryptionKeyAccessDeniedExceptionSchema = t.Unknown()

export const EncryptionKeyDisabledExceptionSchema = t.Unknown()

export const EncryptionKeyNotFoundExceptionSchema = t.Unknown()

export const EncryptionKeyUnavailableExceptionSchema = t.Unknown()

export const RepositoryNameListSchema = t.Array(RepositoryNameSchema)

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  },
)

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = t.Array(
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
)

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = t.Object({
  associatedRepositoryNames: t.Intersect([RepositoryNameListSchema, t.Unknown()]),
  errors: t.Intersect([
    BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
    t.Unknown(),
  ]),
})

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    repositoryNames: t.Intersect([RepositoryNameListSchema, t.Unknown()]),
  },
  { title: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput' },
)

export const RepositoryNamesRequiredExceptionSchema = t.Unknown()

export const MaximumRepositoryNamesExceededExceptionSchema = t.Unknown()

export const PathSchema = t.String()

export const FileSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const FileSizesSchema = t.Object(
  {
    source: t.Optional(t.Intersect([FileSizeSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([FileSizeSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([FileSizeSchema, t.Unknown()])),
  },
  { description: 'Information about the size of files in a merge or pull request.' },
)

export const FileModeTypeEnumSchema = t.UnionEnum(['EXECUTABLE', 'NORMAL', 'SYMLINK'], {
  default: undefined,
})

export const FileModesSchema = t.Object(
  {
    source: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Information about file modes in a merge or pull request.' },
)

export const ObjectTypeEnumSchema = t.UnionEnum(
  ['FILE', 'DIRECTORY', 'GIT_LINK', 'SYMBOLIC_LINK'],
  { default: undefined },
)

export const ObjectTypesSchema = t.Object(
  {
    source: t.Optional(t.Intersect([ObjectTypeEnumSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([ObjectTypeEnumSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([ObjectTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Information about the type of an object in a merge operation.' },
)

export const NumberOfConflictsSchema = t.Integer({ maximum: 9007199254740991 })

export const CapitalBooleanSchema = t.Boolean()

export const IsBinaryFileSchema = t.Object(
  {
    source: t.Optional(t.Intersect([CapitalBooleanSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([CapitalBooleanSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([CapitalBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Information about whether a file is binary or textual in a merge or pull request operation.',
  },
)

export const IsContentConflictSchema = t.Boolean()

export const IsFileModeConflictSchema = t.Boolean()

export const IsObjectTypeConflictSchema = t.Boolean()

export const ChangeTypeEnumSchema = t.UnionEnum(['A', 'M', 'D'], { default: undefined })

export const MergeOperationsSchema = t.Object(
  {
    source: t.Optional(t.Intersect([ChangeTypeEnumSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([ChangeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Information about the file operation conflicts in a merge operation.' },
)

export const ConflictMetadataSchema = t.Object(
  {
    filePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    fileSizes: t.Optional(t.Intersect([FileSizesSchema, t.Unknown()])),
    fileModes: t.Optional(t.Intersect([FileModesSchema, t.Unknown()])),
    objectTypes: t.Optional(t.Intersect([ObjectTypesSchema, t.Unknown()])),
    numberOfConflicts: t.Optional(t.Intersect([NumberOfConflictsSchema, t.Unknown()])),
    isBinaryFile: t.Optional(t.Intersect([IsBinaryFileSchema, t.Unknown()])),
    contentConflict: t.Optional(t.Intersect([IsContentConflictSchema, t.Unknown()])),
    fileModeConflict: t.Optional(t.Intersect([IsFileModeConflictSchema, t.Unknown()])),
    objectTypeConflict: t.Optional(t.Intersect([IsObjectTypeConflictSchema, t.Unknown()])),
    mergeOperations: t.Optional(t.Intersect([MergeOperationsSchema, t.Unknown()])),
  },
  { description: 'Information about the metadata for a conflict in a merge operation.' },
)

export const IsHunkConflictSchema = t.Boolean()

export const LineNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const HunkContentSchema = t.String()

export const MergeHunkDetailSchema = t.Object(
  {
    startLine: t.Optional(t.Intersect([LineNumberSchema, t.Unknown()])),
    endLine: t.Optional(t.Intersect([LineNumberSchema, t.Unknown()])),
    hunkContent: t.Optional(t.Intersect([HunkContentSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
  },
)

export const MergeHunkSchema = t.Object(
  {
    isConflict: t.Optional(t.Intersect([IsHunkConflictSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([MergeHunkDetailSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([MergeHunkDetailSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([MergeHunkDetailSchema, t.Unknown()])),
  },
  { description: 'Information about merge hunks in a merge or pull request operation.' },
)

export const MergeHunksSchema = t.Array(MergeHunkSchema)

export const ConflictSchema = t.Object(
  {
    conflictMetadata: t.Optional(t.Intersect([ConflictMetadataSchema, t.Unknown()])),
    mergeHunks: t.Optional(t.Intersect([MergeHunksSchema, t.Unknown()])),
  },
  { description: 'Information about conflicts in a merge operation.' },
)

export const ConflictsSchema = t.Array(ConflictSchema)

export const NextTokenSchema = t.String()

export const ExceptionNameSchema = t.String()

export const MessageSchema = t.String()

export const BatchDescribeMergeConflictsErrorSchema = t.Object(
  {
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    exceptionName: t.Intersect([ExceptionNameSchema, t.Unknown()]),
    message: t.Intersect([MessageSchema, t.Unknown()]),
  },
  { description: 'Returns information about errors in a BatchDescribeMergeConflicts operation.' },
)

export const BatchDescribeMergeConflictsErrorsSchema = t.Array(
  BatchDescribeMergeConflictsErrorSchema,
)

export const ObjectIdSchema = t.String()

export const BatchDescribeMergeConflictsOutputSchema = t.Object({
  conflicts: t.Intersect([ConflictsSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([BatchDescribeMergeConflictsErrorsSchema, t.Unknown()])),
  destinationCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  sourceCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  baseCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const CommitNameSchema = t.String()

export const MergeOptionTypeEnumSchema = t.UnionEnum(
  ['FAST_FORWARD_MERGE', 'SQUASH_MERGE', 'THREE_WAY_MERGE'],
  { default: undefined },
)

export const MaxResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const FilePathsSchema = t.Array(PathSchema)

export const ConflictDetailLevelTypeEnumSchema = t.UnionEnum(['FILE_LEVEL', 'LINE_LEVEL'], {
  default: undefined,
})

export const ConflictResolutionStrategyTypeEnumSchema = t.UnionEnum(
  ['NONE', 'ACCEPT_SOURCE', 'ACCEPT_DESTINATION', 'AUTOMERGE'],
  { default: undefined },
)

export const BatchDescribeMergeConflictsInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    mergeOption: t.Intersect([MergeOptionTypeEnumSchema, t.Unknown()]),
    maxMergeHunks: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    maxConflictFiles: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filePaths: t.Optional(t.Intersect([FilePathsSchema, t.Unknown()])),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'BatchDescribeMergeConflictsInput' },
)

export const MergeOptionRequiredExceptionSchema = t.Unknown()

export const InvalidMergeOptionExceptionSchema = t.Unknown()

export const InvalidContinuationTokenExceptionSchema = t.Unknown()

export const CommitRequiredExceptionSchema = t.Unknown()

export const CommitDoesNotExistExceptionSchema = t.Unknown()

export const InvalidCommitExceptionSchema = t.Unknown()

export const TipsDivergenceExceededExceptionSchema = t.Unknown()

export const InvalidMaxConflictFilesExceptionSchema = t.Unknown()

export const InvalidMaxMergeHunksExceptionSchema = t.Unknown()

export const InvalidConflictDetailLevelExceptionSchema = t.Unknown()

export const InvalidConflictResolutionStrategyExceptionSchema = t.Unknown()

export const MaximumFileContentToLoadExceededExceptionSchema = t.Unknown()

export const MaximumItemsToCompareExceededExceptionSchema = t.Unknown()

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  },
)

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = t.Array(
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
)

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = t.Object({
  disassociatedRepositoryNames: t.Intersect([RepositoryNameListSchema, t.Unknown()]),
  errors: t.Intersect([
    BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
    t.Unknown(),
  ]),
})

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    repositoryNames: t.Intersect([RepositoryNameListSchema, t.Unknown()]),
  },
  { title: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput' },
)

export const ParentListSchema = t.Array(ObjectIdSchema)

export const NameSchema = t.String()

export const EmailSchema = t.String()

export const DateSchema = t.String()

export const UserInfoSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    date: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Information about the user who made a specified commit.' },
)

export const AdditionalDataSchema = t.String()

export const CommitSchema = t.Object(
  {
    commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    parents: t.Optional(t.Intersect([ParentListSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    author: t.Optional(t.Intersect([UserInfoSchema, t.Unknown()])),
    committer: t.Optional(t.Intersect([UserInfoSchema, t.Unknown()])),
    additionalData: t.Optional(t.Intersect([AdditionalDataSchema, t.Unknown()])),
  },
  { description: 'Returns information about a specific commit.' },
)

export const CommitObjectsListSchema = t.Array(CommitSchema)

export const BatchGetCommitsErrorSchema = t.Object(
  {
    commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Returns information about errors in a BatchGetCommits operation.' },
)

export const BatchGetCommitsErrorsListSchema = t.Array(BatchGetCommitsErrorSchema)

export const BatchGetCommitsOutputSchema = t.Object({
  commits: t.Optional(t.Intersect([CommitObjectsListSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([BatchGetCommitsErrorsListSchema, t.Unknown()])),
})

export const CommitIdsInputListSchema = t.Array(ObjectIdSchema)

export const BatchGetCommitsInputSchema = t.Object(
  {
    commitIds: t.Intersect([CommitIdsInputListSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'BatchGetCommitsInput' },
)

export const CommitIdsListRequiredExceptionSchema = t.Unknown()

export const CommitIdsLimitExceededExceptionSchema = t.Unknown()

export const AccountIdSchema = t.String()

export const RepositoryIdSchema = t.String()

export const RepositoryDescriptionSchema = t.String({ maxLength: 1000 })

export const BranchNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const LastModifiedDateSchema = t.Date()

export const CreationDateSchema = t.Date()

export const CloneUrlHttpSchema = t.String()

export const CloneUrlSshSchema = t.String()

export const ArnSchema = t.String()

export const RepositoryMetadataSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    repositoryId: t.Optional(t.Intersect([RepositoryIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    repositoryDescription: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
    defaultBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    cloneUrlHttp: t.Optional(t.Intersect([CloneUrlHttpSchema, t.Unknown()])),
    cloneUrlSsh: t.Optional(t.Intersect([CloneUrlSshSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Information about a repository.' },
)

export const RepositoryMetadataListSchema = t.Array(RepositoryMetadataSchema)

export const RepositoryNotFoundListSchema = t.Array(RepositoryNameSchema)

export const BatchGetRepositoriesOutputSchema = t.Object(
  {
    repositories: t.Optional(t.Intersect([RepositoryMetadataListSchema, t.Unknown()])),
    repositoriesNotFound: t.Optional(t.Intersect([RepositoryNotFoundListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a batch get repositories operation.' },
)

export const BatchGetRepositoriesInputSchema = t.Object(
  { repositoryNames: t.Intersect([RepositoryNameListSchema, t.Unknown()]) },
  {
    title: 'BatchGetRepositoriesInput',
    description: 'Represents the input of a batch get repositories operation.',
  },
)

export const ApprovalRuleTemplateIdSchema = t.String()

export const ApprovalRuleTemplateDescriptionSchema = t.String({ minLength: 0, maxLength: 1000 })

export const ApprovalRuleTemplateContentSchema = t.String({ minLength: 1, maxLength: 3000 })

export const RuleContentSha256Schema = t.String()

export const ApprovalRuleTemplateSchema = t.Object(
  {
    approvalRuleTemplateId: t.Optional(t.Intersect([ApprovalRuleTemplateIdSchema, t.Unknown()])),
    approvalRuleTemplateName: t.Optional(
      t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    ),
    approvalRuleTemplateDescription: t.Optional(
      t.Intersect([ApprovalRuleTemplateDescriptionSchema, t.Unknown()]),
    ),
    approvalRuleTemplateContent: t.Optional(
      t.Intersect([ApprovalRuleTemplateContentSchema, t.Unknown()]),
    ),
    ruleContentSha256: t.Optional(t.Intersect([RuleContentSha256Schema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    lastModifiedUser: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Returns information about an approval rule template.' },
)

export const CreateApprovalRuleTemplateOutputSchema = t.Object({
  approvalRuleTemplate: t.Intersect([ApprovalRuleTemplateSchema, t.Unknown()]),
})

export const CreateApprovalRuleTemplateInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    approvalRuleTemplateContent: t.Intersect([ApprovalRuleTemplateContentSchema, t.Unknown()]),
    approvalRuleTemplateDescription: t.Optional(
      t.Intersect([ApprovalRuleTemplateDescriptionSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateApprovalRuleTemplateInput' },
)

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = t.Unknown()

export const ApprovalRuleTemplateContentRequiredExceptionSchema = t.Unknown()

export const InvalidApprovalRuleTemplateContentExceptionSchema = t.Unknown()

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = t.Unknown()

export const NumberOfRuleTemplatesExceededExceptionSchema = t.Unknown()

export const CommitIdSchema = t.String()

export const CreateBranchInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    commitId: t.Intersect([CommitIdSchema, t.Unknown()]),
  },
  { title: 'CreateBranchInput', description: 'Represents the input of a create branch operation.' },
)

export const BranchNameRequiredExceptionSchema = t.Unknown()

export const BranchNameExistsExceptionSchema = t.Unknown()

export const InvalidBranchNameExceptionSchema = t.Unknown()

export const CommitIdRequiredExceptionSchema = t.Unknown()

export const InvalidCommitIdExceptionSchema = t.Unknown()

export const FileMetadataSchema = t.Object(
  {
    absolutePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    blobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'A file to be added, updated, or deleted as part of a commit.' },
)

export const FilesMetadataSchema = t.Array(FileMetadataSchema)

export const CreateCommitOutputSchema = t.Object({
  commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  filesAdded: t.Optional(t.Intersect([FilesMetadataSchema, t.Unknown()])),
  filesUpdated: t.Optional(t.Intersect([FilesMetadataSchema, t.Unknown()])),
  filesDeleted: t.Optional(t.Intersect([FilesMetadataSchema, t.Unknown()])),
})

export const KeepEmptyFoldersSchema = t.Boolean()

export const FileContentSchema = t.String({ maxLength: 6291456 })

export const IsMoveSchema = t.Boolean()

export const SourceFileSpecifierSchema = t.Object(
  {
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    isMove: t.Optional(t.Intersect([IsMoveSchema, t.Unknown()])),
  },
  { description: 'Information about a source file that is part of changes made in a commit.' },
)

export const PutFileEntrySchema = t.Object(
  {
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
    fileContent: t.Optional(t.Intersect([FileContentSchema, t.Unknown()])),
    sourceFile: t.Optional(t.Intersect([SourceFileSpecifierSchema, t.Unknown()])),
  },
  { description: 'Information about a file added or updated as part of a commit.' },
)

export const PutFileEntriesSchema = t.Array(PutFileEntrySchema)

export const DeleteFileEntrySchema = t.Object(
  { filePath: t.Intersect([PathSchema, t.Unknown()]) },
  { description: 'A file that is deleted as part of a commit.' },
)

export const DeleteFileEntriesSchema = t.Array(DeleteFileEntrySchema)

export const SetFileModeEntrySchema = t.Object(
  {
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    fileMode: t.Intersect([FileModeTypeEnumSchema, t.Unknown()]),
  },
  { description: 'Information about the file mode changes.' },
)

export const SetFileModeEntriesSchema = t.Array(SetFileModeEntrySchema)

export const CreateCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    parentCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    putFiles: t.Optional(t.Intersect([PutFileEntriesSchema, t.Unknown()])),
    deleteFiles: t.Optional(t.Intersect([DeleteFileEntriesSchema, t.Unknown()])),
    setFileModes: t.Optional(t.Intersect([SetFileModeEntriesSchema, t.Unknown()])),
  },
  { title: 'CreateCommitInput' },
)

export const ParentCommitIdRequiredExceptionSchema = t.Unknown()

export const InvalidParentCommitIdExceptionSchema = t.Unknown()

export const ParentCommitDoesNotExistExceptionSchema = t.Unknown()

export const ParentCommitIdOutdatedExceptionSchema = t.Unknown()

export const BranchDoesNotExistExceptionSchema = t.Unknown()

export const BranchNameIsTagNameExceptionSchema = t.Unknown()

export const FileEntryRequiredExceptionSchema = t.Unknown()

export const MaximumFileEntriesExceededExceptionSchema = t.Unknown()

export const PutFileEntryConflictExceptionSchema = t.Unknown()

export const SourceFileOrContentRequiredExceptionSchema = t.Unknown()

export const FileContentAndSourceFileSpecifiedExceptionSchema = t.Unknown()

export const PathRequiredExceptionSchema = t.Unknown()

export const InvalidPathExceptionSchema = t.Unknown()

export const SamePathRequestExceptionSchema = t.Unknown()

export const FileDoesNotExistExceptionSchema = t.Unknown()

export const FileContentSizeLimitExceededExceptionSchema = t.Unknown()

export const FolderContentSizeLimitExceededExceptionSchema = t.Unknown()

export const InvalidDeletionParameterExceptionSchema = t.Unknown()

export const RestrictedSourceFileExceptionSchema = t.Unknown()

export const FileModeRequiredExceptionSchema = t.Unknown()

export const InvalidFileModeExceptionSchema = t.Unknown()

export const NameLengthExceededExceptionSchema = t.Unknown()

export const InvalidEmailExceptionSchema = t.Unknown()

export const CommitMessageLengthExceededExceptionSchema = t.Unknown()

export const NoChangeExceptionSchema = t.Unknown()

export const FileNameConflictsWithDirectoryNameExceptionSchema = t.Unknown()

export const DirectoryNameConflictsWithFileNameExceptionSchema = t.Unknown()

export const FilePathConflictsWithSubmodulePathExceptionSchema = t.Unknown()

export const PullRequestIdSchema = t.String()

export const TitleSchema = t.String({ maxLength: 150 })

export const DescriptionSchema = t.String({ maxLength: 10240 })

export const PullRequestStatusEnumSchema = t.UnionEnum(['OPEN', 'CLOSED'], { default: undefined })

export const ReferenceNameSchema = t.String()

export const IsMergedSchema = t.Boolean()

export const MergeMetadataSchema = t.Object(
  {
    isMerged: t.Optional(t.Intersect([IsMergedSchema, t.Unknown()])),
    mergedBy: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    mergeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    mergeOption: t.Optional(t.Intersect([MergeOptionTypeEnumSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
  },
)

export const PullRequestTargetSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    sourceReference: t.Optional(t.Intersect([ReferenceNameSchema, t.Unknown()])),
    destinationReference: t.Optional(t.Intersect([ReferenceNameSchema, t.Unknown()])),
    destinationCommit: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    sourceCommit: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    mergeBase: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    mergeMetadata: t.Optional(t.Intersect([MergeMetadataSchema, t.Unknown()])),
  },
  { description: 'Returns information about a pull request target.' },
)

export const PullRequestTargetListSchema = t.Array(PullRequestTargetSchema)

export const ClientRequestTokenSchema = t.String()

export const RevisionIdSchema = t.String()

export const ApprovalRuleIdSchema = t.String()

export const ApprovalRuleNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const ApprovalRuleContentSchema = t.String({ minLength: 1, maxLength: 3000 })

export const OriginApprovalRuleTemplateSchema = t.Object(
  {
    approvalRuleTemplateId: t.Optional(t.Intersect([ApprovalRuleTemplateIdSchema, t.Unknown()])),
    approvalRuleTemplateName: t.Optional(
      t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Returns information about the template that created the approval rule for a pull request.',
  },
)

export const ApprovalRuleSchema = t.Object(
  {
    approvalRuleId: t.Optional(t.Intersect([ApprovalRuleIdSchema, t.Unknown()])),
    approvalRuleName: t.Optional(t.Intersect([ApprovalRuleNameSchema, t.Unknown()])),
    approvalRuleContent: t.Optional(t.Intersect([ApprovalRuleContentSchema, t.Unknown()])),
    ruleContentSha256: t.Optional(t.Intersect([RuleContentSha256Schema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    lastModifiedUser: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    originApprovalRuleTemplate: t.Optional(
      t.Intersect([OriginApprovalRuleTemplateSchema, t.Unknown()]),
    ),
  },
  { description: 'Returns information about an approval rule.' },
)

export const ApprovalRulesListSchema = t.Array(ApprovalRuleSchema)

export const PullRequestSchema = t.Object(
  {
    pullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
    title: t.Optional(t.Intersect([TitleSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastActivityDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    pullRequestStatus: t.Optional(t.Intersect([PullRequestStatusEnumSchema, t.Unknown()])),
    authorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    pullRequestTargets: t.Optional(t.Intersect([PullRequestTargetListSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    approvalRules: t.Optional(t.Intersect([ApprovalRulesListSchema, t.Unknown()])),
  },
  { description: 'Returns information about a pull request.' },
)

export const CreatePullRequestOutputSchema = t.Object({
  pullRequest: t.Intersect([PullRequestSchema, t.Unknown()]),
})

export const TargetSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceReference: t.Intersect([ReferenceNameSchema, t.Unknown()]),
    destinationReference: t.Optional(t.Intersect([ReferenceNameSchema, t.Unknown()])),
  },
  { description: 'Returns information about a target for a pull request.' },
)

export const TargetListSchema = t.Array(TargetSchema)

export const CreatePullRequestInputSchema = t.Object(
  {
    title: t.Intersect([TitleSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    targets: t.Intersect([TargetListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreatePullRequestInput' },
)

export const ClientRequestTokenRequiredExceptionSchema = t.Unknown()

export const InvalidClientRequestTokenExceptionSchema = t.Unknown()

export const IdempotencyParameterMismatchExceptionSchema = t.Unknown()

export const ReferenceNameRequiredExceptionSchema = t.Unknown()

export const InvalidReferenceNameExceptionSchema = t.Unknown()

export const ReferenceDoesNotExistExceptionSchema = t.Unknown()

export const ReferenceTypeNotSupportedExceptionSchema = t.Unknown()

export const TitleRequiredExceptionSchema = t.Unknown()

export const InvalidTitleExceptionSchema = t.Unknown()

export const InvalidDescriptionExceptionSchema = t.Unknown()

export const TargetsRequiredExceptionSchema = t.Unknown()

export const InvalidTargetsExceptionSchema = t.Unknown()

export const TargetRequiredExceptionSchema = t.Unknown()

export const InvalidTargetExceptionSchema = t.Unknown()

export const MultipleRepositoriesInPullRequestExceptionSchema = t.Unknown()

export const MaximumOpenPullRequestsExceededExceptionSchema = t.Unknown()

export const SourceAndDestinationAreSameExceptionSchema = t.Unknown()

export const CreatePullRequestApprovalRuleOutputSchema = t.Object({
  approvalRule: t.Intersect([ApprovalRuleSchema, t.Unknown()]),
})

export const CreatePullRequestApprovalRuleInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    approvalRuleName: t.Intersect([ApprovalRuleNameSchema, t.Unknown()]),
    approvalRuleContent: t.Intersect([ApprovalRuleContentSchema, t.Unknown()]),
  },
  { title: 'CreatePullRequestApprovalRuleInput' },
)

export const ApprovalRuleNameRequiredExceptionSchema = t.Unknown()

export const InvalidApprovalRuleNameExceptionSchema = t.Unknown()

export const ApprovalRuleNameAlreadyExistsExceptionSchema = t.Unknown()

export const ApprovalRuleContentRequiredExceptionSchema = t.Unknown()

export const InvalidApprovalRuleContentExceptionSchema = t.Unknown()

export const NumberOfRulesExceededExceptionSchema = t.Unknown()

export const PullRequestDoesNotExistExceptionSchema = t.Unknown()

export const InvalidPullRequestIdExceptionSchema = t.Unknown()

export const PullRequestIdRequiredExceptionSchema = t.Unknown()

export const PullRequestAlreadyClosedExceptionSchema = t.Unknown()

export const CreateRepositoryOutputSchema = t.Object(
  { repositoryMetadata: t.Optional(t.Intersect([RepositoryMetadataSchema, t.Unknown()])) },
  { description: 'Represents the output of a create repository operation.' },
)

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagsMapSchema = t.Record(t.String(), TagValueSchema)

export const CreateRepositoryInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryDescription: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateRepositoryInput',
    description: 'Represents the input of a create repository operation.',
  },
)

export const RepositoryNameExistsExceptionSchema = t.Unknown()

export const InvalidRepositoryDescriptionExceptionSchema = t.Unknown()

export const RepositoryLimitExceededExceptionSchema = t.Unknown()

export const InvalidTagsMapExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const InvalidSystemTagUsageExceptionSchema = t.Unknown()

export const TagPolicyExceptionSchema = t.Unknown()

export const CreateUnreferencedMergeCommitOutputSchema = t.Object({
  commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const ReplacementTypeEnumSchema = t.UnionEnum(
  ['KEEP_BASE', 'KEEP_SOURCE', 'KEEP_DESTINATION', 'USE_NEW_CONTENT'],
  { default: undefined },
)

export const ReplaceContentEntrySchema = t.Object(
  {
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    replacementType: t.Intersect([ReplacementTypeEnumSchema, t.Unknown()]),
    content: t.Optional(t.Intersect([FileContentSchema, t.Unknown()])),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  },
)

export const ReplaceContentEntriesSchema = t.Array(ReplaceContentEntrySchema)

export const ConflictResolutionSchema = t.Object(
  {
    replaceContents: t.Optional(t.Intersect([ReplaceContentEntriesSchema, t.Unknown()])),
    deleteFiles: t.Optional(t.Intersect([DeleteFileEntriesSchema, t.Unknown()])),
    setFileModes: t.Optional(t.Intersect([SetFileModeEntriesSchema, t.Unknown()])),
  },
  {
    description:
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  },
)

export const CreateUnreferencedMergeCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    mergeOption: t.Intersect([MergeOptionTypeEnumSchema, t.Unknown()]),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    conflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
  },
  { title: 'CreateUnreferencedMergeCommitInput' },
)

export const InvalidConflictResolutionExceptionSchema = t.Unknown()

export const ManualMergeRequiredExceptionSchema = t.Unknown()

export const MaximumConflictResolutionEntriesExceededExceptionSchema = t.Unknown()

export const MultipleConflictResolutionEntriesExceptionSchema = t.Unknown()

export const ReplacementTypeRequiredExceptionSchema = t.Unknown()

export const InvalidReplacementTypeExceptionSchema = t.Unknown()

export const ReplacementContentRequiredExceptionSchema = t.Unknown()

export const InvalidReplacementContentExceptionSchema = t.Unknown()

export const ConcurrentReferenceUpdateExceptionSchema = t.Unknown()

export const DeleteApprovalRuleTemplateOutputSchema = t.Object({
  approvalRuleTemplateId: t.Intersect([ApprovalRuleTemplateIdSchema, t.Unknown()]),
})

export const DeleteApprovalRuleTemplateInputSchema = t.Object(
  { approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]) },
  { title: 'DeleteApprovalRuleTemplateInput' },
)

export const ApprovalRuleTemplateInUseExceptionSchema = t.Unknown()

export const BranchInfoSchema = t.Object(
  {
    branchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    commitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  },
  { description: 'Returns information about a branch.' },
)

export const DeleteBranchOutputSchema = t.Object(
  { deletedBranch: t.Optional(t.Intersect([BranchInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a delete branch operation.' },
)

export const DeleteBranchInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
  },
  { title: 'DeleteBranchInput', description: 'Represents the input of a delete branch operation.' },
)

export const DefaultBranchCannotBeDeletedExceptionSchema = t.Unknown()

export const CommentIdSchema = t.String()

export const ContentSchema = t.String()

export const IsCommentDeletedSchema = t.Boolean()

export const ReactionValueSchema = t.String()

export const CallerReactionsSchema = t.Array(ReactionValueSchema)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const ReactionCountsMapSchema = t.Record(t.String(), CountSchema)

export const CommentSchema = t.Object(
  {
    commentId: t.Optional(t.Intersect([CommentIdSchema, t.Unknown()])),
    content: t.Optional(t.Intersect([ContentSchema, t.Unknown()])),
    inReplyTo: t.Optional(t.Intersect([CommentIdSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
    authorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    deleted: t.Optional(t.Intersect([IsCommentDeletedSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    callerReactions: t.Optional(t.Intersect([CallerReactionsSchema, t.Unknown()])),
    reactionCounts: t.Optional(t.Intersect([ReactionCountsMapSchema, t.Unknown()])),
  },
  { description: 'Returns information about a specific comment.' },
)

export const DeleteCommentContentOutputSchema = t.Object({
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const DeleteCommentContentInputSchema = t.Object(
  { commentId: t.Intersect([CommentIdSchema, t.Unknown()]) },
  { title: 'DeleteCommentContentInput' },
)

export const CommentDoesNotExistExceptionSchema = t.Unknown()

export const CommentIdRequiredExceptionSchema = t.Unknown()

export const InvalidCommentIdExceptionSchema = t.Unknown()

export const CommentDeletedExceptionSchema = t.Unknown()

export const DeleteFileOutputSchema = t.Object({
  commitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  blobId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  treeId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  filePath: t.Intersect([PathSchema, t.Unknown()]),
})

export const DeleteFileInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    parentCommitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  },
  { title: 'DeleteFileInput' },
)

export const DeletePullRequestApprovalRuleOutputSchema = t.Object({
  approvalRuleId: t.Intersect([ApprovalRuleIdSchema, t.Unknown()]),
})

export const DeletePullRequestApprovalRuleInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    approvalRuleName: t.Intersect([ApprovalRuleNameSchema, t.Unknown()]),
  },
  { title: 'DeletePullRequestApprovalRuleInput' },
)

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = t.Unknown()

export const DeleteRepositoryOutputSchema = t.Object(
  { repositoryId: t.Optional(t.Intersect([RepositoryIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a delete repository operation.' },
)

export const DeleteRepositoryInputSchema = t.Object(
  { repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]) },
  {
    title: 'DeleteRepositoryInput',
    description: 'Represents the input of a delete repository operation.',
  },
)

export const DescribeMergeConflictsOutputSchema = t.Object({
  conflictMetadata: t.Intersect([ConflictMetadataSchema, t.Unknown()]),
  mergeHunks: t.Intersect([MergeHunksSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  destinationCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  sourceCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  baseCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const DescribeMergeConflictsInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    mergeOption: t.Intersect([MergeOptionTypeEnumSchema, t.Unknown()]),
    maxMergeHunks: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMergeConflictsInput' },
)

export const EventDateSchema = t.Date()

export const PullRequestEventTypeSchema = t.UnionEnum(
  [
    'PULL_REQUEST_CREATED',
    'PULL_REQUEST_STATUS_CHANGED',
    'PULL_REQUEST_SOURCE_REFERENCE_UPDATED',
    'PULL_REQUEST_MERGE_STATE_CHANGED',
    'PULL_REQUEST_APPROVAL_RULE_CREATED',
    'PULL_REQUEST_APPROVAL_RULE_UPDATED',
    'PULL_REQUEST_APPROVAL_RULE_DELETED',
    'PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN',
    'PULL_REQUEST_APPROVAL_STATE_CHANGED',
  ],
  { default: undefined },
)

export const PullRequestCreatedEventMetadataSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    sourceCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    destinationCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    mergeBase: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata about the pull request that is used when comparing the pull request source with its destination.',
  },
)

export const PullRequestStatusChangedEventMetadataSchema = t.Object(
  { pullRequestStatus: t.Optional(t.Intersect([PullRequestStatusEnumSchema, t.Unknown()])) },
  { description: 'Information about a change to the status of a pull request.' },
)

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    mergeBase: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  },
  { description: 'Information about an update to the source branch of a pull request.' },
)

export const PullRequestMergedStateChangedEventMetadataSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    destinationReference: t.Optional(t.Intersect([ReferenceNameSchema, t.Unknown()])),
    mergeMetadata: t.Optional(t.Intersect([MergeMetadataSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about the change in the merge state for a pull request event. ',
  },
)

export const ApprovalRuleEventMetadataSchema = t.Object(
  {
    approvalRuleName: t.Optional(t.Intersect([ApprovalRuleNameSchema, t.Unknown()])),
    approvalRuleId: t.Optional(t.Intersect([ApprovalRuleIdSchema, t.Unknown()])),
    approvalRuleContent: t.Optional(t.Intersect([ApprovalRuleContentSchema, t.Unknown()])),
  },
  { description: 'Returns information about an event for an approval rule.' },
)

export const ApprovalStateSchema = t.UnionEnum(['APPROVE', 'REVOKE'], { default: undefined })

export const ApprovalStateChangedEventMetadataSchema = t.Object(
  {
    revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    approvalStatus: t.Optional(t.Intersect([ApprovalStateSchema, t.Unknown()])),
  },
  { description: 'Returns information about a change in the approval state for a pull request.' },
)

export const OverrideStatusSchema = t.UnionEnum(['OVERRIDE', 'REVOKE'], { default: undefined })

export const ApprovalRuleOverriddenEventMetadataSchema = t.Object(
  {
    revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
    overrideStatus: t.Optional(t.Intersect([OverrideStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about an override event for approval rules for a pull request.',
  },
)

export const PullRequestEventSchema = t.Object(
  {
    pullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
    eventDate: t.Optional(t.Intersect([EventDateSchema, t.Unknown()])),
    pullRequestEventType: t.Optional(t.Intersect([PullRequestEventTypeSchema, t.Unknown()])),
    actorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    pullRequestCreatedEventMetadata: t.Optional(
      t.Intersect([PullRequestCreatedEventMetadataSchema, t.Unknown()]),
    ),
    pullRequestStatusChangedEventMetadata: t.Optional(
      t.Intersect([PullRequestStatusChangedEventMetadataSchema, t.Unknown()]),
    ),
    pullRequestSourceReferenceUpdatedEventMetadata: t.Optional(
      t.Intersect([PullRequestSourceReferenceUpdatedEventMetadataSchema, t.Unknown()]),
    ),
    pullRequestMergedStateChangedEventMetadata: t.Optional(
      t.Intersect([PullRequestMergedStateChangedEventMetadataSchema, t.Unknown()]),
    ),
    approvalRuleEventMetadata: t.Optional(
      t.Intersect([ApprovalRuleEventMetadataSchema, t.Unknown()]),
    ),
    approvalStateChangedEventMetadata: t.Optional(
      t.Intersect([ApprovalStateChangedEventMetadataSchema, t.Unknown()]),
    ),
    approvalRuleOverriddenEventMetadata: t.Optional(
      t.Intersect([ApprovalRuleOverriddenEventMetadataSchema, t.Unknown()]),
    ),
  },
  { description: 'Returns information about a pull request event.' },
)

export const PullRequestEventListSchema = t.Array(PullRequestEventSchema)

export const DescribePullRequestEventsOutputSchema = t.Object({
  pullRequestEvents: t.Intersect([PullRequestEventListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribePullRequestEventsInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    pullRequestEventType: t.Optional(t.Intersect([PullRequestEventTypeSchema, t.Unknown()])),
    actorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribePullRequestEventsInput' },
)

export const InvalidPullRequestEventTypeExceptionSchema = t.Unknown()

export const InvalidActorArnExceptionSchema = t.Unknown()

export const ActorDoesNotExistExceptionSchema = t.Unknown()

export const InvalidMaxResultsExceptionSchema = t.Unknown()

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  { title: 'DisassociateApprovalRuleTemplateFromRepositoryInput' },
)

export const ApprovedSchema = t.Boolean()

export const OverriddenSchema = t.Boolean()

export const ApprovalRulesSatisfiedListSchema = t.Array(ApprovalRuleNameSchema)

export const ApprovalRulesNotSatisfiedListSchema = t.Array(ApprovalRuleNameSchema)

export const EvaluationSchema = t.Object(
  {
    approved: t.Optional(t.Intersect([ApprovedSchema, t.Unknown()])),
    overridden: t.Optional(t.Intersect([OverriddenSchema, t.Unknown()])),
    approvalRulesSatisfied: t.Optional(
      t.Intersect([ApprovalRulesSatisfiedListSchema, t.Unknown()]),
    ),
    approvalRulesNotSatisfied: t.Optional(
      t.Intersect([ApprovalRulesNotSatisfiedListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  },
)

export const EvaluatePullRequestApprovalRulesOutputSchema = t.Object({
  evaluation: t.Intersect([EvaluationSchema, t.Unknown()]),
})

export const EvaluatePullRequestApprovalRulesInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { title: 'EvaluatePullRequestApprovalRulesInput' },
)

export const InvalidRevisionIdExceptionSchema = t.Unknown()

export const RevisionIdRequiredExceptionSchema = t.Unknown()

export const RevisionNotCurrentExceptionSchema = t.Unknown()

export const GetApprovalRuleTemplateOutputSchema = t.Object({
  approvalRuleTemplate: t.Intersect([ApprovalRuleTemplateSchema, t.Unknown()]),
})

export const GetApprovalRuleTemplateInputSchema = t.Object(
  { approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]) },
  { title: 'GetApprovalRuleTemplateInput' },
)

export const BlobSchema = t.String()

export const GetBlobOutputSchema = t.Object(
  { content: t.Intersect([BlobSchema, t.Unknown()]) },
  { description: 'Represents the output of a get blob operation.' },
)

export const GetBlobInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    blobId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  },
  { title: 'GetBlobInput', description: 'Represents the input of a get blob operation.' },
)

export const BlobIdRequiredExceptionSchema = t.Unknown()

export const InvalidBlobIdExceptionSchema = t.Unknown()

export const BlobIdDoesNotExistExceptionSchema = t.Unknown()

export const FileTooLargeExceptionSchema = t.Unknown()

export const GetBranchOutputSchema = t.Object(
  { branch: t.Optional(t.Intersect([BranchInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a get branch operation.' },
)

export const GetBranchInputSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    branchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
  },
  { title: 'GetBranchInput', description: 'Represents the input of a get branch operation.' },
)

export const GetCommentOutputSchema = t.Object({
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const GetCommentInputSchema = t.Object(
  { commentId: t.Intersect([CommentIdSchema, t.Unknown()]) },
  { title: 'GetCommentInput' },
)

export const ReactionEmojiSchema = t.String()

export const ReactionShortCodeSchema = t.String()

export const ReactionUnicodeSchema = t.String()

export const ReactionValueFormatsSchema = t.Object(
  {
    emoji: t.Optional(t.Intersect([ReactionEmojiSchema, t.Unknown()])),
    shortCode: t.Optional(t.Intersect([ReactionShortCodeSchema, t.Unknown()])),
    unicode: t.Optional(t.Intersect([ReactionUnicodeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  },
)

export const ReactionUsersListSchema = t.Array(ArnSchema)

export const ReactionForCommentSchema = t.Object(
  {
    reaction: t.Optional(t.Intersect([ReactionValueFormatsSchema, t.Unknown()])),
    reactionUsers: t.Optional(t.Intersect([ReactionUsersListSchema, t.Unknown()])),
    reactionsFromDeletedUsersCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  },
  { description: 'Information about the reaction values provided by users on a comment.' },
)

export const ReactionsForCommentListSchema = t.Array(ReactionForCommentSchema)

export const GetCommentReactionsOutputSchema = t.Object({
  reactionsForComment: t.Intersect([ReactionsForCommentListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetCommentReactionsInputSchema = t.Object(
  {
    commentId: t.Intersect([CommentIdSchema, t.Unknown()]),
    reactionUserArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetCommentReactionsInput' },
)

export const InvalidReactionUserArnExceptionSchema = t.Unknown()

export const PositionSchema = t.Integer({ maximum: 9007199254740991 })

export const RelativeFileVersionEnumSchema = t.UnionEnum(['BEFORE', 'AFTER'], {
  default: undefined,
})

export const LocationSchema = t.Object(
  {
    filePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    filePosition: t.Optional(t.Intersect([PositionSchema, t.Unknown()])),
    relativeFileVersion: t.Optional(t.Intersect([RelativeFileVersionEnumSchema, t.Unknown()])),
  },
  {
    description:
      'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  },
)

export const CommentsSchema = t.Array(CommentSchema)

export const CommentsForComparedCommitSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    beforeBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    afterBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    comments: t.Optional(t.Intersect([CommentsSchema, t.Unknown()])),
  },
  { description: 'Returns information about comments on the comparison between two commits.' },
)

export const CommentsForComparedCommitDataSchema = t.Array(CommentsForComparedCommitSchema)

export const GetCommentsForComparedCommitOutputSchema = t.Object({
  commentsForComparedCommitData: t.Optional(
    t.Intersect([CommentsForComparedCommitDataSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetCommentsForComparedCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetCommentsForComparedCommitInput' },
)

export const CommentsForPullRequestSchema = t.Object(
  {
    pullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    beforeBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    afterBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    comments: t.Optional(t.Intersect([CommentsSchema, t.Unknown()])),
  },
  { description: 'Returns information about comments on a pull request.' },
)

export const CommentsForPullRequestDataSchema = t.Array(CommentsForPullRequestSchema)

export const GetCommentsForPullRequestOutputSchema = t.Object({
  commentsForPullRequestData: t.Optional(
    t.Intersect([CommentsForPullRequestDataSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetCommentsForPullRequestInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetCommentsForPullRequestInput' },
)

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = t.Unknown()

export const GetCommitOutputSchema = t.Object(
  { commit: t.Intersect([CommitSchema, t.Unknown()]) },
  { description: 'Represents the output of a get commit operation.' },
)

export const GetCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    commitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  },
  { title: 'GetCommitInput', description: 'Represents the input of a get commit operation.' },
)

export const CommitIdDoesNotExistExceptionSchema = t.Unknown()

export const ModeSchema = t.String()

export const BlobMetadataSchema = t.Object(
  {
    blobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
  },
  { description: 'Returns information about a specific Git blob object.' },
)

export const DifferenceSchema = t.Object(
  {
    beforeBlob: t.Optional(t.Intersect([BlobMetadataSchema, t.Unknown()])),
    afterBlob: t.Optional(t.Intersect([BlobMetadataSchema, t.Unknown()])),
    changeType: t.Optional(t.Intersect([ChangeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Returns information about a set of differences for a commit specifier.' },
)

export const DifferenceListSchema = t.Array(DifferenceSchema)

export const GetDifferencesOutputSchema = t.Object({
  differences: t.Optional(t.Intersect([DifferenceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LimitSchema = t.Integer({ maximum: 9007199254740991 })

export const GetDifferencesInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    beforeCommitSpecifier: t.Optional(t.Intersect([CommitNameSchema, t.Unknown()])),
    afterCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    beforePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    afterPath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetDifferencesInput' },
)

export const PathDoesNotExistExceptionSchema = t.Unknown()

export const ObjectSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const GetFileOutputSchema = t.Object({
  commitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  blobId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  filePath: t.Intersect([PathSchema, t.Unknown()]),
  fileMode: t.Intersect([FileModeTypeEnumSchema, t.Unknown()]),
  fileSize: t.Intersect([ObjectSizeSchema, t.Unknown()]),
  fileContent: t.Intersect([FileContentSchema, t.Unknown()]),
})

export const GetFileInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    commitSpecifier: t.Optional(t.Intersect([CommitNameSchema, t.Unknown()])),
    filePath: t.Intersect([PathSchema, t.Unknown()]),
  },
  { title: 'GetFileInput' },
)

export const FolderSchema = t.Object(
  {
    treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    absolutePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    relativePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
  },
  { description: 'Returns information about a folder in a repository.' },
)

export const FolderListSchema = t.Array(FolderSchema)

export const FileSchema = t.Object(
  {
    blobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    absolutePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    relativePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Returns information about a file in a repository.' },
)

export const FileListSchema = t.Array(FileSchema)

export const SymbolicLinkSchema = t.Object(
  {
    blobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    absolutePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    relativePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
  },
  { description: 'Returns information about a symbolic link in a repository folder.' },
)

export const SymbolicLinkListSchema = t.Array(SymbolicLinkSchema)

export const SubModuleSchema = t.Object(
  {
    commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    absolutePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    relativePath: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
  },
  { description: 'Returns information about a submodule reference in a repository folder.' },
)

export const SubModuleListSchema = t.Array(SubModuleSchema)

export const GetFolderOutputSchema = t.Object({
  commitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  folderPath: t.Intersect([PathSchema, t.Unknown()]),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  subFolders: t.Optional(t.Intersect([FolderListSchema, t.Unknown()])),
  files: t.Optional(t.Intersect([FileListSchema, t.Unknown()])),
  symbolicLinks: t.Optional(t.Intersect([SymbolicLinkListSchema, t.Unknown()])),
  subModules: t.Optional(t.Intersect([SubModuleListSchema, t.Unknown()])),
})

export const GetFolderInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    commitSpecifier: t.Optional(t.Intersect([CommitNameSchema, t.Unknown()])),
    folderPath: t.Intersect([PathSchema, t.Unknown()]),
  },
  { title: 'GetFolderInput' },
)

export const FolderDoesNotExistExceptionSchema = t.Unknown()

export const GetMergeCommitOutputSchema = t.Object({
  sourceCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  destinationCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  baseCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  mergedCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const GetMergeCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
  },
  { title: 'GetMergeCommitInput' },
)

export const IsMergeableSchema = t.Boolean()

export const ConflictMetadataListSchema = t.Array(ConflictMetadataSchema)

export const GetMergeConflictsOutputSchema = t.Object({
  mergeable: t.Intersect([IsMergeableSchema, t.Unknown()]),
  destinationCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  sourceCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  baseCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  conflictMetadataList: t.Intersect([ConflictMetadataListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetMergeConflictsInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    mergeOption: t.Intersect([MergeOptionTypeEnumSchema, t.Unknown()]),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    maxConflictFiles: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetMergeConflictsInput' },
)

export const InvalidDestinationCommitSpecifierExceptionSchema = t.Unknown()

export const InvalidSourceCommitSpecifierExceptionSchema = t.Unknown()

export const MergeOptionsSchema = t.Array(MergeOptionTypeEnumSchema)

export const GetMergeOptionsOutputSchema = t.Object({
  mergeOptions: t.Intersect([MergeOptionsSchema, t.Unknown()]),
  sourceCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  destinationCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  baseCommitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
})

export const GetMergeOptionsInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
  },
  { title: 'GetMergeOptionsInput' },
)

export const GetPullRequestOutputSchema = t.Object({
  pullRequest: t.Intersect([PullRequestSchema, t.Unknown()]),
})

export const GetPullRequestInputSchema = t.Object(
  { pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]) },
  { title: 'GetPullRequestInput' },
)

export const ApprovalSchema = t.Object(
  {
    userArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    approvalState: t.Optional(t.Intersect([ApprovalStateSchema, t.Unknown()])),
  },
  { description: 'Returns information about a specific approval on a pull request.' },
)

export const ApprovalListSchema = t.Array(ApprovalSchema)

export const GetPullRequestApprovalStatesOutputSchema = t.Object({
  approvals: t.Optional(t.Intersect([ApprovalListSchema, t.Unknown()])),
})

export const GetPullRequestApprovalStatesInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { title: 'GetPullRequestApprovalStatesInput' },
)

export const GetPullRequestOverrideStateOutputSchema = t.Object({
  overridden: t.Optional(t.Intersect([OverriddenSchema, t.Unknown()])),
  overrider: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const GetPullRequestOverrideStateInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { title: 'GetPullRequestOverrideStateInput' },
)

export const GetRepositoryOutputSchema = t.Object(
  { repositoryMetadata: t.Optional(t.Intersect([RepositoryMetadataSchema, t.Unknown()])) },
  { description: 'Represents the output of a get repository operation.' },
)

export const GetRepositoryInputSchema = t.Object(
  { repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]) },
  {
    title: 'GetRepositoryInput',
    description: 'Represents the input of a get repository operation.',
  },
)

export const RepositoryTriggersConfigurationIdSchema = t.String()

export const RepositoryTriggerNameSchema = t.String()

export const RepositoryTriggerCustomDataSchema = t.String()

export const BranchNameListSchema = t.Array(BranchNameSchema)

export const RepositoryTriggerEventEnumSchema = t.UnionEnum(
  ['all', 'updateReference', 'createReference', 'deleteReference'],
  { default: undefined },
)

export const RepositoryTriggerEventListSchema = t.Array(RepositoryTriggerEventEnumSchema)

export const RepositoryTriggerSchema = t.Object(
  {
    name: t.Intersect([RepositoryTriggerNameSchema, t.Unknown()]),
    destinationArn: t.Intersect([ArnSchema, t.Unknown()]),
    customData: t.Optional(t.Intersect([RepositoryTriggerCustomDataSchema, t.Unknown()])),
    branches: t.Optional(t.Intersect([BranchNameListSchema, t.Unknown()])),
    events: t.Intersect([RepositoryTriggerEventListSchema, t.Unknown()]),
  },
  { description: 'Information about a trigger for a repository.' },
)

export const RepositoryTriggersListSchema = t.Array(RepositoryTriggerSchema)

export const GetRepositoryTriggersOutputSchema = t.Object(
  {
    configurationId: t.Optional(
      t.Intersect([RepositoryTriggersConfigurationIdSchema, t.Unknown()]),
    ),
    triggers: t.Optional(t.Intersect([RepositoryTriggersListSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a get repository triggers operation.' },
)

export const GetRepositoryTriggersInputSchema = t.Object(
  { repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]) },
  {
    title: 'GetRepositoryTriggersInput',
    description: 'Represents the input of a get repository triggers operation.',
  },
)

export const ApprovalRuleTemplateNameListSchema = t.Array(ApprovalRuleTemplateNameSchema)

export const ListApprovalRuleTemplatesOutputSchema = t.Object({
  approvalRuleTemplateNames: t.Optional(
    t.Intersect([ApprovalRuleTemplateNameListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListApprovalRuleTemplatesInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListApprovalRuleTemplatesInput' },
)

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = t.Object({
  approvalRuleTemplateNames: t.Optional(
    t.Intersect([ApprovalRuleTemplateNameListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput' },
)

export const ListBranchesOutputSchema = t.Object(
  {
    branches: t.Optional(t.Intersect([BranchNameListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a list branches operation.' },
)

export const ListBranchesInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListBranchesInput', description: 'Represents the input of a list branches operation.' },
)

export const PullRequestIdListSchema = t.Array(PullRequestIdSchema)

export const ListPullRequestsOutputSchema = t.Object({
  pullRequestIds: t.Intersect([PullRequestIdListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPullRequestsInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    authorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    pullRequestStatus: t.Optional(t.Intersect([PullRequestStatusEnumSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPullRequestsInput' },
)

export const InvalidPullRequestStatusExceptionSchema = t.Unknown()

export const InvalidAuthorArnExceptionSchema = t.Unknown()

export const AuthorDoesNotExistExceptionSchema = t.Unknown()

export const RepositoryNameIdPairSchema = t.Object(
  {
    repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
    repositoryId: t.Optional(t.Intersect([RepositoryIdSchema, t.Unknown()])),
  },
  { description: 'Information about a repository name and ID.' },
)

export const RepositoryNameIdPairListSchema = t.Array(RepositoryNameIdPairSchema)

export const ListRepositoriesOutputSchema = t.Object(
  {
    repositories: t.Optional(t.Intersect([RepositoryNameIdPairListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a list repositories operation.' },
)

export const SortByEnumSchema = t.UnionEnum(['repositoryName', 'lastModifiedDate'], {
  default: undefined,
})

export const OrderEnumSchema = t.UnionEnum(['ascending', 'descending'], { default: undefined })

export const ListRepositoriesInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([SortByEnumSchema, t.Unknown()])),
    order: t.Optional(t.Intersect([OrderEnumSchema, t.Unknown()])),
  },
  {
    title: 'ListRepositoriesInput',
    description: 'Represents the input of a list repositories operation.',
  },
)

export const InvalidSortByExceptionSchema = t.Unknown()

export const InvalidOrderExceptionSchema = t.Unknown()

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = t.Object({
  repositoryNames: t.Optional(t.Intersect([RepositoryNameListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListRepositoriesForApprovalRuleTemplateInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRepositoriesForApprovalRuleTemplateInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String()

export const ListTagsForResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceInput' },
)

export const ResourceArnRequiredExceptionSchema = t.Unknown()

export const InvalidResourceArnExceptionSchema = t.Unknown()

export const MergeBranchesByFastForwardOutputSchema = t.Object({
  commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const MergeBranchesByFastForwardInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    targetBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
  },
  { title: 'MergeBranchesByFastForwardInput' },
)

export const InvalidTargetBranchExceptionSchema = t.Unknown()

export const MergeBranchesBySquashOutputSchema = t.Object({
  commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const MergeBranchesBySquashInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    targetBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    conflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
  },
  { title: 'MergeBranchesBySquashInput' },
)

export const MergeBranchesByThreeWayOutputSchema = t.Object({
  commitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  treeId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
})

export const MergeBranchesByThreeWayInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    destinationCommitSpecifier: t.Intersect([CommitNameSchema, t.Unknown()]),
    targetBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    conflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
  },
  { title: 'MergeBranchesByThreeWayInput' },
)

export const MergePullRequestByFastForwardOutputSchema = t.Object({
  pullRequest: t.Optional(t.Intersect([PullRequestSchema, t.Unknown()])),
})

export const MergePullRequestByFastForwardInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  },
  { title: 'MergePullRequestByFastForwardInput' },
)

export const TipOfSourceReferenceIsDifferentExceptionSchema = t.Unknown()

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = t.Unknown()

export const MergePullRequestBySquashOutputSchema = t.Object({
  pullRequest: t.Optional(PullRequestSchema),
})

export const MergePullRequestBySquashInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    conflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
  },
  { title: 'MergePullRequestBySquashInput' },
)

export const MergePullRequestByThreeWayOutputSchema = t.Object({
  pullRequest: t.Optional(PullRequestSchema),
})

export const MergePullRequestByThreeWayInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    sourceCommitId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
    conflictDetailLevel: t.Optional(t.Intersect([ConflictDetailLevelTypeEnumSchema, t.Unknown()])),
    conflictResolutionStrategy: t.Optional(
      t.Intersect([ConflictResolutionStrategyTypeEnumSchema, t.Unknown()]),
    ),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    authorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    keepEmptyFolders: t.Optional(t.Intersect([KeepEmptyFoldersSchema, t.Unknown()])),
    conflictResolution: t.Optional(t.Intersect([ConflictResolutionSchema, t.Unknown()])),
  },
  { title: 'MergePullRequestByThreeWayInput' },
)

export const OverridePullRequestApprovalRulesInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
    overrideStatus: t.Intersect([OverrideStatusSchema, t.Unknown()]),
  },
  { title: 'OverridePullRequestApprovalRulesInput' },
)

export const InvalidOverrideStatusExceptionSchema = t.Unknown()

export const OverrideStatusRequiredExceptionSchema = t.Unknown()

export const OverrideAlreadySetExceptionSchema = t.Unknown()

export const PostCommentForComparedCommitOutputSchema = t.Object({
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  beforeBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  afterBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const PostCommentForComparedCommitInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    afterCommitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    content: t.Intersect([ContentSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'PostCommentForComparedCommitInput' },
)

export const CommentContentRequiredExceptionSchema = t.Unknown()

export const CommentContentSizeLimitExceededExceptionSchema = t.Unknown()

export const InvalidFileLocationExceptionSchema = t.Unknown()

export const InvalidRelativeFileVersionEnumExceptionSchema = t.Unknown()

export const InvalidFilePositionExceptionSchema = t.Unknown()

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = t.Unknown()

export const PostCommentForPullRequestOutputSchema = t.Object({
  repositoryName: t.Optional(t.Intersect([RepositoryNameSchema, t.Unknown()])),
  pullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
  beforeCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  afterCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  beforeBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  afterBlobId: t.Optional(t.Intersect([ObjectIdSchema, t.Unknown()])),
  location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const PostCommentForPullRequestInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    beforeCommitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    afterCommitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    content: t.Intersect([ContentSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'PostCommentForPullRequestInput' },
)

export const PostCommentReplyOutputSchema = t.Object({
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const PostCommentReplyInputSchema = t.Object(
  {
    inReplyTo: t.Intersect([CommentIdSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    content: t.Intersect([ContentSchema, t.Unknown()]),
  },
  { title: 'PostCommentReplyInput' },
)

export const PutCommentReactionInputSchema = t.Object(
  {
    commentId: t.Intersect([CommentIdSchema, t.Unknown()]),
    reactionValue: t.Intersect([ReactionValueSchema, t.Unknown()]),
  },
  { title: 'PutCommentReactionInput' },
)

export const InvalidReactionValueExceptionSchema = t.Unknown()

export const ReactionValueRequiredExceptionSchema = t.Unknown()

export const ReactionLimitExceededExceptionSchema = t.Unknown()

export const PutFileOutputSchema = t.Object({
  commitId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  blobId: t.Intersect([ObjectIdSchema, t.Unknown()]),
  treeId: t.Intersect([ObjectIdSchema, t.Unknown()]),
})

export const PutFileInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    fileContent: t.Intersect([FileContentSchema, t.Unknown()]),
    filePath: t.Intersect([PathSchema, t.Unknown()]),
    fileMode: t.Optional(t.Intersect([FileModeTypeEnumSchema, t.Unknown()])),
    parentCommitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  },
  { title: 'PutFileInput' },
)

export const FileContentRequiredExceptionSchema = t.Unknown()

export const SameFileContentExceptionSchema = t.Unknown()

export const PutRepositoryTriggersOutputSchema = t.Object(
  {
    configurationId: t.Optional(
      t.Intersect([RepositoryTriggersConfigurationIdSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the output of a put repository triggers operation.' },
)

export const PutRepositoryTriggersInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    triggers: t.Intersect([RepositoryTriggersListSchema, t.Unknown()]),
  },
  {
    title: 'PutRepositoryTriggersInput',
    description: 'Represents the input of a put repository triggers operation.',
  },
)

export const RepositoryTriggersListRequiredExceptionSchema = t.Unknown()

export const MaximumRepositoryTriggersExceededExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerNameExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerRegionExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerCustomDataExceptionSchema = t.Unknown()

export const MaximumBranchesExceededExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerBranchNameExceptionSchema = t.Unknown()

export const InvalidRepositoryTriggerEventsExceptionSchema = t.Unknown()

export const RepositoryTriggerNameRequiredExceptionSchema = t.Unknown()

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = t.Unknown()

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = t.Unknown()

export const RepositoryTriggerEventsListRequiredExceptionSchema = t.Unknown()

export const TagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tags: t.Intersect([TagsMapSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const TagsMapRequiredExceptionSchema = t.Unknown()

export const RepositoryTriggerNameListSchema = t.Array(RepositoryTriggerNameSchema)

export const RepositoryTriggerExecutionFailureMessageSchema = t.String()

export const RepositoryTriggerExecutionFailureSchema = t.Object(
  {
    trigger: t.Optional(t.Intersect([RepositoryTriggerNameSchema, t.Unknown()])),
    failureMessage: t.Optional(
      t.Intersect([RepositoryTriggerExecutionFailureMessageSchema, t.Unknown()]),
    ),
  },
  { description: 'A trigger failed to run.' },
)

export const RepositoryTriggerExecutionFailureListSchema = t.Array(
  RepositoryTriggerExecutionFailureSchema,
)

export const TestRepositoryTriggersOutputSchema = t.Object(
  {
    successfulExecutions: t.Optional(t.Intersect([RepositoryTriggerNameListSchema, t.Unknown()])),
    failedExecutions: t.Optional(
      t.Intersect([RepositoryTriggerExecutionFailureListSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents the output of a test repository triggers operation.' },
)

export const TestRepositoryTriggersInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    triggers: t.Intersect([RepositoryTriggersListSchema, t.Unknown()]),
  },
  {
    title: 'TestRepositoryTriggersInput',
    description: 'Represents the input of a test repository triggers operation.',
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagKeysListSchema = t.Array(TagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeysListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const TagKeysListRequiredExceptionSchema = t.Unknown()

export const InvalidTagKeysListExceptionSchema = t.Unknown()

export const UpdateApprovalRuleTemplateContentOutputSchema = t.Object({
  approvalRuleTemplate: ApprovalRuleTemplateSchema,
})

export const UpdateApprovalRuleTemplateContentInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    newRuleContent: t.Intersect([ApprovalRuleTemplateContentSchema, t.Unknown()]),
    existingRuleContentSha256: t.Optional(t.Intersect([RuleContentSha256Schema, t.Unknown()])),
  },
  { title: 'UpdateApprovalRuleTemplateContentInput' },
)

export const InvalidRuleContentSha256ExceptionSchema = t.Unknown()

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = t.Object({
  approvalRuleTemplate: t.Intersect([ApprovalRuleTemplateSchema, t.Unknown()]),
})

export const UpdateApprovalRuleTemplateDescriptionInputSchema = t.Object(
  {
    approvalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    approvalRuleTemplateDescription: t.Intersect([
      ApprovalRuleTemplateDescriptionSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateApprovalRuleTemplateDescriptionInput' },
)

export const UpdateApprovalRuleTemplateNameOutputSchema = t.Object({
  approvalRuleTemplate: t.Intersect([ApprovalRuleTemplateSchema, t.Unknown()]),
})

export const UpdateApprovalRuleTemplateNameInputSchema = t.Object(
  {
    oldApprovalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
    newApprovalRuleTemplateName: t.Intersect([ApprovalRuleTemplateNameSchema, t.Unknown()]),
  },
  { title: 'UpdateApprovalRuleTemplateNameInput' },
)

export const UpdateCommentOutputSchema = t.Object({
  comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
})

export const UpdateCommentInputSchema = t.Object(
  {
    commentId: t.Intersect([CommentIdSchema, t.Unknown()]),
    content: t.Intersect([ContentSchema, t.Unknown()]),
  },
  { title: 'UpdateCommentInput' },
)

export const CommentNotCreatedByCallerExceptionSchema = t.Unknown()

export const UpdateDefaultBranchInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    defaultBranchName: t.Intersect([BranchNameSchema, t.Unknown()]),
  },
  {
    title: 'UpdateDefaultBranchInput',
    description: 'Represents the input of an update default branch operation.',
  },
)

export const UpdatePullRequestApprovalRuleContentOutputSchema = t.Object({
  approvalRule: t.Intersect([ApprovalRuleSchema, t.Unknown()]),
})

export const UpdatePullRequestApprovalRuleContentInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    approvalRuleName: t.Intersect([ApprovalRuleNameSchema, t.Unknown()]),
    existingRuleContentSha256: t.Optional(t.Intersect([RuleContentSha256Schema, t.Unknown()])),
    newRuleContent: t.Intersect([ApprovalRuleContentSchema, t.Unknown()]),
  },
  { title: 'UpdatePullRequestApprovalRuleContentInput' },
)

export const ApprovalRuleDoesNotExistExceptionSchema = t.Unknown()

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = t.Unknown()

export const UpdatePullRequestApprovalStateInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
    approvalState: t.Intersect([ApprovalStateSchema, t.Unknown()]),
  },
  { title: 'UpdatePullRequestApprovalStateInput' },
)

export const InvalidApprovalStateExceptionSchema = t.Unknown()

export const ApprovalStateRequiredExceptionSchema = t.Unknown()

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = t.Unknown()

export const MaximumNumberOfApprovalsExceededExceptionSchema = t.Unknown()

export const UpdatePullRequestDescriptionOutputSchema = t.Object({
  pullRequest: t.Intersect([PullRequestSchema, t.Unknown()]),
})

export const UpdatePullRequestDescriptionInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
  },
  { title: 'UpdatePullRequestDescriptionInput' },
)

export const UpdatePullRequestStatusOutputSchema = t.Object({
  pullRequest: t.Intersect([PullRequestSchema, t.Unknown()]),
})

export const UpdatePullRequestStatusInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    pullRequestStatus: t.Intersect([PullRequestStatusEnumSchema, t.Unknown()]),
  },
  { title: 'UpdatePullRequestStatusInput' },
)

export const InvalidPullRequestStatusUpdateExceptionSchema = t.Unknown()

export const PullRequestStatusRequiredExceptionSchema = t.Unknown()

export const UpdatePullRequestTitleOutputSchema = t.Object({
  pullRequest: t.Intersect([PullRequestSchema, t.Unknown()]),
})

export const UpdatePullRequestTitleInputSchema = t.Object(
  {
    pullRequestId: t.Intersect([PullRequestIdSchema, t.Unknown()]),
    title: t.Intersect([TitleSchema, t.Unknown()]),
  },
  { title: 'UpdatePullRequestTitleInput' },
)

export const UpdateRepositoryDescriptionInputSchema = t.Object(
  {
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryDescription: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
  },
  {
    title: 'UpdateRepositoryDescriptionInput',
    description: 'Represents the input of an update repository description operation.',
  },
)

export const UpdateRepositoryNameInputSchema = t.Object(
  {
    oldName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    newName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
  },
  {
    title: 'UpdateRepositoryNameInput',
    description: 'Represents the input of an update repository description operation.',
  },
)
