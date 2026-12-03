import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  description: ' Name of the project. ',
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const ProjectIdSchema = Type.String({
  ref: 'ProjectId',
  description: ' Unique project identifier. ',
})

export type ProjectId = Static<typeof ProjectIdSchema>

export const ProjectRegionSchema = Type.String({
  ref: 'ProjectRegion',
  description: ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
})

export type ProjectRegion = Static<typeof ProjectRegionSchema>

export const ProjectStateSchema = Type.Union(
  [Type.Literal('NORMAL'), Type.Literal('SYNCING'), Type.Literal('IMPORTING')],
  { ref: 'ProjectState', description: ' Synchronization state for a project. ' },
)

export type ProjectState = Static<typeof ProjectStateSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const ConsoleUrlSchema = Type.String({ ref: 'ConsoleUrl' })

export type ConsoleUrl = Static<typeof ConsoleUrlSchema>

export const ResourceTypeSchema = Type.String({
  ref: 'ResourceType',
  description: ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  description:
    ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  description: ' AWS resource name which uniquely identifies the resource in AWS systems. ',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const FeatureSchema = Type.String({
  ref: 'Feature',
  description: ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
})

export type Feature = Static<typeof FeatureSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  description: ' Value part of key-value attribute pairs. ',
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributesSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'Attributes',
  description: ' Key-value attribute pairs. ',
})

export type Attributes = Static<typeof AttributesSchema>

export const ResourceSchema = Type.Object(
  {
    type: Type.Optional(ResourceTypeSchema),
    name: Type.Optional(ResourceNameSchema),
    arn: Type.Optional(ResourceArnSchema),
    feature: Type.Optional(FeatureSchema),
    attributes: Type.Optional(AttributesSchema),
  },
  {
    ref: 'Resource',
    description: ' Information about an instance of an AWS resource associated with a project. ',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, {
  ref: 'Resources',
  description: ' List of AWS resources associated with a project. ',
})

export type Resources = Static<typeof ResourcesSchema>

export const ProjectDetailsSchema = Type.Object(
  {
    name: Type.Optional(ProjectNameSchema),
    projectId: Type.Optional(ProjectIdSchema),
    region: Type.Optional(ProjectRegionSchema),
    state: Type.Optional(ProjectStateSchema),
    createdDate: Type.Optional(
      Type.Intersect([DateSchema, Type.Any({ description: ' Date the project was created. ' })]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: ' Date of the last modification of the project. ' }),
      ]),
    ),
    consoleUrl: Type.Optional(
      Type.Intersect([
        ConsoleUrlSchema,
        Type.Any({ description: ' Website URL for this project in the AWS Mobile Hub console. ' }),
      ]),
    ),
    resources: Type.Optional(ResourcesSchema),
  },
  { ref: 'ProjectDetails', description: ' Detailed information about an AWS Mobile Hub project. ' },
)

export type ProjectDetails = Static<typeof ProjectDetailsSchema>

export const CreateProjectResultSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([
        ProjectDetailsSchema,
        Type.Any({
          description: ' Detailed information about the created AWS Mobile Hub project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateProjectResult',
    description: ' Result structure used in response to a request to create a project. ',
  },
)

export type CreateProjectResult = Static<typeof CreateProjectResultSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  description: ' The Exception Error Message. ',
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const InternalFailureExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InternalFailureException',
    description:
      ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
  },
)

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'ServiceUnavailableException',
    description:
      ' The service is temporarily unavailable. The request should be retried after some time delay. ',
  },
)

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'UnauthorizedException',
    description: ' Credentials of the caller are insufficient to authorize the request. ',
  },
)

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'TooManyRequestsException',
    description:
      ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
  },
)

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'BadRequestException',
    description:
      ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
  },
)

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'NotFoundException',
    description: ' No entity can be found with the specified identifier. ',
  },
)

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'LimitExceededException',
    description:
      ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
  },
)

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteProjectResultSchema = Type.Object(
  {
    deletedResources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({ description: ' Resources which were deleted. ' }),
      ]),
    ),
    orphanedResources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({
          description:
            ' Resources which were not deleted, due to a risk of losing potentially important data or files. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteProjectResult',
    description: ' Result structure used in response to request to delete a project. ',
  },
)

export type DeleteProjectResult = Static<typeof DeleteProjectResultSchema>

export const BundleIdSchema = Type.String({
  ref: 'BundleId',
  description: ' Unique bundle identifier. ',
})

