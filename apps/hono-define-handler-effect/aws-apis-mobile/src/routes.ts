import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ProjectNameSchema = Schema.String.annotate({ description: ' Name of the project. ' })

export type ProjectName = Schema.Schema.Type<typeof ProjectNameSchema>

export const ProjectIdSchema = Schema.String.annotate({
  description: ' Unique project identifier. ',
})

export type ProjectId = Schema.Schema.Type<typeof ProjectIdSchema>

export const ProjectRegionSchema = Schema.String.annotate({
  description: ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
})

export type ProjectRegion = Schema.Schema.Type<typeof ProjectRegionSchema>

export const ProjectStateSchema = Schema.Literals(['NORMAL', 'SYNCING', 'IMPORTING']).annotate({
  description: ' Synchronization state for a project. ',
})

export type ProjectState = Schema.Schema.Type<typeof ProjectStateSchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = Schema.Schema.Type<typeof DateSchema>

export const ConsoleUrlSchema = Schema.String

export type ConsoleUrl = Schema.Schema.Type<typeof ConsoleUrlSchema>

export const ResourceTypeSchema = Schema.String.annotate({
  description: ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
})

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const ResourceNameSchema = Schema.String.annotate({
  description:
    ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
})

export type ResourceName = Schema.Schema.Type<typeof ResourceNameSchema>

export const ResourceArnSchema = Schema.String.annotate({
  description: ' AWS resource name which uniquely identifies the resource in AWS systems. ',
})

export type ResourceArn = Schema.Schema.Type<typeof ResourceArnSchema>

