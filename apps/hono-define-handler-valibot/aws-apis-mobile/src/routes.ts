import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ProjectNameSchema = v.pipe(v.string(), v.description(' Name of the project. '))

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const ProjectIdSchema = v.pipe(v.string(), v.description(' Unique project identifier. '))

export type ProjectId = v.InferOutput<typeof ProjectIdSchema>

export const ProjectRegionSchema = v.pipe(
  v.string(),
  v.description(' Default region to use for AWS resource creation in the AWS Mobile Hub project. '),
)

export type ProjectRegion = v.InferOutput<typeof ProjectRegionSchema>

export const ProjectStateSchema = v.pipe(
  v.picklist(['NORMAL', 'SYNCING', 'IMPORTING']),
  v.description(' Synchronization state for a project. '),
)

export type ProjectState = v.InferOutput<typeof ProjectStateSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const ConsoleUrlSchema = v.string()

export type ConsoleUrl = v.InferOutput<typeof ConsoleUrlSchema>

export const ResourceTypeSchema = v.pipe(
  v.string(),
  v.description(
    ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
  ),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.description(
    ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
  ),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.description(' AWS resource name which uniquely identifies the resource in AWS systems. '),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const FeatureSchema = v.pipe(
  v.string(),
  v.description(
    ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
  ),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const AttributeValueSchema = v.pipe(
  v.string(),
  v.description(' Value part of key-value attribute pairs. '),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributesSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.description(' Key-value attribute pairs. '),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      type: ResourceTypeSchema,
      name: ResourceNameSchema,
      arn: ResourceArnSchema,
      feature: FeatureSchema,
      attributes: AttributesSchema,
    }),
  ),
  v.description(' Information about an instance of an AWS resource associated with a project. '),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.pipe(
  v.array(ResourceSchema),
  v.description(' List of AWS resources associated with a project. '),
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const ProjectDetailsSchema = v.pipe(
  v.partial(
    v.object({
      name: ProjectNameSchema,
      projectId: ProjectIdSchema,
      region: ProjectRegionSchema,
      state: ProjectStateSchema,
      createdDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Date the project was created. ')),
      ]),
      lastUpdatedDate: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description(' Date of the last modification of the project. ')),
      ]),
      consoleUrl: v.intersect([
        ConsoleUrlSchema,
        v.pipe(
          v.any(),
          v.description(' Website URL for this project in the AWS Mobile Hub console. '),
        ),
      ]),
      resources: ResourcesSchema,
    }),
  ),
  v.description(' Detailed information about an AWS Mobile Hub project. '),
)

export type ProjectDetails = v.InferOutput<typeof ProjectDetailsSchema>

export const CreateProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      details: v.intersect([
        ProjectDetailsSchema,
        v.pipe(
          v.any(),
          v.description(' Detailed information about the created AWS Mobile Hub project. '),
        ),
      ]),
    }),
  ),
  v.description(' Result structure used in response to a request to create a project. '),
)

export type CreateProjectResult = v.InferOutput<typeof CreateProjectResultSchema>