export type BundleId = Static<typeof BundleIdSchema>

export const BundleTitleSchema = Type.String({
  ref: 'BundleTitle',
  description: ' Title of the download bundle. ',
})

export type BundleTitle = Static<typeof BundleTitleSchema>

export const BundleVersionSchema = Type.String({
  ref: 'BundleVersion',
  description: ' Version of the download bundle. ',
})

export type BundleVersion = Static<typeof BundleVersionSchema>

export const BundleDescriptionSchema = Type.String({
  ref: 'BundleDescription',
  description: ' Description of the download bundle. ',
})

export type BundleDescription = Static<typeof BundleDescriptionSchema>

export const IconUrlSchema = Type.String({
  ref: 'IconUrl',
  description: ' Icon for the download bundle. ',
})

export type IconUrl = Static<typeof IconUrlSchema>

export const PlatformSchema = Type.Union(
  [
    Type.Literal('OSX'),
    Type.Literal('WINDOWS'),
    Type.Literal('LINUX'),
    Type.Literal('OBJC'),
    Type.Literal('SWIFT'),
    Type.Literal('ANDROID'),
    Type.Literal('JAVASCRIPT'),
  ],
  { ref: 'Platform', description: ' Developer desktop or target mobile app or website platform. ' },
)

export type Platform = Static<typeof PlatformSchema>

export const PlatformsSchema = Type.Array(PlatformSchema, {
  ref: 'Platforms',
  description: ' Developer desktop or mobile app or website platforms. ',
})

export type Platforms = Static<typeof PlatformsSchema>

export const BundleDetailsSchema = Type.Object(
  {
    bundleId: Type.Optional(BundleIdSchema),
    title: Type.Optional(BundleTitleSchema),
    version: Type.Optional(BundleVersionSchema),
    description: Type.Optional(BundleDescriptionSchema),
    iconUrl: Type.Optional(IconUrlSchema),
    availablePlatforms: Type.Optional(PlatformsSchema),
  },
  { ref: 'BundleDetails', description: ' The details of the bundle. ' },
)

export type BundleDetails = Static<typeof BundleDetailsSchema>

export const DescribeBundleResultSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([
        BundleDetailsSchema,
        Type.Any({ description: ' The details of the bundle. ' }),
      ]),
    ),
  },
  {
    ref: 'DescribeBundleResult',
    description: ' Result structure contains the details of the bundle. ',
  },
)

export type DescribeBundleResult = Static<typeof DescribeBundleResultSchema>

export const DescribeProjectResultSchema = Type.Object(
  { details: Type.Optional(ProjectDetailsSchema) },
  {
    ref: 'DescribeProjectResult',
    description: ' Result structure used for requests of project details. ',
  },
)

export type DescribeProjectResult = Static<typeof DescribeProjectResultSchema>

export const DownloadUrlSchema = Type.String({
  ref: 'DownloadUrl',
  description: ' The download Url. ',
})

export type DownloadUrl = Static<typeof DownloadUrlSchema>

