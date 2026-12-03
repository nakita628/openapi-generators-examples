import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SuccessSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Specifies whether (true) or not (false) AWS Import/Export updated your job.'),
  ),
  v.metadata({ ref: 'Success' }),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const CancelJobOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Success: SuccessSchema })),
    v.description('Output structure for the CancelJob operation.'),
  ),
  v.metadata({ ref: 'CancelJobOutput' }),
)

export type CancelJobOutput = v.InferOutput<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.description('The human-readable description of a particular error.')),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The JOBID was missing, not found, or not associated with the AWS account.'),
  ),
  v.metadata({ ref: 'InvalidJobIdException' }),
)

export type InvalidJobIdException = v.InferOutput<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('Indicates that the specified job has expired out of the system.'),
  ),
  v.metadata({ ref: 'ExpiredJobIdException' }),
)

export type ExpiredJobIdException = v.InferOutput<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The specified job ID has been canceled and is no longer valid.'),
  ),
  v.metadata({ ref: 'CanceledJobIdException' }),
)

export type CanceledJobIdException = v.InferOutput<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('AWS Import/Export cannot cancel the job'),
  ),
  v.metadata({ ref: 'UnableToCancelJobIdException' }),
)

export type UnableToCancelJobIdException = v.InferOutput<typeof UnableToCancelJobIdExceptionSchema>

export const InvalidAccessKeyIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
    ),
  ),
  v.metadata({ ref: 'InvalidAccessKeyIdException' }),
)

export type InvalidAccessKeyIdException = v.InferOutput<typeof InvalidAccessKeyIdExceptionSchema>

export const InvalidVersionExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The client tool version is invalid.'),
  ),
  v.metadata({ ref: 'InvalidVersionException' }),
)

export type InvalidVersionException = v.InferOutput<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.description('A unique identifier which refers to a particular job.')),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Import', 'Export']),
    v.description('Specifies whether the job to initiate is an import or export job.'),
  ),
  v.metadata({ ref: 'JobType' }),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const SignatureSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
    ),
  ),
  v.metadata({ ref: 'Signature' }),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const SignatureFileContentsSchema = v.pipe(
  v.pipe(v.string(), v.description('The actual text of the SIGNATURE file to be written to disk.')),
  v.metadata({ ref: 'SignatureFileContents' }),
)

export type SignatureFileContents = v.InferOutput<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
    ),
  ),
  v.metadata({ ref: 'WarningMessage' }),
)

export type WarningMessage = v.InferOutput<typeof WarningMessageSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.description('The associated description for this object.')),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const URLSchema = v.pipe(
  v.pipe(v.string(), v.description('The URL for a given Artifact.')),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const ArtifactSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Description: DescriptionSchema, URL: URLSchema })),
    v.description(
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
    ),
  ),
  v.metadata({ ref: 'Artifact' }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactListSchema = v.pipe(
  v.pipe(v.array(ArtifactSchema), v.description('A collection of artifacts.')),
  v.metadata({ ref: 'ArtifactList' }),
)

export type ArtifactList = v.InferOutput<typeof ArtifactListSchema>

export const CreateJobOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobId: JobIdSchema,
        JobType: JobTypeSchema,
        Signature: SignatureSchema,
        SignatureFileContents: SignatureFileContentsSchema,
        WarningMessage: WarningMessageSchema,
        ArtifactList: ArtifactListSchema,
      }),
    ),
    v.description('Output structure for the CreateJob operation.'),
  ),
  v.metadata({ ref: 'CreateJobOutput' }),
)

export type CreateJobOutput = v.InferOutput<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more required parameters was missing from the request.'),
  ),
  v.metadata({ ref: 'MissingParameterException' }),
)

export type MissingParameterException = v.InferOutput<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more parameters had an invalid value.'),
  ),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The address specified in the manifest is invalid.'),
  ),
  v.metadata({ ref: 'InvalidAddressException' }),
)

export type InvalidAddressException = v.InferOutput<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more manifest fields was invalid. Please correct and resubmit.'),
  ),
  v.metadata({ ref: 'InvalidManifestFieldException' }),
)

export type InvalidManifestFieldException = v.InferOutput<
  typeof InvalidManifestFieldExceptionSchema
>

export const MissingManifestFieldExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
    ),
  ),
  v.metadata({ ref: 'MissingManifestFieldException' }),
)