export const FeatureSchema = Schema.String.annotate({
  description: ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const AttributeValueSchema = Schema.String.annotate({
  description: ' Value part of key-value attribute pairs. ',
})

export type AttributeValue = Schema.Schema.Type<typeof AttributeValueSchema>

export const AttributesSchema = Schema.Record(Schema.String, AttributeValueSchema).annotate({
  description: ' Key-value attribute pairs. ',
})

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const ResourceSchema = Schema.Struct({
  type: Schema.optionalKey(ResourceTypeSchema),
  name: Schema.optionalKey(ResourceNameSchema),
  arn: Schema.optionalKey(ResourceArnSchema),
  feature: Schema.optionalKey(FeatureSchema),
  attributes: Schema.optionalKey(AttributesSchema),
}).annotate({
  description: ' Information about an instance of an AWS resource associated with a project. ',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResourcesSchema = Schema.Array(ResourceSchema).annotate({
  description: ' List of AWS resources associated with a project. ',
})

export type Resources = Schema.Schema.Type<typeof ResourcesSchema>

export const ProjectDetailsSchema = Schema.Struct({
  name: Schema.optionalKey(ProjectNameSchema),
  projectId: Schema.optionalKey(ProjectIdSchema),
  region: Schema.optionalKey(ProjectRegionSchema),
  state: Schema.optionalKey(ProjectStateSchema),
  createdDate: Schema.optionalKey(
    (() => {
      const M0 = DateSchema
      const M1 = Schema.Unknown.annotate({ description: ' Date the project was created. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  lastUpdatedDate: Schema.optionalKey(
    (() => {
      const M0 = DateSchema
      const M1 = Schema.Unknown.annotate({
        description: ' Date of the last modification of the project. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  consoleUrl: Schema.optionalKey(
    (() => {
      const M0 = ConsoleUrlSchema
      const M1 = Schema.Unknown.annotate({
        description: ' Website URL for this project in the AWS Mobile Hub console. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  resources: Schema.optionalKey(ResourcesSchema),
}).annotate({ description: ' Detailed information about an AWS Mobile Hub project. ' })

export type ProjectDetails = Schema.Schema.Type<typeof ProjectDetailsSchema>

export const CreateProjectResultSchema = Schema.Struct({
  details: Schema.optionalKey(
    (() => {
      const M0 = ProjectDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: ' Detailed information about the created AWS Mobile Hub project. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: ' Result structure used in response to a request to create a project. ',
})

export type CreateProjectResult = Schema.Schema.Type<typeof CreateProjectResultSchema>

export const ErrorMessageSchema = Schema.String.annotate({
  description: ' The Exception Error Message. ',
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const InternalFailureExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description:
    ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
})

export type InternalFailureException = Schema.Schema.Type<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description:
    ' The service is temporarily unavailable. The request should be retried after some time delay. ',
})

export type ServiceUnavailableException = Schema.Schema.Type<
  typeof ServiceUnavailableExceptionSchema
>

export const UnauthorizedExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description: ' Credentials of the caller are insufficient to authorize the request. ',
})

export type UnauthorizedException = Schema.Schema.Type<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description:
    ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
})

export type TooManyRequestsException = Schema.Schema.Type<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description:
    ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
})

export type BadRequestException = Schema.Schema.Type<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({ description: ' No entity can be found with the specified identifier. ' })

export type NotFoundException = Schema.Schema.Type<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({
  description:
    ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
})

export type LimitExceededException = Schema.Schema.Type<typeof LimitExceededExceptionSchema>

export const DeleteProjectResultSchema = Schema.Struct({
  deletedResources: Schema.optionalKey(
    (() => {
      const M0 = ResourcesSchema
      const M1 = Schema.Unknown.annotate({ description: ' Resources which were deleted. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  orphanedResources: Schema.optionalKey(
    (() => {
      const M0 = ResourcesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' Resources which were not deleted, due to a risk of losing potentially important data or files. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: ' Result structure used in response to request to delete a project. ' })

export type DeleteProjectResult = Schema.Schema.Type<typeof DeleteProjectResultSchema>

export const BundleIdSchema = Schema.String.annotate({ description: ' Unique bundle identifier. ' })

export type BundleId = Schema.Schema.Type<typeof BundleIdSchema>

export const BundleTitleSchema = Schema.String.annotate({
  description: ' Title of the download bundle. ',
})

export type BundleTitle = Schema.Schema.Type<typeof BundleTitleSchema>

export const BundleVersionSchema = Schema.String.annotate({
  description: ' Version of the download bundle. ',
})

export type BundleVersion = Schema.Schema.Type<typeof BundleVersionSchema>

export const BundleDescriptionSchema = Schema.String.annotate({
  description: ' Description of the download bundle. ',
})

export type BundleDescription = Schema.Schema.Type<typeof BundleDescriptionSchema>

export const IconUrlSchema = Schema.String.annotate({
  description: ' Icon for the download bundle. ',
})

export type IconUrl = Schema.Schema.Type<typeof IconUrlSchema>

export const PlatformSchema = Schema.Literals([
  'OSX',
  'WINDOWS',
  'LINUX',
  'OBJC',
  'SWIFT',
  'ANDROID',
  'JAVASCRIPT',
]).annotate({ description: ' Developer desktop or target mobile app or website platform. ' })

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const PlatformsSchema = Schema.Array(PlatformSchema).annotate({
  description: ' Developer desktop or mobile app or website platforms. ',
})

export type Platforms = Schema.Schema.Type<typeof PlatformsSchema>

export const BundleDetailsSchema = Schema.Struct({
  bundleId: Schema.optionalKey(BundleIdSchema),
  title: Schema.optionalKey(BundleTitleSchema),
  version: Schema.optionalKey(BundleVersionSchema),
  description: Schema.optionalKey(BundleDescriptionSchema),
  iconUrl: Schema.optionalKey(IconUrlSchema),
  availablePlatforms: Schema.optionalKey(PlatformsSchema),
}).annotate({ description: ' The details of the bundle. ' })

export type BundleDetails = Schema.Schema.Type<typeof BundleDetailsSchema>

export const DescribeBundleResultSchema = Schema.Struct({
  details: Schema.optionalKey(
    (() => {
      const M0 = BundleDetailsSchema
      const M1 = Schema.Unknown.annotate({ description: ' The details of the bundle. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: ' Result structure contains the details of the bundle. ' })

export type DescribeBundleResult = Schema.Schema.Type<typeof DescribeBundleResultSchema>

export const DescribeProjectResultSchema = Schema.Struct({
  details: Schema.optionalKey(ProjectDetailsSchema),
}).annotate({ description: ' Result structure used for requests of project details. ' })

export type DescribeProjectResult = Schema.Schema.Type<typeof DescribeProjectResultSchema>

export const DownloadUrlSchema = Schema.String.annotate({ description: ' The download Url. ' })

export type DownloadUrl = Schema.Schema.Type<typeof DownloadUrlSchema>

export const ExportBundleResultSchema = Schema.Struct({
  downloadUrl: Schema.optionalKey(
    (() => {
      const M0 = DownloadUrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' URL which contains the custom-generated SDK and tool packages used to integrate the client mobile app or web app with the AWS resources created by the AWS Mobile Hub project. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
})

export type ExportBundleResult = Schema.Schema.Type<typeof ExportBundleResultSchema>

export const ShareUrlSchema = Schema.String.annotate({
  description:
    ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
})

export type ShareUrl = Schema.Schema.Type<typeof ShareUrlSchema>

export const SnapshotIdSchema = Schema.String.annotate({
  description:
    ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
})

export type SnapshotId = Schema.Schema.Type<typeof SnapshotIdSchema>

export const ExportProjectResultSchema = Schema.Struct({
  downloadUrl: Schema.optionalKey(
    (() => {
      const M0 = DownloadUrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' URL which can be used to download the exported project configuation file(s). ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  shareUrl: Schema.optionalKey(
    (() => {
      const M0 = ShareUrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  snapshotId: Schema.optionalKey(
    (() => {
      const M0 = SnapshotIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: ' Result structure used for requests to export project configuration details. ',
})

export type ExportProjectResult = Schema.Schema.Type<typeof ExportProjectResultSchema>

export const BundleListSchema = Schema.Array(BundleDetailsSchema).annotate({
  description: ' A list of bundles. ',
})

export type BundleList = Schema.Schema.Type<typeof BundleListSchema>

export const NextTokenSchema = Schema.String.annotate({
  description:
    ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
})

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const ListBundlesResultSchema = Schema.Struct({
  bundleList: Schema.optionalKey(
    (() => {
      const M0 = BundleListSchema
      const M1 = Schema.Unknown.annotate({ description: ' A list of bundles. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  nextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' Pagination token. If non-null pagination token is returned in a result, then pass its value in another request to fetch more entries. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: ' Result structure contains a list of all available bundles with details. ',
})

export type ListBundlesResult = Schema.Schema.Type<typeof ListBundlesResultSchema>

export const ProjectSummarySchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = ProjectNameSchema
      const M1 = Schema.Unknown.annotate({ description: ' Name of the project. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  projectId: Schema.optionalKey(
    (() => {
      const M0 = ProjectIdSchema
      const M1 = Schema.Unknown.annotate({ description: ' Unique project identifier. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: ' Summary information about an AWS Mobile Hub project. ' })

export type ProjectSummary = Schema.Schema.Type<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = Schema.Array(ProjectSummarySchema).annotate({
  description: ' List of projects. ',
})

export type ProjectSummaries = Schema.Schema.Type<typeof ProjectSummariesSchema>

export const ListProjectsResultSchema = Schema.Struct({
  projects: Schema.optionalKey(ProjectSummariesSchema),
  nextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({
  description: ' Result structure used for requests to list projects in AWS Mobile Hub. ',
})

export type ListProjectsResult = Schema.Schema.Type<typeof ListProjectsResultSchema>

export const UpdateProjectResultSchema = Schema.Struct({
  details: Schema.optionalKey(
    (() => {
      const M0 = ProjectDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: ' Detailed information about the updated AWS Mobile Hub project. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: ' Result structure used for requests to updated project configuration. ',
})

export type UpdateProjectResult = Schema.Schema.Type<typeof UpdateProjectResultSchema>

export const AccountActionRequiredExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
}).annotate({ description: ' Account Action is required in order to continue the request. ' })

export type AccountActionRequiredException = Schema.Schema.Type<
  typeof AccountActionRequiredExceptionSchema
>

export const AttributeKeySchema = Schema.String.annotate({
  description: ' Key part of key-value attribute pairs. ',
})

export type AttributeKey = Schema.Schema.Type<typeof AttributeKeySchema>

export const BooleanSchema = Schema.Boolean

export type Boolean = Schema.Schema.Type<typeof BooleanSchema>

export const ContentsSchema = Schema.String.annotate({ description: ' Binary file data. ' })

export type Contents = Schema.Schema.Type<typeof ContentsSchema>

export const CreateProjectRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    (() => {
      const M0 = ContentsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' ZIP or YAML file which contains configuration settings to be used when creating the project. This may be the contents of the file downloaded from the URL provided in an export project operation. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: ' Request structure used to request a project be created. ' })

export type CreateProjectRequest = Schema.Schema.Type<typeof CreateProjectRequestSchema>

export const DeleteProjectRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure used to request a project be deleted. ',
})

export type DeleteProjectRequest = Schema.Schema.Type<typeof DeleteProjectRequestSchema>

export const DescribeBundleRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure to request the details of a specific bundle. ',
})

export type DescribeBundleRequest = Schema.Schema.Type<typeof DescribeBundleRequestSchema>

export const DescribeProjectRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure used to request details about a project. ',
})

export type DescribeProjectRequest = Schema.Schema.Type<typeof DescribeProjectRequestSchema>

export const ExportBundleRequestSchema = Schema.Struct({}).annotate({
  description:
    ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
})

export type ExportBundleRequest = Schema.Schema.Type<typeof ExportBundleRequestSchema>

export const ExportProjectRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure used in requests to export project configuration details. ',
})

export type ExportProjectRequest = Schema.Schema.Type<typeof ExportProjectRequestSchema>

export const MaxResultsSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: ' Maximum number of records to list in a single response. ',
})

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListBundlesRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure to request all available bundles. ',
})

export type ListBundlesRequest = Schema.Schema.Type<typeof ListBundlesRequestSchema>

export const ListProjectsRequestSchema = Schema.Struct({}).annotate({
  description: ' Request structure used to request projects list in AWS Mobile Hub. ',
})

export type ListProjectsRequest = Schema.Schema.Type<typeof ListProjectsRequestSchema>

export const UpdateProjectRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    (() => {
      const M0 = ContentsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' ZIP or YAML file which contains project configuration to be updated. This should be the contents of the file downloaded from the URL provided in an export project operation. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description: ' Request structure used for requests to update project configuration. ',
})

export type UpdateProjectRequest = Schema.Schema.Type<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: ' Maximum number of records to list in a single response. ' }),
      ),
      nextToken: Schema.optionalKey(
        Schema.String.annotate({
          description:
            ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListProjectsResultSchema),
})

export const postProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: ' Name of the project. ' })),
      region: Schema.optionalKey(
        Schema.String.annotate({
          description:
            ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
        }),
      ),
      snapshotId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      contents: Schema.optionalKey(Schema.String.annotate({ description: ' Binary file data. ' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateProjectResultSchema),
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteProjectResultSchema),
})

export const getBundlesBundleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bundleId: Schema.String.annotate({ description: ' Unique bundle identifier. ' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DescribeBundleResultSchema),
})

export const postBundlesBundleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bundleId: Schema.String.annotate({ description: ' Unique bundle identifier. ' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.optionalKey(
        Schema.String.annotate({ description: ' Unique project identifier. ' }),
      ),
      platform: Schema.optionalKey(
        Schema.Literals([
          'OSX',
          'WINDOWS',
          'LINUX',
          'OBJC',
          'SWIFT',
          'ANDROID',
          'JAVASCRIPT',
        ]).annotate({
          description: ' Developer desktop or target mobile app or website platform. ',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportBundleResultSchema),
})

export const getBundlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: ' Maximum number of records to list in a single response. ' }),
      ),
      nextToken: Schema.optionalKey(
        Schema.String.annotate({
          description:
            ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBundlesResultSchema),
})

export const getProjectProjectIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
      syncFromResources: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DescribeProjectResultSchema),
})

export const postExportsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportProjectResultSchema),
})

export const postUpdateProjectIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      contents: Schema.optionalKey(Schema.String.annotate({ description: ' Binary file data. ' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateProjectResultSchema),
})
