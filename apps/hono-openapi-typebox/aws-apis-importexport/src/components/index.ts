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

export const SuccessSchema = Type.Boolean({
  ref: 'Success',
  description: 'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
})

export type Success = Static<typeof SuccessSchema>

export const CancelJobOutputSchema = Type.Object(
  { Success: Type.Optional(SuccessSchema) },
  { ref: 'CancelJobOutput', description: 'Output structure for the CancelJob operation.' },
)

export type CancelJobOutput = Static<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  description: 'The human-readable description of a particular error.',
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidJobIdException',
    description: 'The JOBID was missing, not found, or not associated with the AWS account.',
  },
)

export type InvalidJobIdException = Static<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'ExpiredJobIdException',
    description: 'Indicates that the specified job has expired out of the system.',
  },
)

export type ExpiredJobIdException = Static<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'CanceledJobIdException',
    description: 'The specified job ID has been canceled and is no longer valid.',
  },
)

export type CanceledJobIdException = Static<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { ref: 'UnableToCancelJobIdException', description: 'AWS Import/Export cannot cancel the job' },
)

export type UnableToCancelJobIdException = Static<typeof UnableToCancelJobIdExceptionSchema>

export const InvalidAccessKeyIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidAccessKeyIdException',
    description:
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  },
)

export type InvalidAccessKeyIdException = Static<typeof InvalidAccessKeyIdExceptionSchema>

export const InvalidVersionExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { ref: 'InvalidVersionException', description: 'The client tool version is invalid.' },
)

export type InvalidVersionException = Static<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  description: 'A unique identifier which refers to a particular job.',
})

export type JobId = Static<typeof JobIdSchema>

export const JobTypeSchema = Type.Union([Type.Literal('Import'), Type.Literal('Export')], {
  ref: 'JobType',
  description: 'Specifies whether the job to initiate is an import or export job.',
})

export type JobType = Static<typeof JobTypeSchema>

export const SignatureSchema = Type.String({
  ref: 'Signature',
  description:
    'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
})

export type Signature = Static<typeof SignatureSchema>

export const SignatureFileContentsSchema = Type.String({
  ref: 'SignatureFileContents',
  description: 'The actual text of the SIGNATURE file to be written to disk.',
})

export type SignatureFileContents = Static<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = Type.String({
  ref: 'WarningMessage',
  description:
    'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
})

export type WarningMessage = Static<typeof WarningMessageSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  description: 'The associated description for this object.',
})

export type Description = Static<typeof DescriptionSchema>

export const URLSchema = Type.String({ ref: 'URL', description: 'The URL for a given Artifact.' })

export type URL = Static<typeof URLSchema>

export const ArtifactSchema = Type.Object(
  { Description: Type.Optional(DescriptionSchema), URL: Type.Optional(URLSchema) },
  {
    ref: 'Artifact',
    description:
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactListSchema = Type.Array(ArtifactSchema, {
  ref: 'ArtifactList',
  description: 'A collection of artifacts.',
})

export type ArtifactList = Static<typeof ArtifactListSchema>

export const CreateJobOutputSchema = Type.Object(
  {
    JobId: Type.Optional(JobIdSchema),
    JobType: Type.Optional(JobTypeSchema),
    Signature: Type.Optional(SignatureSchema),
    SignatureFileContents: Type.Optional(SignatureFileContentsSchema),
    WarningMessage: Type.Optional(WarningMessageSchema),
    ArtifactList: Type.Optional(ArtifactListSchema),
  },
  { ref: 'CreateJobOutput', description: 'Output structure for the CreateJob operation.' },
)

export type CreateJobOutput = Static<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'MissingParameterException',
    description: 'One or more required parameters was missing from the request.',
  },
)

export type MissingParameterException = Static<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { ref: 'InvalidParameterException', description: 'One or more parameters had an invalid value.' },
)

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidAddressException',
    description: 'The address specified in the manifest is invalid.',
  },
)

export type InvalidAddressException = Static<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidManifestFieldException',
    description: 'One or more manifest fields was invalid. Please correct and resubmit.',
  },
)