export const ErrorMessageSchema = v.pipe(
  v.string(),
  v.description(' The Exception Error Message. '),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
  ),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    ' The service is temporarily unavailable. The request should be retried after some time delay. ',
  ),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(' Credentials of the caller are insufficient to authorize the request. '),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
  ),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
  ),
)

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(' No entity can be found with the specified identifier. '),
)

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
  ),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DeleteProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      deletedResources: v.intersect([
        ResourcesSchema,
        v.pipe(v.any(), v.description(' Resources which were deleted. ')),
      ]),
      orphanedResources: v.intersect([
        ResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Resources which were not deleted, due to a risk of losing potentially important data or files. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Result structure used in response to request to delete a project. '),
)

export type DeleteProjectResult = v.InferOutput<typeof DeleteProjectResultSchema>

export const BundleIdSchema = v.pipe(v.string(), v.description(' Unique bundle identifier. '))

export type BundleId = v.InferOutput<typeof BundleIdSchema>

export const BundleTitleSchema = v.pipe(
  v.string(),
  v.description(' Title of the download bundle. '),
)

export type BundleTitle = v.InferOutput<typeof BundleTitleSchema>

export const BundleVersionSchema = v.pipe(
  v.string(),
  v.description(' Version of the download bundle. '),
)

export type BundleVersion = v.InferOutput<typeof BundleVersionSchema>

export const BundleDescriptionSchema = v.pipe(
  v.string(),
  v.description(' Description of the download bundle. '),
)

export type BundleDescription = v.InferOutput<typeof BundleDescriptionSchema>

export const IconUrlSchema = v.pipe(v.string(), v.description(' Icon for the download bundle. '))

export type IconUrl = v.InferOutput<typeof IconUrlSchema>

export const PlatformSchema = v.pipe(
  v.picklist(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT']),
  v.description(' Developer desktop or target mobile app or website platform. '),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const PlatformsSchema = v.pipe(
  v.array(PlatformSchema),
  v.description(' Developer desktop or mobile app or website platforms. '),
)

export type Platforms = v.InferOutput<typeof PlatformsSchema>

export const BundleDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: BundleIdSchema,
      title: BundleTitleSchema,
      version: BundleVersionSchema,
      description: BundleDescriptionSchema,
      iconUrl: IconUrlSchema,
      availablePlatforms: PlatformsSchema,
    }),
  ),
  v.description(' The details of the bundle. '),
)

export type BundleDetails = v.InferOutput<typeof BundleDetailsSchema>

export const DescribeBundleResultSchema = v.pipe(
  v.partial(
    v.object({
      details: v.intersect([
        BundleDetailsSchema,
        v.pipe(v.any(), v.description(' The details of the bundle. ')),
      ]),
    }),
  ),
  v.description(' Result structure contains the details of the bundle. '),
)

export type DescribeBundleResult = v.InferOutput<typeof DescribeBundleResultSchema>

export const DescribeProjectResultSchema = v.pipe(
  v.partial(v.object({ details: ProjectDetailsSchema })),
  v.description(' Result structure used for requests of project details. '),
)

export type DescribeProjectResult = v.InferOutput<typeof DescribeProjectResultSchema>

export const DownloadUrlSchema = v.pipe(v.string(), v.description(' The download Url. '))

export type DownloadUrl = v.InferOutput<typeof DownloadUrlSchema>

export const ExportBundleResultSchema = v.pipe(
  v.partial(
    v.object({
      downloadUrl: v.intersect([
        DownloadUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' URL which contains the custom-generated SDK and tool packages used to integrate the client mobile app or web app with the AWS resources created by the AWS Mobile Hub project. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
  ),
)

export type ExportBundleResult = v.InferOutput<typeof ExportBundleResultSchema>

export const ShareUrlSchema = v.pipe(
  v.string(),
  v.description(
    ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
  ),
)

export type ShareUrl = v.InferOutput<typeof ShareUrlSchema>

export const SnapshotIdSchema = v.pipe(
  v.string(),
  v.description(
    ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
  ),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const ExportProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      downloadUrl: v.intersect([
        DownloadUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' URL which can be used to download the exported project configuation file(s). ',
          ),
        ),
      ]),
      shareUrl: v.intersect([
        ShareUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
          ),
        ),
      ]),
      snapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Result structure used for requests to export project configuration details. '),
)

export type ExportProjectResult = v.InferOutput<typeof ExportProjectResultSchema>

export const BundleListSchema = v.pipe(
  v.array(BundleDetailsSchema),
  v.description(' A list of bundles. '),
)

export type BundleList = v.InferOutput<typeof BundleListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.description(
    ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
  ),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListBundlesResultSchema = v.pipe(
  v.partial(
    v.object({
      bundleList: v.intersect([
        BundleListSchema,
        v.pipe(v.any(), v.description(' A list of bundles. ')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Pagination token. If non-null pagination token is returned in a result, then pass its value in another request to fetch more entries. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Result structure contains a list of all available bundles with details. '),
)

export type ListBundlesResult = v.InferOutput<typeof ListBundlesResultSchema>

export const ProjectSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description(' Name of the project. ')),
      ]),
      projectId: v.intersect([
        ProjectIdSchema,
        v.pipe(v.any(), v.description(' Unique project identifier. ')),
      ]),
    }),
  ),
  v.description(' Summary information about an AWS Mobile Hub project. '),
)

