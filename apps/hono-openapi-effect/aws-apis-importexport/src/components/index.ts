import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const SuccessSchema = Schema.Boolean.annotate({
  description: 'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
}).annotate({ identifier: 'Success' })

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const CancelJobOutputSchema = Schema.Struct({ Success: Schema.optionalKey(SuccessSchema) })
  .annotate({ description: 'Output structure for the CancelJob operation.' })
  .annotate({ identifier: 'CancelJobOutput' })

export type CancelJobOutput = Schema.Schema.Type<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = Schema.String.annotate({
  description: 'The human-readable description of a particular error.',
}).annotate({ identifier: 'ErrorMessage' })

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description: 'The JOBID was missing, not found, or not associated with the AWS account.',
  })
  .annotate({ identifier: 'InvalidJobIdException' })

export type InvalidJobIdException = Schema.Schema.Type<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'Indicates that the specified job has expired out of the system.' })
  .annotate({ identifier: 'ExpiredJobIdException' })

export type ExpiredJobIdException = Schema.Schema.Type<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'The specified job ID has been canceled and is no longer valid.' })
  .annotate({ identifier: 'CanceledJobIdException' })

export type CanceledJobIdException = Schema.Schema.Type<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'AWS Import/Export cannot cancel the job' })
  .annotate({ identifier: 'UnableToCancelJobIdException' })

export type UnableToCancelJobIdException = Schema.Schema.Type<
  typeof UnableToCancelJobIdExceptionSchema
>

export const InvalidAccessKeyIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description:
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  })
  .annotate({ identifier: 'InvalidAccessKeyIdException' })

export type InvalidAccessKeyIdException = Schema.Schema.Type<
  typeof InvalidAccessKeyIdExceptionSchema
>

export const InvalidVersionExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'The client tool version is invalid.' })
  .annotate({ identifier: 'InvalidVersionException' })

export type InvalidVersionException = Schema.Schema.Type<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = Schema.String.annotate({
  description: 'A unique identifier which refers to a particular job.',
}).annotate({ identifier: 'JobId' })

export type JobId = Schema.Schema.Type<typeof JobIdSchema>

export const JobTypeSchema = Schema.Literals(['Import', 'Export'])
  .annotate({ description: 'Specifies whether the job to initiate is an import or export job.' })
  .annotate({ identifier: 'JobType' })

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const SignatureSchema = Schema.String.annotate({
  description:
    'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
}).annotate({ identifier: 'Signature' })

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const SignatureFileContentsSchema = Schema.String.annotate({
  description: 'The actual text of the SIGNATURE file to be written to disk.',
}).annotate({ identifier: 'SignatureFileContents' })

export type SignatureFileContents = Schema.Schema.Type<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = Schema.String.annotate({
  description:
    'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
}).annotate({ identifier: 'WarningMessage' })

export type WarningMessage = Schema.Schema.Type<typeof WarningMessageSchema>

export const DescriptionSchema = Schema.String.annotate({
  description: 'The associated description for this object.',
}).annotate({ identifier: 'Description' })

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const URLSchema = Schema.String.annotate({
  description: 'The URL for a given Artifact.',
}).annotate({ identifier: 'URL' })

export type URL = Schema.Schema.Type<typeof URLSchema>

export const ArtifactSchema = Schema.Struct({
  Description: Schema.optionalKey(DescriptionSchema),
  URL: Schema.optionalKey(URLSchema),
})
  .annotate({
    description:
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  })
  .annotate({ identifier: 'Artifact' })

export type Artifact = Schema.Schema.Type<typeof ArtifactSchema>

export const ArtifactListSchema = Schema.Array(ArtifactSchema)
  .annotate({ description: 'A collection of artifacts.' })
  .annotate({ identifier: 'ArtifactList' })

export type ArtifactList = Schema.Schema.Type<typeof ArtifactListSchema>