export type InvalidManifestFieldException = Static<typeof InvalidManifestFieldExceptionSchema>

export const MissingManifestFieldExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'MissingManifestFieldException',
    description:
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  },
)

export type MissingManifestFieldException = Static<typeof MissingManifestFieldExceptionSchema>

export const NoSuchBucketExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'NoSuchBucketException',
    description:
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  },
)

export type NoSuchBucketException = Static<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'MissingCustomsException',
    description: 'One or more required customs parameters was missing from the manifest.',
  },
)

export type MissingCustomsException = Static<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidCustomsException',
    description: 'One or more customs parameters was invalid. Please correct and resubmit.',
  },
)

export type InvalidCustomsException = Static<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'InvalidFileSystemException',
    description: 'File system specified in export manifest is invalid.',
  },
)

export type InvalidFileSystemException = Static<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'MultipleRegionsException',
    description:
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  },
)

export type MultipleRegionsException = Static<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'BucketPermissionException',
    description: 'The account specified does not have the appropriate bucket permissions.',
  },
)

export type BucketPermissionException = Static<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { ref: 'MalformedManifestException', description: 'Your manifest is not well-formed.' },
)

export type MalformedManifestException = Static<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'CreateJobQuotaExceededException',
    description:
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  },
)

export type CreateJobQuotaExceededException = Static<typeof CreateJobQuotaExceededExceptionSchema>

export const GenericStringSchema = Type.String({ ref: 'GenericString' })

export type GenericString = Static<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = Type.Object(
  {
    ShippingLabelURL: Type.Optional(GenericStringSchema),
    Warning: Type.Optional(GenericStringSchema),
  },
  { ref: 'GetShippingLabelOutput' },
)

export type GetShippingLabelOutput = Static<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = Type.String({
  ref: 'LocationCode',
  description: 'A token representing the location of the storage device, such as "AtAWS".',
})

export type LocationCode = Static<typeof LocationCodeSchema>

export const LocationMessageSchema = Type.String({
  ref: 'LocationMessage',
  description: 'A more human readable form of the physical location of the storage device.',
})

export type LocationMessage = Static<typeof LocationMessageSchema>

export const ProgressCodeSchema = Type.String({
  ref: 'ProgressCode',
  description: 'A token representing the state of the job, such as "Started".',
})

export type ProgressCode = Static<typeof ProgressCodeSchema>

export const ProgressMessageSchema = Type.String({
  ref: 'ProgressMessage',
  description: 'A more human readable form of the job status.',
})

export type ProgressMessage = Static<typeof ProgressMessageSchema>

export const CarrierSchema = Type.String({
  ref: 'Carrier',
  description:
    'Name of the shipping company. This value is included when the LocationCode is "Returned".',
})

export type Carrier = Static<typeof CarrierSchema>

export const TrackingNumberSchema = Type.String({
  ref: 'TrackingNumber',
  description:
    'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
})

export type TrackingNumber = Static<typeof TrackingNumberSchema>

export const LogBucketSchema = Type.String({
  ref: 'LogBucket',
  description: 'Amazon S3 bucket for user logs.',
})

export type LogBucket = Static<typeof LogBucketSchema>

export const LogKeySchema = Type.String({
  ref: 'LogKey',
  description: 'The key where the user logs were stored.',
})

export type LogKey = Static<typeof LogKeySchema>

export const ErrorCountSchema = Type.Integer({
  ref: 'ErrorCount',
  description:
    'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
})

export type ErrorCount = Static<typeof ErrorCountSchema>

export const CurrentManifestSchema = Type.String({
  ref: 'CurrentManifest',
  description: 'The last manifest submitted, which will be used to process the job.',
})

export type CurrentManifest = Static<typeof CurrentManifestSchema>

export const CreationDateSchema = Type.String({
  ref: 'CreationDate',
  format: 'date-time',
  description:
    'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
})

export type CreationDate = Static<typeof CreationDateSchema>

