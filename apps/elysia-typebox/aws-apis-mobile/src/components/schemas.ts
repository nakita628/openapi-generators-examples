import { t } from 'elysia'

export const ProjectNameSchema = t.String({ description: ' Name of the project. ' })

export const ProjectIdSchema = t.String({ description: ' Unique project identifier. ' })

export const ProjectRegionSchema = t.String({
  description: ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
})

export const ProjectStateSchema = t.UnionEnum(['NORMAL', 'SYNCING', 'IMPORTING'], {
  description: ' Synchronization state for a project. ',
  default: undefined,
})

export const DateSchema = t.Date()

export const ConsoleUrlSchema = t.String()

export const ResourceTypeSchema = t.String({
  description: ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
})

export const ResourceNameSchema = t.String({
  description:
    ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
})

export const ResourceArnSchema = t.String({
  description: ' AWS resource name which uniquely identifies the resource in AWS systems. ',
})

export const FeatureSchema = t.String({
  description: ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
})

export const AttributeValueSchema = t.String({
  description: ' Value part of key-value attribute pairs. ',
})

export const AttributesSchema = t.Record(t.String(), AttributeValueSchema, {
  description: ' Key-value attribute pairs. ',
})

export const ResourceSchema = t.Object(
  {
    type: t.Optional(ResourceTypeSchema),
    name: t.Optional(ResourceNameSchema),
    arn: t.Optional(ResourceArnSchema),
    feature: t.Optional(FeatureSchema),
    attributes: t.Optional(AttributesSchema),
  },
  { description: ' Information about an instance of an AWS resource associated with a project. ' },
)

export const ResourcesSchema = t.Array(ResourceSchema, {
  description: ' List of AWS resources associated with a project. ',
})

export const ProjectDetailsSchema = t.Object(
  {
    name: t.Optional(ProjectNameSchema),
    projectId: t.Optional(ProjectIdSchema),
    region: t.Optional(ProjectRegionSchema),
    state: t.Optional(ProjectStateSchema),
    createdDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    consoleUrl: t.Optional(t.Intersect([ConsoleUrlSchema, t.Unknown()])),
    resources: t.Optional(ResourcesSchema),
  },
  { description: ' Detailed information about an AWS Mobile Hub project. ' },
)

export const CreateProjectResultSchema = t.Object(
  { details: t.Optional(t.Intersect([ProjectDetailsSchema, t.Unknown()])) },
  { description: ' Result structure used in response to a request to create a project. ' },
)

export const ErrorMessageSchema = t.String({ description: ' The Exception Error Message. ' })

export const InternalFailureExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
  },
)

export const ServiceUnavailableExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      ' The service is temporarily unavailable. The request should be retried after some time delay. ',
  },
)

export const UnauthorizedExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: ' Credentials of the caller are insufficient to authorize the request. ' },
)

export const TooManyRequestsExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
  },
)

export const BadRequestExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
  },
)

export const NotFoundExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: ' No entity can be found with the specified identifier. ' },
)

export const LimitExceededExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
  },
)

export const DeleteProjectResultSchema = t.Object(
  {
    deletedResources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
    orphanedResources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
  },
  { description: ' Result structure used in response to request to delete a project. ' },
)

export const BundleIdSchema = t.String({ description: ' Unique bundle identifier. ' })

export const BundleTitleSchema = t.String({ description: ' Title of the download bundle. ' })

export const BundleVersionSchema = t.String({ description: ' Version of the download bundle. ' })

export const BundleDescriptionSchema = t.String({
  description: ' Description of the download bundle. ',
})

export const IconUrlSchema = t.String({ description: ' Icon for the download bundle. ' })

export const PlatformSchema = t.UnionEnum(
  ['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'],
  {
    description: ' Developer desktop or target mobile app or website platform. ',
    default: undefined,
  },
)

export const PlatformsSchema = t.Array(PlatformSchema, {
  description: ' Developer desktop or mobile app or website platforms. ',
})

export const BundleDetailsSchema = t.Object(
  {
    bundleId: t.Optional(BundleIdSchema),
    title: t.Optional(BundleTitleSchema),
    version: t.Optional(BundleVersionSchema),
    description: t.Optional(BundleDescriptionSchema),
    iconUrl: t.Optional(IconUrlSchema),
    availablePlatforms: t.Optional(PlatformsSchema),
  },
  { description: ' The details of the bundle. ' },
)

