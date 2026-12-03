import { t } from 'elysia'

export const SuccessSchema = t.Boolean({
  description: 'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
})

export const CancelJobOutputSchema = t.Object(
  { Success: t.Optional(SuccessSchema) },
  { description: 'Output structure for the CancelJob operation.' },
)

export const ErrorMessageSchema = t.String({
  description: 'The human-readable description of a particular error.',
})

export const InvalidJobIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The JOBID was missing, not found, or not associated with the AWS account.' },
)

export const ExpiredJobIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'Indicates that the specified job has expired out of the system.' },
)

export const CanceledJobIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The specified job ID has been canceled and is no longer valid.' },
)

export const UnableToCancelJobIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'AWS Import/Export cannot cancel the job' },
)

export const InvalidAccessKeyIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  },
)

export const InvalidVersionExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The client tool version is invalid.' },
)

export const JobIdSchema = t.String({
  description: 'A unique identifier which refers to a particular job.',
})

export const JobTypeSchema = t.UnionEnum(['Import', 'Export'], {
  description: 'Specifies whether the job to initiate is an import or export job.',
  default: undefined,
})

export const SignatureSchema = t.String({
  description:
    'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
})

export const SignatureFileContentsSchema = t.String({
  description: 'The actual text of the SIGNATURE file to be written to disk.',
})

export const WarningMessageSchema = t.String({
  description:
    'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
})

export const DescriptionSchema = t.String({
  description: 'The associated description for this object.',
})

export const URLSchema = t.String({ description: 'The URL for a given Artifact.' })

export const ArtifactSchema = t.Object(
  { Description: t.Optional(DescriptionSchema), URL: t.Optional(URLSchema) },
  {
    description:
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  },
)

export const ArtifactListSchema = t.Array(ArtifactSchema, {
  description: 'A collection of artifacts.',
})

export const CreateJobOutputSchema = t.Object(
  {
    JobId: t.Optional(JobIdSchema),
    JobType: t.Optional(JobTypeSchema),
    Signature: t.Optional(SignatureSchema),
    SignatureFileContents: t.Optional(SignatureFileContentsSchema),
    WarningMessage: t.Optional(WarningMessageSchema),
    ArtifactList: t.Optional(ArtifactListSchema),
  },
  { description: 'Output structure for the CreateJob operation.' },
)

export const MissingParameterExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more required parameters was missing from the request.' },
)

export const InvalidParameterExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more parameters had an invalid value.' },
)

export const InvalidAddressExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The address specified in the manifest is invalid.' },
)

export const InvalidManifestFieldExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more manifest fields was invalid. Please correct and resubmit.' },
)

export const MissingManifestFieldExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  },
)

export const NoSuchBucketExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  },
)

export const MissingCustomsExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more required customs parameters was missing from the manifest.' },
)

export const InvalidCustomsExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'One or more customs parameters was invalid. Please correct and resubmit.' },
)

export const InvalidFileSystemExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'File system specified in export manifest is invalid.' },
)

export const MultipleRegionsExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  },
)

export const BucketPermissionExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'The account specified does not have the appropriate bucket permissions.' },
)

export const MalformedManifestExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'Your manifest is not well-formed.' },
)

export const CreateJobQuotaExceededExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  },
)

export const GenericStringSchema = t.String()

export const GetShippingLabelOutputSchema = t.Object({
  ShippingLabelURL: t.Optional(GenericStringSchema),
  Warning: t.Optional(GenericStringSchema),
})

export const LocationCodeSchema = t.String({
  description: 'A token representing the location of the storage device, such as "AtAWS".',
})

export const LocationMessageSchema = t.String({
  description: 'A more human readable form of the physical location of the storage device.',
})

export const ProgressCodeSchema = t.String({
  description: 'A token representing the state of the job, such as "Started".',
})

export const ProgressMessageSchema = t.String({
  description: 'A more human readable form of the job status.',
})

export const CarrierSchema = t.String({
  description:
    'Name of the shipping company. This value is included when the LocationCode is "Returned".',
})

export const TrackingNumberSchema = t.String({
  description:
    'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
})

export const LogBucketSchema = t.String({ description: 'Amazon S3 bucket for user logs.' })

export const LogKeySchema = t.String({ description: 'The key where the user logs were stored.' })

export const ErrorCountSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
})

export const CurrentManifestSchema = t.String({
  description: 'The last manifest submitted, which will be used to process the job.',
})

export const CreationDateSchema = t.Date({
  description:
    'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
})

export const GetStatusOutputSchema = t.Object(
  {
    JobId: t.Optional(JobIdSchema),
    JobType: t.Optional(JobTypeSchema),
    LocationCode: t.Optional(LocationCodeSchema),
    LocationMessage: t.Optional(LocationMessageSchema),
    ProgressCode: t.Optional(ProgressCodeSchema),
    ProgressMessage: t.Optional(ProgressMessageSchema),
    Carrier: t.Optional(CarrierSchema),
    TrackingNumber: t.Optional(TrackingNumberSchema),
    LogBucket: t.Optional(LogBucketSchema),
    LogKey: t.Optional(LogKeySchema),
    ErrorCount: t.Optional(ErrorCountSchema),
    Signature: t.Optional(SignatureSchema),
    SignatureFileContents: t.Optional(SignatureSchema),
    CurrentManifest: t.Optional(CurrentManifestSchema),
    CreationDate: t.Optional(CreationDateSchema),
    ArtifactList: t.Optional(ArtifactListSchema),
  },
  { description: 'Output structure for the GetStatus operation.' },
)