export const GetStatusOutputSchema = Type.Object(
  {
    JobId: Type.Optional(JobIdSchema),
    JobType: Type.Optional(JobTypeSchema),
    LocationCode: Type.Optional(LocationCodeSchema),
    LocationMessage: Type.Optional(LocationMessageSchema),
    ProgressCode: Type.Optional(ProgressCodeSchema),
    ProgressMessage: Type.Optional(ProgressMessageSchema),
    Carrier: Type.Optional(CarrierSchema),
    TrackingNumber: Type.Optional(TrackingNumberSchema),
    LogBucket: Type.Optional(LogBucketSchema),
    LogKey: Type.Optional(LogKeySchema),
    ErrorCount: Type.Optional(ErrorCountSchema),
    Signature: Type.Optional(SignatureSchema),
    SignatureFileContents: Type.Optional(SignatureSchema),
    CurrentManifest: Type.Optional(CurrentManifestSchema),
    CreationDate: Type.Optional(CreationDateSchema),
    ArtifactList: Type.Optional(ArtifactListSchema),
  },
  { ref: 'GetStatusOutput', description: 'Output structure for the GetStatus operation.' },
)

export type GetStatusOutput = Static<typeof GetStatusOutputSchema>

export const IsCanceledSchema = Type.Boolean({
  ref: 'IsCanceled',
  description: 'Indicates whether the job was canceled.',
})

export type IsCanceled = Static<typeof IsCanceledSchema>

export const JobSchema = Type.Object(
  {
    JobId: Type.Optional(JobIdSchema),
    CreationDate: Type.Optional(CreationDateSchema),
    IsCanceled: Type.Optional(IsCanceledSchema),
    JobType: Type.Optional(JobTypeSchema),
  },
  { ref: 'Job', description: 'Representation of a job returned by the ListJobs operation.' },
)

export type Job = Static<typeof JobSchema>

export const JobsListSchema = Type.Array(JobSchema, {
  ref: 'JobsList',
  description: 'A list container for Jobs returned by the ListJobs operation.',
})

export type JobsList = Static<typeof JobsListSchema>

export const IsTruncatedSchema = Type.Boolean({
  ref: 'IsTruncated',
  description:
    'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
})

export type IsTruncated = Static<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = Type.Object(
  { Jobs: Type.Optional(JobsListSchema), IsTruncated: Type.Optional(IsTruncatedSchema) },
  { ref: 'ListJobsOutput', description: 'Output structure for the ListJobs operation.' },
)

export type ListJobsOutput = Static<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = Type.Object(
  {
    Success: Type.Optional(SuccessSchema),
    WarningMessage: Type.Optional(WarningMessageSchema),
    ArtifactList: Type.Optional(ArtifactListSchema),
  },
  { ref: 'UpdateJobOutput', description: 'Output structure for the UpateJob operation.' },
)

export type UpdateJobOutput = Static<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = Type.Object(
  { message: Type.Optional(ErrorMessageSchema) },
  { ref: 'UnableToUpdateJobIdException', description: 'AWS Import/Export cannot update the job' },
)

export type UnableToUpdateJobIdException = Static<typeof UnableToUpdateJobIdExceptionSchema>

export const APIVersionSchema = Type.String({
  ref: 'APIVersion',
  description: 'Specifies the version of the client tool.',
})

export type APIVersion = Static<typeof APIVersionSchema>

export const CancelJobInputSchema = Type.Object(
  { JobId: JobIdSchema, APIVersion: Type.Optional(APIVersionSchema) },
  { ref: 'CancelJobInput', description: 'Input structure for the CancelJob operation.' },
)

export type CancelJobInput = Static<typeof CancelJobInputSchema>

export const ManifestSchema = Type.String({
  ref: 'Manifest',
  description: 'The UTF-8 encoded text of the manifest file.',
})

export type Manifest = Static<typeof ManifestSchema>

export const ManifestAddendumSchema = Type.String({
  ref: 'ManifestAddendum',
  description: 'For internal use only.',
})

export type ManifestAddendum = Static<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = Type.Boolean({
  ref: 'ValidateOnly',
  description:
    'Validate the manifest and parameter values in the request but do not actually create a job.',
})

export type ValidateOnly = Static<typeof ValidateOnlySchema>

