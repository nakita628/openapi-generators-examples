import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SuccessSchema = v.pipe(
  v.boolean(),
  v.description('Specifies whether (true) or not (false) AWS Import/Export updated your job.'),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const CancelJobOutputSchema = v.pipe(
  v.partial(v.object({ Success: SuccessSchema })),
  v.description('Output structure for the CancelJob operation.'),
)

export type CancelJobOutput = v.InferOutput<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = v.pipe(
  v.string(),
  v.description('The human-readable description of a particular error.'),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The JOBID was missing, not found, or not associated with the AWS account.'),
)

export type InvalidJobIdException = v.InferOutput<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('Indicates that the specified job has expired out of the system.'),
)

export type ExpiredJobIdException = v.InferOutput<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The specified job ID has been canceled and is no longer valid.'),
)

export type CanceledJobIdException = v.InferOutput<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('AWS Import/Export cannot cancel the job'),
)

export type UnableToCancelJobIdException = v.InferOutput<typeof UnableToCancelJobIdExceptionSchema>

export const InvalidAccessKeyIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  ),
)

export type InvalidAccessKeyIdException = v.InferOutput<typeof InvalidAccessKeyIdExceptionSchema>

export const InvalidVersionExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The client tool version is invalid.'),
)

export type InvalidVersionException = v.InferOutput<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier which refers to a particular job.'),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['Import', 'Export']),
  v.description('Specifies whether the job to initiate is an import or export job.'),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const SignatureSchema = v.pipe(
  v.string(),
  v.description(
    'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
  ),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const SignatureFileContentsSchema = v.pipe(
  v.string(),
  v.description('The actual text of the SIGNATURE file to be written to disk.'),
)

export type SignatureFileContents = v.InferOutput<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = v.pipe(
  v.string(),
  v.description(
    'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
  ),
)

export type WarningMessage = v.InferOutput<typeof WarningMessageSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.description('The associated description for this object.'),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const URLSchema = v.pipe(v.string(), v.description('The URL for a given Artifact.'))

export type URL = v.InferOutput<typeof URLSchema>

export const ArtifactSchema = v.pipe(
  v.partial(v.object({ Description: DescriptionSchema, URL: URLSchema })),
  v.description(
    'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  ),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactListSchema = v.pipe(
  v.array(ArtifactSchema),
  v.description('A collection of artifacts.'),
)

export type ArtifactList = v.InferOutput<typeof ArtifactListSchema>

export const CreateJobOutputSchema = v.pipe(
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
)

export type CreateJobOutput = v.InferOutput<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more required parameters was missing from the request.'),
)

export type MissingParameterException = v.InferOutput<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more parameters had an invalid value.'),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The address specified in the manifest is invalid.'),
)

export type InvalidAddressException = v.InferOutput<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more manifest fields was invalid. Please correct and resubmit.'),
)

export type InvalidManifestFieldException = v.InferOutput<
  typeof InvalidManifestFieldExceptionSchema
>

export const MissingManifestFieldExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  ),
)

export type MissingManifestFieldException = v.InferOutput<
  typeof MissingManifestFieldExceptionSchema
>

export const NoSuchBucketExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  ),
)

export type NoSuchBucketException = v.InferOutput<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more required customs parameters was missing from the manifest.'),
)

export type MissingCustomsException = v.InferOutput<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more customs parameters was invalid. Please correct and resubmit.'),
)

export type InvalidCustomsException = v.InferOutput<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('File system specified in export manifest is invalid.'),
)

export type InvalidFileSystemException = v.InferOutput<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  ),
)

export type MultipleRegionsException = v.InferOutput<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The account specified does not have the appropriate bucket permissions.'),
)

export type BucketPermissionException = v.InferOutput<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('Your manifest is not well-formed.'),
)

export type MalformedManifestException = v.InferOutput<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  ),
)

export type CreateJobQuotaExceededException = v.InferOutput<
  typeof CreateJobQuotaExceededExceptionSchema
>

export const GenericStringSchema = v.string()

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = v.partial(
  v.object({ ShippingLabelURL: GenericStringSchema, Warning: GenericStringSchema }),
)

export type GetShippingLabelOutput = v.InferOutput<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = v.pipe(
  v.string(),
  v.description('A token representing the location of the storage device, such as "AtAWS".'),
)

export type LocationCode = v.InferOutput<typeof LocationCodeSchema>

export const LocationMessageSchema = v.pipe(
  v.string(),
  v.description('A more human readable form of the physical location of the storage device.'),
)

export type LocationMessage = v.InferOutput<typeof LocationMessageSchema>

export const ProgressCodeSchema = v.pipe(
  v.string(),
  v.description('A token representing the state of the job, such as "Started".'),
)

export type ProgressCode = v.InferOutput<typeof ProgressCodeSchema>

export const ProgressMessageSchema = v.pipe(
  v.string(),
  v.description('A more human readable form of the job status.'),
)

export type ProgressMessage = v.InferOutput<typeof ProgressMessageSchema>