export type MissingManifestFieldException = v.InferOutput<
  typeof MissingManifestFieldExceptionSchema
>

export const NoSuchBucketExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
    ),
  ),
  v.metadata({ ref: 'NoSuchBucketException' }),
)

export type NoSuchBucketException = v.InferOutput<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more required customs parameters was missing from the manifest.'),
  ),
  v.metadata({ ref: 'MissingCustomsException' }),
)

export type MissingCustomsException = v.InferOutput<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('One or more customs parameters was invalid. Please correct and resubmit.'),
  ),
  v.metadata({ ref: 'InvalidCustomsException' }),
)

export type InvalidCustomsException = v.InferOutput<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('File system specified in export manifest is invalid.'),
  ),
  v.metadata({ ref: 'InvalidFileSystemException' }),
)

export type InvalidFileSystemException = v.InferOutput<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
    ),
  ),
  v.metadata({ ref: 'MultipleRegionsException' }),
)

export type MultipleRegionsException = v.InferOutput<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('The account specified does not have the appropriate bucket permissions.'),
  ),
  v.metadata({ ref: 'BucketPermissionException' }),
)

export type BucketPermissionException = v.InferOutput<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('Your manifest is not well-formed.'),
  ),
  v.metadata({ ref: 'MalformedManifestException' }),
)

export type MalformedManifestException = v.InferOutput<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description(
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
    ),
  ),
  v.metadata({ ref: 'CreateJobQuotaExceededException' }),
)

export type CreateJobQuotaExceededException = v.InferOutput<
  typeof CreateJobQuotaExceededExceptionSchema
>

export const GenericStringSchema = v.pipe(v.string(), v.metadata({ ref: 'GenericString' }))

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = v.pipe(
  v.partial(v.object({ ShippingLabelURL: GenericStringSchema, Warning: GenericStringSchema })),
  v.metadata({ ref: 'GetShippingLabelOutput' }),
)

export type GetShippingLabelOutput = v.InferOutput<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A token representing the location of the storage device, such as "AtAWS".'),
  ),
  v.metadata({ ref: 'LocationCode' }),
)

export type LocationCode = v.InferOutput<typeof LocationCodeSchema>

export const LocationMessageSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A more human readable form of the physical location of the storage device.'),
  ),
  v.metadata({ ref: 'LocationMessage' }),
)

export type LocationMessage = v.InferOutput<typeof LocationMessageSchema>

export const ProgressCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A token representing the state of the job, such as "Started".'),
  ),
  v.metadata({ ref: 'ProgressCode' }),
)

export type ProgressCode = v.InferOutput<typeof ProgressCodeSchema>

export const ProgressMessageSchema = v.pipe(
  v.pipe(v.string(), v.description('A more human readable form of the job status.')),
  v.metadata({ ref: 'ProgressMessage' }),
)

export type ProgressMessage = v.InferOutput<typeof ProgressMessageSchema>

export const CarrierSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Name of the shipping company. This value is included when the LocationCode is "Returned".',
    ),
  ),
  v.metadata({ ref: 'Carrier' }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const TrackingNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
    ),
  ),
  v.metadata({ ref: 'TrackingNumber' }),
)

export type TrackingNumber = v.InferOutput<typeof TrackingNumberSchema>

export const LogBucketSchema = v.pipe(
  v.pipe(v.string(), v.description('Amazon S3 bucket for user logs.')),
  v.metadata({ ref: 'LogBucket' }),
)

export type LogBucket = v.InferOutput<typeof LogBucketSchema>

export const LogKeySchema = v.pipe(
  v.pipe(v.string(), v.description('The key where the user logs were stored.')),
  v.metadata({ ref: 'LogKey' }),
)

export type LogKey = v.InferOutput<typeof LogKeySchema>

export const ErrorCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
    ),
  ),
  v.metadata({ ref: 'ErrorCount' }),
)

export type ErrorCount = v.InferOutput<typeof ErrorCountSchema>

export const CurrentManifestSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The last manifest submitted, which will be used to process the job.'),
  ),
  v.metadata({ ref: 'CurrentManifest' }),
)