export const IsCanceledSchema = t.Boolean({
  description: 'Indicates whether the job was canceled.',
})

export const JobSchema = t.Object(
  {
    JobId: t.Optional(JobIdSchema),
    CreationDate: t.Optional(CreationDateSchema),
    IsCanceled: t.Optional(IsCanceledSchema),
    JobType: t.Optional(JobTypeSchema),
  },
  { description: 'Representation of a job returned by the ListJobs operation.' },
)

export const JobsListSchema = t.Array(JobSchema, {
  description: 'A list container for Jobs returned by the ListJobs operation.',
})

export const IsTruncatedSchema = t.Boolean({
  description:
    'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
})

export const ListJobsOutputSchema = t.Object(
  { Jobs: t.Optional(JobsListSchema), IsTruncated: t.Optional(IsTruncatedSchema) },
  { description: 'Output structure for the ListJobs operation.' },
)

export const UpdateJobOutputSchema = t.Object(
  {
    Success: t.Optional(SuccessSchema),
    WarningMessage: t.Optional(WarningMessageSchema),
    ArtifactList: t.Optional(ArtifactListSchema),
  },
  { description: 'Output structure for the UpateJob operation.' },
)

export const UnableToUpdateJobIdExceptionSchema = t.Object(
  { message: t.Optional(ErrorMessageSchema) },
  { description: 'AWS Import/Export cannot update the job' },
)

export const APIVersionSchema = t.String({
  description: 'Specifies the version of the client tool.',
})

export const CancelJobInputSchema = t.Object(
  { JobId: JobIdSchema, APIVersion: t.Optional(APIVersionSchema) },
  { title: 'CancelJobInput', description: 'Input structure for the CancelJob operation.' },
)

export const ManifestSchema = t.String({
  description: 'The UTF-8 encoded text of the manifest file.',
})

export const ManifestAddendumSchema = t.String({ description: 'For internal use only.' })

export const ValidateOnlySchema = t.Boolean({
  description:
    'Validate the manifest and parameter values in the request but do not actually create a job.',
})

export const CreateJobInputSchema = t.Object(
  {
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: t.Optional(ManifestAddendumSchema),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: t.Optional(APIVersionSchema),
  },
  { title: 'CreateJobInput', description: 'Input structure for the CreateJob operation.' },
)

export const JobIdListSchema = t.Array(GenericStringSchema)

export const NameSchema = t.String({
  description: 'Specifies the name of the person responsible for shipping this package.',
})

export const CompanySchema = t.String({
  description: 'Specifies the name of the company that will ship this package.',
})

export const PhoneNumberSchema = t.String({
  description: 'Specifies the phone number of the person responsible for shipping this package.',
})

export const CountrySchema = t.String({
  description: 'Specifies the name of your country for the return address.',
})

export const StateOrProvinceSchema = t.String({
  description: 'Specifies the name of your state or your province for the return address.',
})

export const CitySchema = t.String({
  description: 'Specifies the name of your city for the return address.',
})

export const PostalCodeSchema = t.String({
  description: 'Specifies the postal code for the return address.',
})

export const Street1Schema = t.String({
  description:
    'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
})

export const Street2Schema = t.String({
  description:
    'Specifies the optional second part of the street address for the return address, for example Suite 100.',
})

export const Street3Schema = t.String({
  description:
    'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
})

export const GetShippingLabelInputSchema = t.Object(
  {
    jobIds: JobIdListSchema,
    name: t.Optional(NameSchema),
    company: t.Optional(CompanySchema),
    phoneNumber: t.Optional(PhoneNumberSchema),
    country: t.Optional(CountrySchema),
    stateOrProvince: t.Optional(StateOrProvinceSchema),
    city: t.Optional(CitySchema),
    postalCode: t.Optional(PostalCodeSchema),
    street1: t.Optional(Street1Schema),
    street2: t.Optional(Street2Schema),
    street3: t.Optional(Street3Schema),
    APIVersion: t.Optional(APIVersionSchema),
  },
  { title: 'GetShippingLabelInput' },
)

export const GetStatusInputSchema = t.Object(
  { JobId: JobIdSchema, APIVersion: t.Optional(APIVersionSchema) },
  { title: 'GetStatusInput', description: 'Input structure for the GetStatus operation.' },
)

export const MaxJobsSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
})

export const MarkerSchema = t.String({
  description:
    'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
})

export const ListJobsInputSchema = t.Object(
  {
    MaxJobs: t.Optional(MaxJobsSchema),
    Marker: t.Optional(MarkerSchema),
    APIVersion: t.Optional(APIVersionSchema),
  },
  { title: 'ListJobsInput', description: 'Input structure for the ListJobs operation.' },
)

export const UpdateJobInputSchema = t.Object(
  {
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: t.Optional(APIVersionSchema),
  },
  { title: 'UpdateJobInput', description: 'Input structure for the UpateJob operation.' },
)