export const CarrierSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the shipping company. This value is included when the LocationCode is "Returned".',
  ),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const TrackingNumberSchema = v.pipe(
  v.string(),
  v.description(
    'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
  ),
)

export type TrackingNumber = v.InferOutput<typeof TrackingNumberSchema>

export const LogBucketSchema = v.pipe(v.string(), v.description('Amazon S3 bucket for user logs.'))

export type LogBucket = v.InferOutput<typeof LogBucketSchema>

export const LogKeySchema = v.pipe(
  v.string(),
  v.description('The key where the user logs were stored.'),
)

export type LogKey = v.InferOutput<typeof LogKeySchema>

export const ErrorCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
  ),
)

export type ErrorCount = v.InferOutput<typeof ErrorCountSchema>

export const CurrentManifestSchema = v.pipe(
  v.string(),
  v.description('The last manifest submitted, which will be used to process the job.'),
)

export type CurrentManifest = v.InferOutput<typeof CurrentManifestSchema>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
  ),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const GetStatusOutputSchema = v.pipe(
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
)

export type GetStatusOutput = v.InferOutput<typeof GetStatusOutputSchema>

export const IsCanceledSchema = v.pipe(
  v.boolean(),
  v.description('Indicates whether the job was canceled.'),
)

export type IsCanceled = v.InferOutput<typeof IsCanceledSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      JobId: JobIdSchema,
      CreationDate: CreationDateSchema,
      IsCanceled: IsCanceledSchema,
      JobType: JobTypeSchema,
    }),
  ),
  v.description('Representation of a job returned by the ListJobs operation.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobsListSchema = v.pipe(
  v.array(JobSchema),
  v.description('A list container for Jobs returned by the ListJobs operation.'),
)

export type JobsList = v.InferOutput<typeof JobsListSchema>

export const IsTruncatedSchema = v.pipe(
  v.boolean(),
  v.description(
    'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
  ),
)

export type IsTruncated = v.InferOutput<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = v.pipe(
  v.partial(v.object({ Jobs: JobsListSchema, IsTruncated: IsTruncatedSchema })),
  v.description('Output structure for the ListJobs operation.'),
)

export type ListJobsOutput = v.InferOutput<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      Success: SuccessSchema,
      WarningMessage: WarningMessageSchema,
      ArtifactList: ArtifactListSchema,
    }),
  ),
  v.description('Output structure for the UpateJob operation.'),
)

export type UpdateJobOutput = v.InferOutput<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('AWS Import/Export cannot update the job'),
)

export type UnableToUpdateJobIdException = v.InferOutput<typeof UnableToUpdateJobIdExceptionSchema>

export const APIVersionSchema = v.pipe(
  v.string(),
  v.description('Specifies the version of the client tool.'),
)

export type APIVersion = v.InferOutput<typeof APIVersionSchema>

export const CancelJobInputSchema = v.pipe(
  v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
  v.description('Input structure for the CancelJob operation.'),
)

export type CancelJobInput = v.InferOutput<typeof CancelJobInputSchema>

export const ManifestSchema = v.pipe(
  v.string(),
  v.description('The UTF-8 encoded text of the manifest file.'),
)

export type Manifest = v.InferOutput<typeof ManifestSchema>

export const ManifestAddendumSchema = v.pipe(v.string(), v.description('For internal use only.'))

export type ManifestAddendum = v.InferOutput<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = v.pipe(
  v.boolean(),
  v.description(
    'Validate the manifest and parameter values in the request but do not actually create a job.',
  ),
)

export type ValidateOnly = v.InferOutput<typeof ValidateOnlySchema>

export const CreateJobInputSchema = v.pipe(
  v.object({
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: v.optional(ManifestAddendumSchema),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: v.optional(APIVersionSchema),
  }),
  v.description('Input structure for the CreateJob operation.'),
)

export type CreateJobInput = v.InferOutput<typeof CreateJobInputSchema>

export const JobIdListSchema = v.array(GenericStringSchema)

export type JobIdList = v.InferOutput<typeof JobIdListSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.description('Specifies the name of the person responsible for shipping this package.'),
)

export type Name = v.InferOutput<typeof NameSchema>

export const CompanySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of the company that will ship this package.'),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const PhoneNumberSchema = v.pipe(
  v.string(),
  v.description('Specifies the phone number of the person responsible for shipping this package.'),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const CountrySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your country for the return address.'),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const StateOrProvinceSchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your state or your province for the return address.'),
)

export type StateOrProvince = v.InferOutput<typeof StateOrProvinceSchema>

export const CitySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your city for the return address.'),
)

export type City = v.InferOutput<typeof CitySchema>

export const PostalCodeSchema = v.pipe(
  v.string(),
  v.description('Specifies the postal code for the return address.'),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const Street1Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
  ),
)

export type Street1 = v.InferOutput<typeof Street1Schema>

export const Street2Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the optional second part of the street address for the return address, for example Suite 100.',
  ),
)

export type Street2 = v.InferOutput<typeof Street2Schema>

export const Street3Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
  ),
)

export type Street3 = v.InferOutput<typeof Street3Schema>

export const GetShippingLabelInputSchema = v.object({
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
})