export type CurrentManifest = v.InferOutput<typeof CurrentManifestSchema>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
    ),
  ),
  v.metadata({ ref: 'CreationDate' }),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const GetStatusOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobId: JobIdSchema,
        JobType: JobTypeSchema,
        LocationCode: LocationCodeSchema,
        LocationMessage: LocationMessageSchema,
        ProgressCode: ProgressCodeSchema,
        ProgressMessage: ProgressMessageSchema,
        Carrier: CarrierSchema,
        TrackingNumber: TrackingNumberSchema,
        LogBucket: LogBucketSchema,
        LogKey: LogKeySchema,
        ErrorCount: ErrorCountSchema,
        Signature: SignatureSchema,
        SignatureFileContents: SignatureSchema,
        CurrentManifest: CurrentManifestSchema,
        CreationDate: CreationDateSchema,
        ArtifactList: ArtifactListSchema,
      }),
    ),
    v.description('Output structure for the GetStatus operation.'),
  ),
  v.metadata({ ref: 'GetStatusOutput' }),
)

export type GetStatusOutput = v.InferOutput<typeof GetStatusOutputSchema>

export const IsCanceledSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Indicates whether the job was canceled.')),
  v.metadata({ ref: 'IsCanceled' }),
)

export type IsCanceled = v.InferOutput<typeof IsCanceledSchema>

export const JobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobId: JobIdSchema,
        CreationDate: CreationDateSchema,
        IsCanceled: IsCanceledSchema,
        JobType: JobTypeSchema,
      }),
    ),
    v.description('Representation of a job returned by the ListJobs operation.'),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobsListSchema = v.pipe(
  v.pipe(
    v.array(JobSchema),
    v.description('A list container for Jobs returned by the ListJobs operation.'),
  ),
  v.metadata({ ref: 'JobsList' }),
)

export type JobsList = v.InferOutput<typeof JobsListSchema>

export const IsTruncatedSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
    ),
  ),
  v.metadata({ ref: 'IsTruncated' }),
)

export type IsTruncated = v.InferOutput<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Jobs: JobsListSchema, IsTruncated: IsTruncatedSchema })),
    v.description('Output structure for the ListJobs operation.'),
  ),
  v.metadata({ ref: 'ListJobsOutput' }),
)

export type ListJobsOutput = v.InferOutput<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Success: SuccessSchema,
        WarningMessage: WarningMessageSchema,
        ArtifactList: ArtifactListSchema,
      }),
    ),
    v.description('Output structure for the UpateJob operation.'),
  ),
  v.metadata({ ref: 'UpdateJobOutput' }),
)

export type UpdateJobOutput = v.InferOutput<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ message: ErrorMessageSchema })),
    v.description('AWS Import/Export cannot update the job'),
  ),
  v.metadata({ ref: 'UnableToUpdateJobIdException' }),
)

export type UnableToUpdateJobIdException = v.InferOutput<typeof UnableToUpdateJobIdExceptionSchema>

export const APIVersionSchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
  v.metadata({ ref: 'APIVersion' }),
)

export type APIVersion = v.InferOutput<typeof APIVersionSchema>

export const CancelJobInputSchema = v.pipe(
  v.pipe(
    v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
    v.description('Input structure for the CancelJob operation.'),
  ),
  v.metadata({ ref: 'CancelJobInput' }),
)

export type CancelJobInput = v.InferOutput<typeof CancelJobInputSchema>

export const ManifestSchema = v.pipe(
  v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
  v.metadata({ ref: 'Manifest' }),
)

export type Manifest = v.InferOutput<typeof ManifestSchema>

export const ManifestAddendumSchema = v.pipe(
  v.pipe(v.string(), v.description('For internal use only.')),
  v.metadata({ ref: 'ManifestAddendum' }),
)

export type ManifestAddendum = v.InferOutput<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Validate the manifest and parameter values in the request but do not actually create a job.',
    ),
  ),
  v.metadata({ ref: 'ValidateOnly' }),
)

export type ValidateOnly = v.InferOutput<typeof ValidateOnlySchema>

export const CreateJobInputSchema = v.pipe(
  v.pipe(
    v.object({
      JobType: JobTypeSchema,
      Manifest: ManifestSchema,
      ManifestAddendum: v.optional(ManifestAddendumSchema),
      ValidateOnly: ValidateOnlySchema,
      APIVersion: v.optional(APIVersionSchema),
    }),
    v.description('Input structure for the CreateJob operation.'),
  ),
  v.metadata({ ref: 'CreateJobInput' }),
)