export const CreateJobOutputSchema = Schema.Struct({
  JobId: Schema.optionalKey(JobIdSchema),
  JobType: Schema.optionalKey(JobTypeSchema),
  Signature: Schema.optionalKey(SignatureSchema),
  SignatureFileContents: Schema.optionalKey(SignatureFileContentsSchema),
  WarningMessage: Schema.optionalKey(WarningMessageSchema),
  ArtifactList: Schema.optionalKey(ArtifactListSchema),
})
  .annotate({ description: 'Output structure for the CreateJob operation.' })
  .annotate({ identifier: 'CreateJobOutput' })

export type CreateJobOutput = Schema.Schema.Type<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'One or more required parameters was missing from the request.' })
  .annotate({ identifier: 'MissingParameterException' })

export type MissingParameterException = Schema.Schema.Type<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'One or more parameters had an invalid value.' })
  .annotate({ identifier: 'InvalidParameterException' })

export type InvalidParameterException = Schema.Schema.Type<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'The address specified in the manifest is invalid.' })
  .annotate({ identifier: 'InvalidAddressException' })

export type InvalidAddressException = Schema.Schema.Type<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description: 'One or more manifest fields was invalid. Please correct and resubmit.',
  })
  .annotate({ identifier: 'InvalidManifestFieldException' })

export type InvalidManifestFieldException = Schema.Schema.Type<
  typeof InvalidManifestFieldExceptionSchema
>

export const MissingManifestFieldExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description:
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  })
  .annotate({ identifier: 'MissingManifestFieldException' })

export type MissingManifestFieldException = Schema.Schema.Type<
  typeof MissingManifestFieldExceptionSchema
>

export const NoSuchBucketExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description:
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  })
  .annotate({ identifier: 'NoSuchBucketException' })

export type NoSuchBucketException = Schema.Schema.Type<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description: 'One or more required customs parameters was missing from the manifest.',
  })
  .annotate({ identifier: 'MissingCustomsException' })

export type MissingCustomsException = Schema.Schema.Type<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description: 'One or more customs parameters was invalid. Please correct and resubmit.',
  })
  .annotate({ identifier: 'InvalidCustomsException' })

export type InvalidCustomsException = Schema.Schema.Type<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'File system specified in export manifest is invalid.' })
  .annotate({ identifier: 'InvalidFileSystemException' })

export type InvalidFileSystemException = Schema.Schema.Type<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description:
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  })
  .annotate({ identifier: 'MultipleRegionsException' })

export type MultipleRegionsException = Schema.Schema.Type<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description: 'The account specified does not have the appropriate bucket permissions.',
  })
  .annotate({ identifier: 'BucketPermissionException' })

export type BucketPermissionException = Schema.Schema.Type<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'Your manifest is not well-formed.' })
  .annotate({ identifier: 'MalformedManifestException' })

export type MalformedManifestException = Schema.Schema.Type<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({
    description:
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  })
  .annotate({ identifier: 'CreateJobQuotaExceededException' })

export type CreateJobQuotaExceededException = Schema.Schema.Type<
  typeof CreateJobQuotaExceededExceptionSchema
>

export const GenericStringSchema = Schema.String.annotate({ identifier: 'GenericString' })

export type GenericString = Schema.Schema.Type<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = Schema.Struct({
  ShippingLabelURL: Schema.optionalKey(GenericStringSchema),
  Warning: Schema.optionalKey(GenericStringSchema),
}).annotate({ identifier: 'GetShippingLabelOutput' })

export type GetShippingLabelOutput = Schema.Schema.Type<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = Schema.String.annotate({
  description: 'A token representing the location of the storage device, such as "AtAWS".',
}).annotate({ identifier: 'LocationCode' })

export type LocationCode = Schema.Schema.Type<typeof LocationCodeSchema>

export const LocationMessageSchema = Schema.String.annotate({
  description: 'A more human readable form of the physical location of the storage device.',
}).annotate({ identifier: 'LocationMessage' })

export type LocationMessage = Schema.Schema.Type<typeof LocationMessageSchema>

export const ProgressCodeSchema = Schema.String.annotate({
  description: 'A token representing the state of the job, such as "Started".',
}).annotate({ identifier: 'ProgressCode' })

export type ProgressCode = Schema.Schema.Type<typeof ProgressCodeSchema>