export const DescribeBundleResultSchema = t.Object(
  { details: t.Optional(t.Intersect([BundleDetailsSchema, t.Unknown()])) },
  { description: ' Result structure contains the details of the bundle. ' },
)

export const DescribeProjectResultSchema = t.Object(
  { details: t.Optional(ProjectDetailsSchema) },
  { description: ' Result structure used for requests of project details. ' },
)

export const DownloadUrlSchema = t.String({ description: ' The download Url. ' })

export const ExportBundleResultSchema = t.Object(
  { downloadUrl: t.Optional(t.Intersect([DownloadUrlSchema, t.Unknown()])) },
  {
    description:
      ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
  },
)

export const ShareUrlSchema = t.String({
  description:
    ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
})

export const SnapshotIdSchema = t.String({
  description:
    ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
})

export const ExportProjectResultSchema = t.Object(
  {
    downloadUrl: t.Optional(t.Intersect([DownloadUrlSchema, t.Unknown()])),
    shareUrl: t.Optional(t.Intersect([ShareUrlSchema, t.Unknown()])),
    snapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  },
  { description: ' Result structure used for requests to export project configuration details. ' },
)

export const BundleListSchema = t.Array(BundleDetailsSchema, {
  description: ' A list of bundles. ',
})

export const NextTokenSchema = t.String({
  description:
    ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
})

export const ListBundlesResultSchema = t.Object(
  {
    bundleList: t.Optional(t.Intersect([BundleListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' Result structure contains a list of all available bundles with details. ' },
)

export const ProjectSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    projectId: t.Optional(t.Intersect([ProjectIdSchema, t.Unknown()])),
  },
  { description: ' Summary information about an AWS Mobile Hub project. ' },
)

export const ProjectSummariesSchema = t.Array(ProjectSummarySchema, {
  description: ' List of projects. ',
})

export const ListProjectsResultSchema = t.Object(
  { projects: t.Optional(ProjectSummariesSchema), nextToken: t.Optional(NextTokenSchema) },
  { description: ' Result structure used for requests to list projects in AWS Mobile Hub. ' },
)

export const UpdateProjectResultSchema = t.Object(
  { details: t.Optional(t.Intersect([ProjectDetailsSchema, t.Unknown()])) },
  { description: ' Result structure used for requests to updated project configuration. ' },
)

export const AccountActionRequiredExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: ' Account Action is required in order to continue the request. ' },
)

export const AttributeKeySchema = t.String({
  description: ' Key part of key-value attribute pairs. ',
})

export const BooleanSchema = t.Boolean()

export const ContentsSchema = t.String({ description: ' Binary file data. ' })

export const CreateProjectRequestSchema = t.Object(
  { contents: t.Optional(t.Intersect([ContentsSchema, t.Unknown()])) },
  {
    title: 'CreateProjectRequest',
    description: ' Request structure used to request a project be created. ',
  },
)

export const DeleteProjectRequestSchema = t.Object(
  {},
  {
    title: 'DeleteProjectRequest',
    description: ' Request structure used to request a project be deleted. ',
  },
)

export const DescribeBundleRequestSchema = t.Object(
  {},
  {
    title: 'DescribeBundleRequest',
    description: ' Request structure to request the details of a specific bundle. ',
  },
)

export const DescribeProjectRequestSchema = t.Object(
  {},
  {
    title: 'DescribeProjectRequest',
    description: ' Request structure used to request details about a project. ',
  },
)

export const ExportBundleRequestSchema = t.Object(
  {},
  {
    title: 'ExportBundleRequest',
    description:
      ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
  },
)

export const ExportProjectRequestSchema = t.Object(
  {},
  {
    title: 'ExportProjectRequest',
    description: ' Request structure used in requests to export project configuration details. ',
  },
)

export const MaxResultsSchema = t.Integer({
  maximum: 9007199254740991,
  description: ' Maximum number of records to list in a single response. ',
})

export const ListBundlesRequestSchema = t.Object(
  {},
  {
    title: 'ListBundlesRequest',
    description: ' Request structure to request all available bundles. ',
  },
)

export const ListProjectsRequestSchema = t.Object(
  {},
  {
    title: 'ListProjectsRequest',
    description: ' Request structure used to request projects list in AWS Mobile Hub. ',
  },
)

export const UpdateProjectRequestSchema = t.Object(
  { contents: t.Optional(t.Intersect([ContentsSchema, t.Unknown()])) },
  {
    title: 'UpdateProjectRequest',
    description: ' Request structure used for requests to update project configuration. ',
  },
)