export type CreateJobInput = v.InferOutput<typeof CreateJobInputSchema>

export const JobIdListSchema = v.pipe(
  v.array(GenericStringSchema),
  v.metadata({ ref: 'JobIdList' }),
)

export type JobIdList = v.InferOutput<typeof JobIdListSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Specifies the name of the person responsible for shipping this package.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const CompanySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Specifies the name of the company that will ship this package.'),
  ),
  v.metadata({ ref: 'company' }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the phone number of the person responsible for shipping this package.',
    ),
  ),
  v.metadata({ ref: 'phoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const CountrySchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies the name of your country for the return address.')),
  v.metadata({ ref: 'country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const StateOrProvinceSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Specifies the name of your state or your province for the return address.'),
  ),
  v.metadata({ ref: 'stateOrProvince' }),
)

export type StateOrProvince = v.InferOutput<typeof StateOrProvinceSchema>

export const CitySchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies the name of your city for the return address.')),
  v.metadata({ ref: 'city' }),
)

export type City = v.InferOutput<typeof CitySchema>

export const PostalCodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies the postal code for the return address.')),
  v.metadata({ ref: 'postalCode' }),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const Street1Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
    ),
  ),
  v.metadata({ ref: 'street1' }),
)

export type Street1 = v.InferOutput<typeof Street1Schema>

export const Street2Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the optional second part of the street address for the return address, for example Suite 100.',
    ),
  ),
  v.metadata({ ref: 'street2' }),
)

export type Street2 = v.InferOutput<typeof Street2Schema>

export const Street3Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
    ),
  ),
  v.metadata({ ref: 'street3' }),
)

export type Street3 = v.InferOutput<typeof Street3Schema>

export const GetShippingLabelInputSchema = v.pipe(
  v.object({
    jobIds: JobIdListSchema,
    name: v.optional(NameSchema),
    company: v.optional(CompanySchema),
    phoneNumber: v.optional(PhoneNumberSchema),
    country: v.optional(CountrySchema),
    stateOrProvince: v.optional(StateOrProvinceSchema),
    city: v.optional(CitySchema),
    postalCode: v.optional(PostalCodeSchema),
    street1: v.optional(Street1Schema),
    street2: v.optional(Street2Schema),
    street3: v.optional(Street3Schema),
    APIVersion: v.optional(APIVersionSchema),
  }),
  v.metadata({ ref: 'GetShippingLabelInput' }),
)

export type GetShippingLabelInput = v.InferOutput<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = v.pipe(
  v.pipe(
    v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
    v.description('Input structure for the GetStatus operation.'),
  ),
  v.metadata({ ref: 'GetStatusInput' }),
)

export type GetStatusInput = v.InferOutput<typeof GetStatusInputSchema>

export const MaxJobsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
    ),
  ),
  v.metadata({ ref: 'MaxJobs' }),
)

export type MaxJobs = v.InferOutput<typeof MaxJobsSchema>

export const MarkerSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
    ),
  ),
  v.metadata({ ref: 'Marker' }),
)

export type Marker = v.InferOutput<typeof MarkerSchema>

export const ListJobsInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ MaxJobs: MaxJobsSchema, Marker: MarkerSchema, APIVersion: APIVersionSchema }),
    ),
    v.description('Input structure for the ListJobs operation.'),
  ),
  v.metadata({ ref: 'ListJobsInput' }),
)

export type ListJobsInput = v.InferOutput<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = v.pipe(
  v.pipe(
    v.object({
      JobId: JobIdSchema,
      Manifest: ManifestSchema,
      JobType: JobTypeSchema,
      ValidateOnly: ValidateOnlySchema,
      APIVersion: v.optional(APIVersionSchema),
    }),
    v.description('Input structure for the UpateJob operation.'),
  ),
  v.metadata({ ref: 'UpdateJobInput' }),
)

export type UpdateJobInput = v.InferOutput<typeof UpdateJobInputSchema>

export const AWSAccessKeyIdParamsSchema = resolver(v.string())
export const ActionParamsSchema = resolver(v.string())
export const SignatureMethodParamsSchema = resolver(v.string())
export const SignatureVersionParamsSchema = resolver(v.string())
export const TimestampParamsSchema = resolver(v.string())
export const VersionParamsSchema = resolver(v.string())
export const SignatureParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