export const ProgressMessageSchema = Schema.String.annotate({
  description: 'A more human readable form of the job status.',
}).annotate({ identifier: 'ProgressMessage' })

export type ProgressMessage = Schema.Schema.Type<typeof ProgressMessageSchema>

export const CarrierSchema = Schema.String.annotate({
  description:
    'Name of the shipping company. This value is included when the LocationCode is "Returned".',
}).annotate({ identifier: 'Carrier' })

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const TrackingNumberSchema = Schema.String.annotate({
  description:
    'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
}).annotate({ identifier: 'TrackingNumber' })

export type TrackingNumber = Schema.Schema.Type<typeof TrackingNumberSchema>

export const LogBucketSchema = Schema.String.annotate({
  description: 'Amazon S3 bucket for user logs.',
}).annotate({ identifier: 'LogBucket' })

export type LogBucket = Schema.Schema.Type<typeof LogBucketSchema>

export const LogKeySchema = Schema.String.annotate({
  description: 'The key where the user logs were stored.',
}).annotate({ identifier: 'LogKey' })

export type LogKey = Schema.Schema.Type<typeof LogKeySchema>

export const ErrorCountSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
  })
  .annotate({ identifier: 'ErrorCount' })

export type ErrorCount = Schema.Schema.Type<typeof ErrorCountSchema>

export const CurrentManifestSchema = Schema.String.annotate({
  description: 'The last manifest submitted, which will be used to process the job.',
}).annotate({ identifier: 'CurrentManifest' })

export type CurrentManifest = Schema.Schema.Type<typeof CurrentManifestSchema>

export const CreationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({
    description:
      'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
  })
  .annotate({ identifier: 'CreationDate' })

export type CreationDate = Schema.Schema.Type<typeof CreationDateSchema>

export const GetStatusOutputSchema = Schema.Struct({
  JobId: Schema.optionalKey(JobIdSchema),
  JobType: Schema.optionalKey(JobTypeSchema),
  LocationCode: Schema.optionalKey(LocationCodeSchema),
  LocationMessage: Schema.optionalKey(LocationMessageSchema),
  ProgressCode: Schema.optionalKey(ProgressCodeSchema),
  ProgressMessage: Schema.optionalKey(ProgressMessageSchema),
  Carrier: Schema.optionalKey(CarrierSchema),
  TrackingNumber: Schema.optionalKey(TrackingNumberSchema),
  LogBucket: Schema.optionalKey(LogBucketSchema),
  LogKey: Schema.optionalKey(LogKeySchema),
  ErrorCount: Schema.optionalKey(ErrorCountSchema),
  Signature: Schema.optionalKey(SignatureSchema),
  SignatureFileContents: Schema.optionalKey(SignatureSchema),
  CurrentManifest: Schema.optionalKey(CurrentManifestSchema),
  CreationDate: Schema.optionalKey(CreationDateSchema),
  ArtifactList: Schema.optionalKey(ArtifactListSchema),
})
  .annotate({ description: 'Output structure for the GetStatus operation.' })
  .annotate({ identifier: 'GetStatusOutput' })

export type GetStatusOutput = Schema.Schema.Type<typeof GetStatusOutputSchema>

export const IsCanceledSchema = Schema.Boolean.annotate({
  description: 'Indicates whether the job was canceled.',
}).annotate({ identifier: 'IsCanceled' })

export type IsCanceled = Schema.Schema.Type<typeof IsCanceledSchema>