export const ExportBundleResultSchema = Type.Object(
  {
    downloadUrl: Type.Optional(
      Type.Intersect([
        DownloadUrlSchema,
        Type.Any({
          description:
            ' URL which contains the custom-generated SDK and tool packages used to integrate the client mobile app or web app with the AWS resources created by the AWS Mobile Hub project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportBundleResult',
    description:
      ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
  },
)

export type ExportBundleResult = Static<typeof ExportBundleResultSchema>

export const ShareUrlSchema = Type.String({
  ref: 'ShareUrl',
  description:
    ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
})

export type ShareUrl = Static<typeof ShareUrlSchema>

export const SnapshotIdSchema = Type.String({
  ref: 'SnapshotId',
  description:
    ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
})

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const ExportProjectResultSchema = Type.Object(
  {
    downloadUrl: Type.Optional(
      Type.Intersect([
        DownloadUrlSchema,
        Type.Any({
          description:
            ' URL which can be used to download the exported project configuation file(s). ',
        }),
      ]),
    ),
    shareUrl: Type.Optional(
      Type.Intersect([
        ShareUrlSchema,
        Type.Any({
          description:
            ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
        }),
      ]),
    ),
    snapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportProjectResult',
    description: ' Result structure used for requests to export project configuration details. ',
  },
)

export type ExportProjectResult = Static<typeof ExportProjectResultSchema>

export const BundleListSchema = Type.Array(BundleDetailsSchema, {
  ref: 'BundleList',
  description: ' A list of bundles. ',
})

export type BundleList = Static<typeof BundleListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  description:
    ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListBundlesResultSchema = Type.Object(
  {
    bundleList: Type.Optional(
      Type.Intersect([BundleListSchema, Type.Any({ description: ' A list of bundles. ' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' Pagination token. If non-null pagination token is returned in a result, then pass its value in another request to fetch more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListBundlesResult',
    description: ' Result structure contains a list of all available bundles with details. ',
  },
)

export type ListBundlesResult = Static<typeof ListBundlesResultSchema>

export const ProjectSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ProjectNameSchema, Type.Any({ description: ' Name of the project. ' })]),
    ),
    projectId: Type.Optional(
      Type.Intersect([ProjectIdSchema, Type.Any({ description: ' Unique project identifier. ' })]),
    ),
  },
  { ref: 'ProjectSummary', description: ' Summary information about an AWS Mobile Hub project. ' },
)

export type ProjectSummary = Static<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = Type.Array(ProjectSummarySchema, {
  ref: 'ProjectSummaries',
  description: ' List of projects. ',
})

export type ProjectSummaries = Static<typeof ProjectSummariesSchema>

export const ListProjectsResultSchema = Type.Object(
  { projects: Type.Optional(ProjectSummariesSchema), nextToken: Type.Optional(NextTokenSchema) },
  {
    ref: 'ListProjectsResult',
    description: ' Result structure used for requests to list projects in AWS Mobile Hub. ',
  },
)

export type ListProjectsResult = Static<typeof ListProjectsResultSchema>

export const UpdateProjectResultSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([
        ProjectDetailsSchema,
        Type.Any({
          description: ' Detailed information about the updated AWS Mobile Hub project. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateProjectResult',
    description: ' Result structure used for requests to updated project configuration. ',
  },
)

export type UpdateProjectResult = Static<typeof UpdateProjectResultSchema>

export const AccountActionRequiredExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'AccountActionRequiredException',
    description: ' Account Action is required in order to continue the request. ',
  },
)

export type AccountActionRequiredException = Static<typeof AccountActionRequiredExceptionSchema>

export const AttributeKeySchema = Type.String({
  ref: 'AttributeKey',
  description: ' Key part of key-value attribute pairs. ',
})

export type AttributeKey = Static<typeof AttributeKeySchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ContentsSchema = Type.String({ ref: 'Contents', description: ' Binary file data. ' })

export type Contents = Static<typeof ContentsSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Intersect([
        ContentsSchema,
        Type.Any({
          description:
            ' ZIP or YAML file which contains configuration settings to be used when creating the project. This may be the contents of the file downloaded from the URL provided in an export project operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateProjectRequest',
    description: ' Request structure used to request a project be created. ',
  },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DeleteProjectRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteProjectRequest',
    description: ' Request structure used to request a project be deleted. ',
  },
)

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DescribeBundleRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeBundleRequest',
    description: ' Request structure to request the details of a specific bundle. ',
  },
)

export type DescribeBundleRequest = Static<typeof DescribeBundleRequestSchema>

export const DescribeProjectRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeProjectRequest',
    description: ' Request structure used to request details about a project. ',
  },
)

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const ExportBundleRequestSchema = Type.Object(
  {},
  {
    ref: 'ExportBundleRequest',
    description:
      ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
  },
)

export type ExportBundleRequest = Static<typeof ExportBundleRequestSchema>

export const ExportProjectRequestSchema = Type.Object(
  {},
  {
    ref: 'ExportProjectRequest',
    description: ' Request structure used in requests to export project configuration details. ',
  },
)

export type ExportProjectRequest = Static<typeof ExportProjectRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  description: ' Maximum number of records to list in a single response. ',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListBundlesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListBundlesRequest',
    description: ' Request structure to request all available bundles. ',
  },
)

export type ListBundlesRequest = Static<typeof ListBundlesRequestSchema>

export const ListProjectsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListProjectsRequest',
    description: ' Request structure used to request projects list in AWS Mobile Hub. ',
  },
)

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Intersect([
        ContentsSchema,
        Type.Any({
          description:
            ' ZIP or YAML file which contains project configuration to be updated. This should be the contents of the file downloaded from the URL provided in an export project operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateProjectRequest',
    description: ' Request structure used for requests to update project configuration. ',
  },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