export type GetShippingLabelInput = v.InferOutput<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = v.pipe(
  v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
  v.description('Input structure for the GetStatus operation.'),
)

export type GetStatusInput = v.InferOutput<typeof GetStatusInputSchema>

export const MaxJobsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
  ),
)

export type MaxJobs = v.InferOutput<typeof MaxJobsSchema>

export const MarkerSchema = v.pipe(
  v.string(),
  v.description(
    'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
  ),
)

export type Marker = v.InferOutput<typeof MarkerSchema>

export const ListJobsInputSchema = v.pipe(
  v.partial(
    v.object({ MaxJobs: MaxJobsSchema, Marker: MarkerSchema, APIVersion: APIVersionSchema }),
  ),
  v.description('Input structure for the ListJobs operation.'),
)

export type ListJobsInput = v.InferOutput<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = v.pipe(
  v.object({
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: v.optional(APIVersionSchema),
  }),
  v.description('Input structure for the UpateJob operation.'),
)

export type UpdateJobInput = v.InferOutput<typeof UpdateJobInputSchema>

export const AWSAccessKeyIdParamsSchema = v.string()
export const ActionParamsSchema = v.string()
export const SignatureMethodParamsSchema = v.string()
export const SignatureVersionParamsSchema = v.string()
export const TimestampParamsSchema = v.string()
export const VersionParamsSchema = v.string()
export const SignatureParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getOperationCancelJobActionCancelJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CancelJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    JobId: v.pipe(
      v.string(),
      v.description('A unique identifier which refers to a particular job.'),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('CancelJob'),
  }),
})

export const postOperationCancelJobActionCancelJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CancelJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    Operation: v.literal('CancelJob'),
  }),
})

export const getOperationCreateJobActionCreateJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CreateJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    JobType: v.pipe(
      v.picklist(['Import', 'Export']),
      v.description('Specifies whether the job to initiate is an import or export job.'),
    ),
    Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
    ManifestAddendum: v.optional(v.pipe(v.string(), v.description('For internal use only.'))),
    ValidateOnly: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        'Validate the manifest and parameter values in the request but do not actually create a job.',
      ),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('CreateJob'),
  }),
})

export const postOperationCreateJobActionCreateJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('CreateJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    Operation: v.literal('CreateJob'),
  }),
})

export const getOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetShippingLabel'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    jobIds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(GenericStringSchema),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the name of the person responsible for shipping this package.'),
      ),
    ),
    company: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the name of the company that will ship this package.'),
      ),
    ),
    phoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the phone number of the person responsible for shipping this package.',
        ),
      ),
    ),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the name of your country for the return address.'),
      ),
    ),
    stateOrProvince: v.optional(
      v.pipe(
        v.string(),
        v.description('Specifies the name of your state or your province for the return address.'),
      ),
    ),
    city: v.optional(
      v.pipe(v.string(), v.description('Specifies the name of your city for the return address.')),
    ),
    postalCode: v.optional(
      v.pipe(v.string(), v.description('Specifies the postal code for the return address.')),
    ),
    street1: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
        ),
      ),
    ),
    street2: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the optional second part of the street address for the return address, for example Suite 100.',
        ),
      ),
    ),
    street3: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
        ),
      ),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('GetShippingLabel'),
  }),
})

export const postOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetShippingLabel'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    Operation: v.literal('GetShippingLabel'),
  }),
})

export const getOperationGetStatusActionGetStatusHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetStatus'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    JobId: v.pipe(
      v.string(),
      v.description('A unique identifier which refers to a particular job.'),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('GetStatus'),
  }),
})

export const postOperationGetStatusActionGetStatusHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('GetStatus'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    Operation: v.literal('GetStatus'),
  }),
})

export const getOperationListJobsActionListJobsHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('ListJobs'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    MaxJobs: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
        ),
      ),
    ),
    Marker: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
        ),
      ),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('ListJobs'),
  }),
})

export const postOperationListJobsActionListJobsHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('ListJobs'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    MaxJobs: v.optional(v.string()),
    Marker: v.optional(v.string()),
    Operation: v.literal('ListJobs'),
  }),
})

export const getOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('UpdateJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    JobId: v.pipe(
      v.string(),
      v.description('A unique identifier which refers to a particular job.'),
    ),
    Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
    JobType: v.pipe(
      v.picklist(['Import', 'Export']),
      v.description('Specifies whether the job to initiate is an import or export job.'),
    ),
    ValidateOnly: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description(
        'Validate the manifest and parameter values in the request but do not actually create a job.',
      ),
    ),
    APIVersion: v.optional(
      v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
    ),
    Operation: v.literal('UpdateJob'),
  }),
})

export const postOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: v.object({
    AWSAccessKeyId: v.string(),
    Action: v.literal('UpdateJob'),
    SignatureMethod: v.string(),
    SignatureVersion: v.string(),
    Timestamp: v.string(),
    Version: v.literal('2010-06-01'),
    Signature: v.string(),
    Operation: v.literal('UpdateJob'),
  }),
})