export const CreateJobInputSchema = Type.Object(
  {
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: Type.Optional(ManifestAddendumSchema),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: Type.Optional(APIVersionSchema),
  },
  { ref: 'CreateJobInput', description: 'Input structure for the CreateJob operation.' },
)

export type CreateJobInput = Static<typeof CreateJobInputSchema>

export const JobIdListSchema = Type.Array(GenericStringSchema, { ref: 'JobIdList' })

export type JobIdList = Static<typeof JobIdListSchema>

export const NameSchema = Type.String({
  ref: 'name',
  description: 'Specifies the name of the person responsible for shipping this package.',
})

export type Name = Static<typeof NameSchema>

export const CompanySchema = Type.String({
  ref: 'company',
  description: 'Specifies the name of the company that will ship this package.',
})

export type Company = Static<typeof CompanySchema>

export const PhoneNumberSchema = Type.String({
  ref: 'phoneNumber',
  description: 'Specifies the phone number of the person responsible for shipping this package.',
})

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const CountrySchema = Type.String({
  ref: 'country',
  description: 'Specifies the name of your country for the return address.',
})

export type Country = Static<typeof CountrySchema>

export const StateOrProvinceSchema = Type.String({
  ref: 'stateOrProvince',
  description: 'Specifies the name of your state or your province for the return address.',
})

export type StateOrProvince = Static<typeof StateOrProvinceSchema>

export const CitySchema = Type.String({
  ref: 'city',
  description: 'Specifies the name of your city for the return address.',
})

export type City = Static<typeof CitySchema>

export const PostalCodeSchema = Type.String({
  ref: 'postalCode',
  description: 'Specifies the postal code for the return address.',
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const Street1Schema = Type.String({
  ref: 'street1',
  description:
    'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
})

export type Street1 = Static<typeof Street1Schema>

export const Street2Schema = Type.String({
  ref: 'street2',
  description:
    'Specifies the optional second part of the street address for the return address, for example Suite 100.',
})

export type Street2 = Static<typeof Street2Schema>

export const Street3Schema = Type.String({
  ref: 'street3',
  description:
    'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
})

export type Street3 = Static<typeof Street3Schema>

export const GetShippingLabelInputSchema = Type.Object(
  {
    jobIds: JobIdListSchema,
    name: Type.Optional(NameSchema),
    company: Type.Optional(CompanySchema),
    phoneNumber: Type.Optional(PhoneNumberSchema),
    country: Type.Optional(CountrySchema),
    stateOrProvince: Type.Optional(StateOrProvinceSchema),
    city: Type.Optional(CitySchema),
    postalCode: Type.Optional(PostalCodeSchema),
    street1: Type.Optional(Street1Schema),
    street2: Type.Optional(Street2Schema),
    street3: Type.Optional(Street3Schema),
    APIVersion: Type.Optional(APIVersionSchema),
  },
  { ref: 'GetShippingLabelInput' },
)

export type GetShippingLabelInput = Static<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = Type.Object(
  { JobId: JobIdSchema, APIVersion: Type.Optional(APIVersionSchema) },
  { ref: 'GetStatusInput', description: 'Input structure for the GetStatus operation.' },
)

export type GetStatusInput = Static<typeof GetStatusInputSchema>

export const MaxJobsSchema = Type.Integer({
  ref: 'MaxJobs',
  description:
    'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
})

export type MaxJobs = Static<typeof MaxJobsSchema>

export const MarkerSchema = Type.String({
  ref: 'Marker',
  description:
    'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
})

export type Marker = Static<typeof MarkerSchema>

export const ListJobsInputSchema = Type.Object(
  {
    MaxJobs: Type.Optional(MaxJobsSchema),
    Marker: Type.Optional(MarkerSchema),
    APIVersion: Type.Optional(APIVersionSchema),
  },
  { ref: 'ListJobsInput', description: 'Input structure for the ListJobs operation.' },
)

export type ListJobsInput = Static<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = Type.Object(
  {
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: Type.Optional(APIVersionSchema),
  },
  { ref: 'UpdateJobInput', description: 'Input structure for the UpateJob operation.' },
)

export type UpdateJobInput = Static<typeof UpdateJobInputSchema>

export const AWSAccessKeyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ActionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimestampParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