export const JobSchema = Schema.Struct({
  JobId: Schema.optionalKey(JobIdSchema),
  CreationDate: Schema.optionalKey(CreationDateSchema),
  IsCanceled: Schema.optionalKey(IsCanceledSchema),
  JobType: Schema.optionalKey(JobTypeSchema),
})
  .annotate({ description: 'Representation of a job returned by the ListJobs operation.' })
  .annotate({ identifier: 'Job' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const JobsListSchema = Schema.Array(JobSchema)
  .annotate({ description: 'A list container for Jobs returned by the ListJobs operation.' })
  .annotate({ identifier: 'JobsList' })

export type JobsList = Schema.Schema.Type<typeof JobsListSchema>

export const IsTruncatedSchema = Schema.Boolean.annotate({
  description:
    'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
}).annotate({ identifier: 'IsTruncated' })

export type IsTruncated = Schema.Schema.Type<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = Schema.Struct({
  Jobs: Schema.optionalKey(JobsListSchema),
  IsTruncated: Schema.optionalKey(IsTruncatedSchema),
})
  .annotate({ description: 'Output structure for the ListJobs operation.' })
  .annotate({ identifier: 'ListJobsOutput' })

export type ListJobsOutput = Schema.Schema.Type<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = Schema.Struct({
  Success: Schema.optionalKey(SuccessSchema),
  WarningMessage: Schema.optionalKey(WarningMessageSchema),
  ArtifactList: Schema.optionalKey(ArtifactListSchema),
})
  .annotate({ description: 'Output structure for the UpateJob operation.' })
  .annotate({ identifier: 'UpdateJobOutput' })

export type UpdateJobOutput = Schema.Schema.Type<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = Schema.Struct({
  message: Schema.optionalKey(ErrorMessageSchema),
})
  .annotate({ description: 'AWS Import/Export cannot update the job' })
  .annotate({ identifier: 'UnableToUpdateJobIdException' })

export type UnableToUpdateJobIdException = Schema.Schema.Type<
  typeof UnableToUpdateJobIdExceptionSchema
>

export const APIVersionSchema = Schema.String.annotate({
  description: 'Specifies the version of the client tool.',
}).annotate({ identifier: 'APIVersion' })

export type APIVersion = Schema.Schema.Type<typeof APIVersionSchema>

export const CancelJobInputSchema = Schema.Struct({
  JobId: JobIdSchema,
  APIVersion: Schema.optionalKey(APIVersionSchema),
})
  .annotate({ description: 'Input structure for the CancelJob operation.' })
  .annotate({ identifier: 'CancelJobInput' })

export type CancelJobInput = Schema.Schema.Type<typeof CancelJobInputSchema>

export const ManifestSchema = Schema.String.annotate({
  description: 'The UTF-8 encoded text of the manifest file.',
}).annotate({ identifier: 'Manifest' })

export type Manifest = Schema.Schema.Type<typeof ManifestSchema>

export const ManifestAddendumSchema = Schema.String.annotate({
  description: 'For internal use only.',
}).annotate({ identifier: 'ManifestAddendum' })

export type ManifestAddendum = Schema.Schema.Type<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = Schema.Boolean.annotate({
  description:
    'Validate the manifest and parameter values in the request but do not actually create a job.',
}).annotate({ identifier: 'ValidateOnly' })

export type ValidateOnly = Schema.Schema.Type<typeof ValidateOnlySchema>

export const CreateJobInputSchema = Schema.Struct({
  JobType: JobTypeSchema,
  Manifest: ManifestSchema,
  ManifestAddendum: Schema.optionalKey(ManifestAddendumSchema),
  ValidateOnly: ValidateOnlySchema,
  APIVersion: Schema.optionalKey(APIVersionSchema),
})
  .annotate({ description: 'Input structure for the CreateJob operation.' })
  .annotate({ identifier: 'CreateJobInput' })

export type CreateJobInput = Schema.Schema.Type<typeof CreateJobInputSchema>

export const JobIdListSchema = Schema.Array(GenericStringSchema).annotate({
  identifier: 'JobIdList',
})

export type JobIdList = Schema.Schema.Type<typeof JobIdListSchema>

export const NameSchema = Schema.String.annotate({
  description: 'Specifies the name of the person responsible for shipping this package.',
}).annotate({ identifier: 'name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const CompanySchema = Schema.String.annotate({
  description: 'Specifies the name of the company that will ship this package.',
}).annotate({ identifier: 'company' })

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const PhoneNumberSchema = Schema.String.annotate({
  description: 'Specifies the phone number of the person responsible for shipping this package.',
}).annotate({ identifier: 'phoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const CountrySchema = Schema.String.annotate({
  description: 'Specifies the name of your country for the return address.',
}).annotate({ identifier: 'country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const StateOrProvinceSchema = Schema.String.annotate({
  description: 'Specifies the name of your state or your province for the return address.',
}).annotate({ identifier: 'stateOrProvince' })

export type StateOrProvince = Schema.Schema.Type<typeof StateOrProvinceSchema>

export const CitySchema = Schema.String.annotate({
  description: 'Specifies the name of your city for the return address.',
}).annotate({ identifier: 'city' })

export type City = Schema.Schema.Type<typeof CitySchema>

export const PostalCodeSchema = Schema.String.annotate({
  description: 'Specifies the postal code for the return address.',
}).annotate({ identifier: 'postalCode' })

export type PostalCode = Schema.Schema.Type<typeof PostalCodeSchema>

export const Street1Schema = Schema.String.annotate({
  description:
    'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
}).annotate({ identifier: 'street1' })

export type Street1 = Schema.Schema.Type<typeof Street1Schema>

export const Street2Schema = Schema.String.annotate({
  description:
    'Specifies the optional second part of the street address for the return address, for example Suite 100.',
}).annotate({ identifier: 'street2' })

export type Street2 = Schema.Schema.Type<typeof Street2Schema>

export const Street3Schema = Schema.String.annotate({
  description:
    'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
}).annotate({ identifier: 'street3' })

export type Street3 = Schema.Schema.Type<typeof Street3Schema>

export const GetShippingLabelInputSchema = Schema.Struct({
  jobIds: JobIdListSchema,
  name: Schema.optionalKey(NameSchema),
  company: Schema.optionalKey(CompanySchema),
  phoneNumber: Schema.optionalKey(PhoneNumberSchema),
  country: Schema.optionalKey(CountrySchema),
  stateOrProvince: Schema.optionalKey(StateOrProvinceSchema),
  city: Schema.optionalKey(CitySchema),
  postalCode: Schema.optionalKey(PostalCodeSchema),
  street1: Schema.optionalKey(Street1Schema),
  street2: Schema.optionalKey(Street2Schema),
  street3: Schema.optionalKey(Street3Schema),
  APIVersion: Schema.optionalKey(APIVersionSchema),
}).annotate({ identifier: 'GetShippingLabelInput' })

export type GetShippingLabelInput = Schema.Schema.Type<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = Schema.Struct({
  JobId: JobIdSchema,
  APIVersion: Schema.optionalKey(APIVersionSchema),
})
  .annotate({ description: 'Input structure for the GetStatus operation.' })
  .annotate({ identifier: 'GetStatusInput' })

export type GetStatusInput = Schema.Schema.Type<typeof GetStatusInputSchema>

export const MaxJobsSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description:
      'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
  })
  .annotate({ identifier: 'MaxJobs' })