export type ProjectSummary = v.InferOutput<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = v.pipe(
  v.array(ProjectSummarySchema),
  v.description(' List of projects. '),
)

export type ProjectSummaries = v.InferOutput<typeof ProjectSummariesSchema>

export const ListProjectsResultSchema = v.pipe(
  v.partial(v.object({ projects: ProjectSummariesSchema, nextToken: NextTokenSchema })),
  v.description(' Result structure used for requests to list projects in AWS Mobile Hub. '),
)

export type ListProjectsResult = v.InferOutput<typeof ListProjectsResultSchema>

export const UpdateProjectResultSchema = v.pipe(
  v.partial(
    v.object({
      details: v.intersect([
        ProjectDetailsSchema,
        v.pipe(
          v.any(),
          v.description(' Detailed information about the updated AWS Mobile Hub project. '),
        ),
      ]),
    }),
  ),
  v.description(' Result structure used for requests to updated project configuration. '),
)

export type UpdateProjectResult = v.InferOutput<typeof UpdateProjectResultSchema>

export const AccountActionRequiredExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(' Account Action is required in order to continue the request. '),
)

export type AccountActionRequiredException = v.InferOutput<
  typeof AccountActionRequiredExceptionSchema
>

export const AttributeKeySchema = v.pipe(
  v.string(),
  v.description(' Key part of key-value attribute pairs. '),
)

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ContentsSchema = v.pipe(v.string(), v.description(' Binary file data. '))

export type Contents = v.InferOutput<typeof ContentsSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.intersect([
        ContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' ZIP or YAML file which contains configuration settings to be used when creating the project. This may be the contents of the file downloaded from the URL provided in an export project operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Request structure used to request a project be created. '),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DeleteProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure used to request a project be deleted. '),
)

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DescribeBundleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure to request the details of a specific bundle. '),
)

export type DescribeBundleRequest = v.InferOutput<typeof DescribeBundleRequestSchema>

export const DescribeProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure used to request details about a project. '),
)

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const ExportBundleRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
  ),
)

export type ExportBundleRequest = v.InferOutput<typeof ExportBundleRequestSchema>

export const ExportProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure used in requests to export project configuration details. '),
)

export type ExportProjectRequest = v.InferOutput<typeof ExportProjectRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(' Maximum number of records to list in a single response. '),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBundlesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure to request all available bundles. '),
)

export type ListBundlesRequest = v.InferOutput<typeof ListBundlesRequestSchema>

export const ListProjectsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Request structure used to request projects list in AWS Mobile Hub. '),
)

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const UpdateProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.intersect([
        ContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' ZIP or YAML file which contains project configuration to be updated. This should be the contents of the file downloaded from the URL provided in an export project operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Request structure used for requests to update project configuration. '),
)

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(' Maximum number of records to list in a single response. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListProjectsResultSchema,
})

export const postProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description(' Name of the project. ')),
      region: v.pipe(
        v.string(),
        v.description(
          ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
        ),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.description(
          ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(v.object({ contents: v.pipe(v.string(), v.description(' Binary file data. ')) })),
  response: CreateProjectResultSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteProjectResultSchema,
})

export const getBundlesBundleIdHandler = defineHandler({
  param: v.object({ bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeBundleResultSchema,
})

export const postBundlesBundleIdHandler = defineHandler({
  param: v.object({ bundleId: v.pipe(v.string(), v.description(' Unique bundle identifier. ')) }),
  query: v.partial(
    v.object({
      projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
      platform: v.pipe(
        v.picklist(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT']),
        v.description(' Developer desktop or target mobile app or website platform. '),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExportBundleResultSchema,
})

export const getBundlesHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(' Maximum number of records to list in a single response. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListBundlesResultSchema,
})

export const getProjectProjectIdHandler = defineHandler({
  query: v.object({
    projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
    syncFromResources: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeProjectResultSchema,
})

export const postExportsProjectIdHandler = defineHandler({
  param: v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ExportProjectResultSchema,
})

export const postUpdateProjectIdHandler = defineHandler({
  query: v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(v.object({ contents: v.pipe(v.string(), v.description(' Binary file data. ')) })),
  response: UpdateProjectResultSchema,
})