export type MaxJobs = Schema.Schema.Type<typeof MaxJobsSchema>

export const MarkerSchema = Schema.String.annotate({
  description:
    'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
}).annotate({ identifier: 'Marker' })

export type Marker = Schema.Schema.Type<typeof MarkerSchema>

export const ListJobsInputSchema = Schema.Struct({
  MaxJobs: Schema.optionalKey(MaxJobsSchema),
  Marker: Schema.optionalKey(MarkerSchema),
  APIVersion: Schema.optionalKey(APIVersionSchema),
})
  .annotate({ description: 'Input structure for the ListJobs operation.' })
  .annotate({ identifier: 'ListJobsInput' })

export type ListJobsInput = Schema.Schema.Type<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = Schema.Struct({
  JobId: JobIdSchema,
  Manifest: ManifestSchema,
  JobType: JobTypeSchema,
  ValidateOnly: ValidateOnlySchema,
  APIVersion: Schema.optionalKey(APIVersionSchema),
})
  .annotate({ description: 'Input structure for the UpateJob operation.' })
  .annotate({ identifier: 'UpdateJobInput' })

export type UpdateJobInput = Schema.Schema.Type<typeof UpdateJobInputSchema>

export const AWSAccessKeyIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ActionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SignatureMethodParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SignatureVersionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TimestampParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VersionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}
