import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SuccessSchema = z
  .boolean()
  .meta({
    description: 'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
  })

export type Success = z.infer<typeof SuccessSchema>

export const CancelJobOutputSchema = z
  .object({ Success: SuccessSchema.exactOptional() })
  .meta({ description: 'Output structure for the CancelJob operation.' })

export type CancelJobOutput = z.infer<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = z
  .string()
  .meta({ description: 'The human-readable description of a particular error.' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description: 'The JOBID was missing, not found, or not associated with the AWS account.',
  })

export type InvalidJobIdException = z.infer<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'Indicates that the specified job has expired out of the system.' })

export type ExpiredJobIdException = z.infer<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The specified job ID has been canceled and is no longer valid.' })

export type CanceledJobIdException = z.infer<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'AWS Import/Export cannot cancel the job' })

export type UnableToCancelJobIdException = z.infer<typeof UnableToCancelJobIdExceptionSchema>

export const InvalidAccessKeyIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  })

export type InvalidAccessKeyIdException = z.infer<typeof InvalidAccessKeyIdExceptionSchema>

export const InvalidVersionExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The client tool version is invalid.' })

export type InvalidVersionException = z.infer<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = z
  .string()
  .meta({ description: 'A unique identifier which refers to a particular job.' })

export type JobId = z.infer<typeof JobIdSchema>

export const JobTypeSchema = z
  .enum(['Import', 'Export'])
  .meta({ description: 'Specifies whether the job to initiate is an import or export job.' })

export type JobType = z.infer<typeof JobTypeSchema>

export const SignatureSchema = z
  .string()
  .meta({
    description:
      'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
  })

export type Signature = z.infer<typeof SignatureSchema>

export const SignatureFileContentsSchema = z
  .string()
  .meta({ description: 'The actual text of the SIGNATURE file to be written to disk.' })

export type SignatureFileContents = z.infer<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = z
  .string()
  .meta({
    description:
      'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
  })

export type WarningMessage = z.infer<typeof WarningMessageSchema>

export const DescriptionSchema = z
  .string()
  .meta({ description: 'The associated description for this object.' })

export type Description = z.infer<typeof DescriptionSchema>

export const URLSchema = z.string().meta({ description: 'The URL for a given Artifact.' })

export type URL = z.infer<typeof URLSchema>

export const ArtifactSchema = z
  .object({ Description: DescriptionSchema.exactOptional(), URL: URLSchema.exactOptional() })
  .meta({
    description:
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactListSchema = z
  .array(ArtifactSchema)
  .meta({ description: 'A collection of artifacts.' })

export type ArtifactList = z.infer<typeof ArtifactListSchema>

export const CreateJobOutputSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
    Signature: SignatureSchema.exactOptional(),
    SignatureFileContents: SignatureFileContentsSchema.exactOptional(),
    WarningMessage: WarningMessageSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the CreateJob operation.' })

export type CreateJobOutput = z.infer<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more required parameters was missing from the request.' })

export type MissingParameterException = z.infer<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more parameters had an invalid value.' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The address specified in the manifest is invalid.' })

export type InvalidAddressException = z.infer<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more manifest fields was invalid. Please correct and resubmit.' })

export type InvalidManifestFieldException = z.infer<typeof InvalidManifestFieldExceptionSchema>

export const MissingManifestFieldExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  })

export type MissingManifestFieldException = z.infer<typeof MissingManifestFieldExceptionSchema>

export const NoSuchBucketExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  })

export type NoSuchBucketException = z.infer<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more required customs parameters was missing from the manifest.' })

export type MissingCustomsException = z.infer<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more customs parameters was invalid. Please correct and resubmit.' })

export type InvalidCustomsException = z.infer<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'File system specified in export manifest is invalid.' })

export type InvalidFileSystemException = z.infer<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  })

export type MultipleRegionsException = z.infer<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The account specified does not have the appropriate bucket permissions.' })

export type BucketPermissionException = z.infer<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'Your manifest is not well-formed.' })

export type MalformedManifestException = z.infer<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  })

export type CreateJobQuotaExceededException = z.infer<typeof CreateJobQuotaExceededExceptionSchema>

export const GenericStringSchema = z.string()

export type GenericString = z.infer<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = z.object({
  ShippingLabelURL: GenericStringSchema.exactOptional(),
  Warning: GenericStringSchema.exactOptional(),
})

export type GetShippingLabelOutput = z.infer<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = z
  .string()
  .meta({
    description: 'A token representing the location of the storage device, such as "AtAWS".',
  })

export type LocationCode = z.infer<typeof LocationCodeSchema>

export const LocationMessageSchema = z
  .string()
  .meta({
    description: 'A more human readable form of the physical location of the storage device.',
  })

export type LocationMessage = z.infer<typeof LocationMessageSchema>

export const ProgressCodeSchema = z
  .string()
  .meta({ description: 'A token representing the state of the job, such as "Started".' })

export type ProgressCode = z.infer<typeof ProgressCodeSchema>

export const ProgressMessageSchema = z
  .string()
  .meta({ description: 'A more human readable form of the job status.' })

export type ProgressMessage = z.infer<typeof ProgressMessageSchema>

export const CarrierSchema = z
  .string()
  .meta({
    description:
      'Name of the shipping company. This value is included when the LocationCode is "Returned".',
  })

export type Carrier = z.infer<typeof CarrierSchema>

export const TrackingNumberSchema = z
  .string()
  .meta({
    description:
      'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
  })

export type TrackingNumber = z.infer<typeof TrackingNumberSchema>

export const LogBucketSchema = z.string().meta({ description: 'Amazon S3 bucket for user logs.' })

export type LogBucket = z.infer<typeof LogBucketSchema>

export const LogKeySchema = z
  .string()
  .meta({ description: 'The key where the user logs were stored.' })

export type LogKey = z.infer<typeof LogKeySchema>

export const ErrorCountSchema = z
  .int()
  .meta({
    description:
      'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
  })

export type ErrorCount = z.infer<typeof ErrorCountSchema>

export const CurrentManifestSchema = z
  .string()
  .meta({ description: 'The last manifest submitted, which will be used to process the job.' })

export type CurrentManifest = z.infer<typeof CurrentManifestSchema>

export const CreationDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
  })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const GetStatusOutputSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
    LocationCode: LocationCodeSchema.exactOptional(),
    LocationMessage: LocationMessageSchema.exactOptional(),
    ProgressCode: ProgressCodeSchema.exactOptional(),
    ProgressMessage: ProgressMessageSchema.exactOptional(),
    Carrier: CarrierSchema.exactOptional(),
    TrackingNumber: TrackingNumberSchema.exactOptional(),
    LogBucket: LogBucketSchema.exactOptional(),
    LogKey: LogKeySchema.exactOptional(),
    ErrorCount: ErrorCountSchema.exactOptional(),
    Signature: SignatureSchema.exactOptional(),
    SignatureFileContents: SignatureSchema.exactOptional(),
    CurrentManifest: CurrentManifestSchema.exactOptional(),
    CreationDate: CreationDateSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the GetStatus operation.' })

export type GetStatusOutput = z.infer<typeof GetStatusOutputSchema>

export const IsCanceledSchema = z
  .boolean()
  .meta({ description: 'Indicates whether the job was canceled.' })

export type IsCanceled = z.infer<typeof IsCanceledSchema>

export const JobSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    CreationDate: CreationDateSchema.exactOptional(),
    IsCanceled: IsCanceledSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
  })
  .meta({ description: 'Representation of a job returned by the ListJobs operation.' })

export type Job = z.infer<typeof JobSchema>

export const JobsListSchema = z
  .array(JobSchema)
  .meta({ description: 'A list container for Jobs returned by the ListJobs operation.' })

export type JobsList = z.infer<typeof JobsListSchema>

export const IsTruncatedSchema = z
  .boolean()
  .meta({
    description:
      'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
  })

export type IsTruncated = z.infer<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = z
  .object({ Jobs: JobsListSchema.exactOptional(), IsTruncated: IsTruncatedSchema.exactOptional() })
  .meta({ description: 'Output structure for the ListJobs operation.' })

export type ListJobsOutput = z.infer<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = z
  .object({
    Success: SuccessSchema.exactOptional(),
    WarningMessage: WarningMessageSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the UpateJob operation.' })

export type UpdateJobOutput = z.infer<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'AWS Import/Export cannot update the job' })

export type UnableToUpdateJobIdException = z.infer<typeof UnableToUpdateJobIdExceptionSchema>

export const APIVersionSchema = z
  .string()
  .meta({ description: 'Specifies the version of the client tool.' })

export type APIVersion = z.infer<typeof APIVersionSchema>

export const CancelJobInputSchema = z
  .object({ JobId: JobIdSchema, APIVersion: APIVersionSchema.exactOptional() })
  .meta({ description: 'Input structure for the CancelJob operation.' })

export type CancelJobInput = z.infer<typeof CancelJobInputSchema>

export const ManifestSchema = z
  .string()
  .meta({ description: 'The UTF-8 encoded text of the manifest file.' })

export type Manifest = z.infer<typeof ManifestSchema>

export const ManifestAddendumSchema = z.string().meta({ description: 'For internal use only.' })

export type ManifestAddendum = z.infer<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = z
  .boolean()
  .meta({
    description:
      'Validate the manifest and parameter values in the request but do not actually create a job.',
  })

export type ValidateOnly = z.infer<typeof ValidateOnlySchema>

export const CreateJobInputSchema = z
  .object({
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: ManifestAddendumSchema.exactOptional(),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the CreateJob operation.' })

export type CreateJobInput = z.infer<typeof CreateJobInputSchema>

export const JobIdListSchema = z.array(GenericStringSchema)

export type JobIdList = z.infer<typeof JobIdListSchema>

export const NameSchema = z
  .string()
  .meta({ description: 'Specifies the name of the person responsible for shipping this package.' })

export type Name = z.infer<typeof NameSchema>

export const CompanySchema = z
  .string()
  .meta({ description: 'Specifies the name of the company that will ship this package.' })

export type Company = z.infer<typeof CompanySchema>

export const PhoneNumberSchema = z
  .string()
  .meta({
    description: 'Specifies the phone number of the person responsible for shipping this package.',
  })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const CountrySchema = z
  .string()
  .meta({ description: 'Specifies the name of your country for the return address.' })

export type Country = z.infer<typeof CountrySchema>

export const StateOrProvinceSchema = z
  .string()
  .meta({
    description: 'Specifies the name of your state or your province for the return address.',
  })

export type StateOrProvince = z.infer<typeof StateOrProvinceSchema>

export const CitySchema = z
  .string()
  .meta({ description: 'Specifies the name of your city for the return address.' })

export type City = z.infer<typeof CitySchema>

export const PostalCodeSchema = z
  .string()
  .meta({ description: 'Specifies the postal code for the return address.' })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const Street1Schema = z
  .string()
  .meta({
    description:
      'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
  })

export type Street1 = z.infer<typeof Street1Schema>

export const Street2Schema = z
  .string()
  .meta({
    description:
      'Specifies the optional second part of the street address for the return address, for example Suite 100.',
  })

export type Street2 = z.infer<typeof Street2Schema>

export const Street3Schema = z
  .string()
  .meta({
    description:
      'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
  })

export type Street3 = z.infer<typeof Street3Schema>

export const GetShippingLabelInputSchema = z.object({
  jobIds: JobIdListSchema,
  name: NameSchema.exactOptional(),
  company: CompanySchema.exactOptional(),
  phoneNumber: PhoneNumberSchema.exactOptional(),
  country: CountrySchema.exactOptional(),
  stateOrProvince: StateOrProvinceSchema.exactOptional(),
  city: CitySchema.exactOptional(),
  postalCode: PostalCodeSchema.exactOptional(),
  street1: Street1Schema.exactOptional(),
  street2: Street2Schema.exactOptional(),
  street3: Street3Schema.exactOptional(),
  APIVersion: APIVersionSchema.exactOptional(),
})

export type GetShippingLabelInput = z.infer<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = z
  .object({ JobId: JobIdSchema, APIVersion: APIVersionSchema.exactOptional() })
  .meta({ description: 'Input structure for the GetStatus operation.' })

export type GetStatusInput = z.infer<typeof GetStatusInputSchema>

export const MaxJobsSchema = z
  .int()
  .meta({
    description:
      'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
  })

export type MaxJobs = z.infer<typeof MaxJobsSchema>

export const MarkerSchema = z
  .string()
  .meta({
    description:
      'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
  })

export type Marker = z.infer<typeof MarkerSchema>

export const ListJobsInputSchema = z
  .object({
    MaxJobs: MaxJobsSchema.exactOptional(),
    Marker: MarkerSchema.exactOptional(),
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the ListJobs operation.' })

export type ListJobsInput = z.infer<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = z
  .object({
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the UpateJob operation.' })

export type UpdateJobInput = z.infer<typeof UpdateJobInputSchema>

export const AWSAccessKeyIdParamsSchema = z.string()
export const ActionParamsSchema = z.string()
export const SignatureMethodParamsSchema = z.string()
export const SignatureVersionParamsSchema = z.string()
export const TimestampParamsSchema = z.string()
export const VersionParamsSchema = z.string()
export const SignatureParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getOperationCancelJobActionCancelJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CancelJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    JobId: z
      .string()
      .meta({ description: 'A unique identifier which refers to a particular job.' }),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('CancelJob'),
  }),
})

export const postOperationCancelJobActionCancelJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CancelJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    Operation: z.literal('CancelJob'),
  }),
})

export const getOperationCreateJobActionCreateJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CreateJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    JobType: z
      .enum(['Import', 'Export'])
      .meta({ description: 'Specifies whether the job to initiate is an import or export job.' }),
    Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
    ManifestAddendum: z.string().meta({ description: 'For internal use only.' }).exactOptional(),
    ValidateOnly: z
      .stringbool()
      .meta({
        description:
          'Validate the manifest and parameter values in the request but do not actually create a job.',
      }),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('CreateJob'),
  }),
})

export const postOperationCreateJobActionCreateJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('CreateJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    Operation: z.literal('CreateJob'),
  }),
})

export const getOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetShippingLabel'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    jobIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(GenericStringSchema),
    ),
    name: z
      .string()
      .meta({
        description: 'Specifies the name of the person responsible for shipping this package.',
      })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: 'Specifies the name of the company that will ship this package.' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'Specifies the phone number of the person responsible for shipping this package.',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'Specifies the name of your country for the return address.' })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description: 'Specifies the name of your state or your province for the return address.',
      })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'Specifies the name of your city for the return address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Specifies the postal code for the return address.' })
      .exactOptional(),
    street1: z
      .string()
      .meta({
        description:
          'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
      })
      .exactOptional(),
    street2: z
      .string()
      .meta({
        description:
          'Specifies the optional second part of the street address for the return address, for example Suite 100.',
      })
      .exactOptional(),
    street3: z
      .string()
      .meta({
        description:
          'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
      })
      .exactOptional(),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('GetShippingLabel'),
  }),
})

export const postOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetShippingLabel'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    Operation: z.literal('GetShippingLabel'),
  }),
})

export const getOperationGetStatusActionGetStatusHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetStatus'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    JobId: z
      .string()
      .meta({ description: 'A unique identifier which refers to a particular job.' }),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('GetStatus'),
  }),
})

export const postOperationGetStatusActionGetStatusHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('GetStatus'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    Operation: z.literal('GetStatus'),
  }),
})

export const getOperationListJobsActionListJobsHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('ListJobs'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    MaxJobs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
      })
      .exactOptional(),
    Marker: z
      .string()
      .meta({
        description:
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
      })
      .exactOptional(),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('ListJobs'),
  }),
})

export const postOperationListJobsActionListJobsHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('ListJobs'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    MaxJobs: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
    Operation: z.literal('ListJobs'),
  }),
})

export const getOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('UpdateJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    JobId: z
      .string()
      .meta({ description: 'A unique identifier which refers to a particular job.' }),
    Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
    JobType: z
      .enum(['Import', 'Export'])
      .meta({ description: 'Specifies whether the job to initiate is an import or export job.' }),
    ValidateOnly: z
      .stringbool()
      .meta({
        description:
          'Validate the manifest and parameter values in the request but do not actually create a job.',
      }),
    APIVersion: z
      .string()
      .meta({ description: 'Specifies the version of the client tool.' })
      .exactOptional(),
    Operation: z.literal('UpdateJob'),
  }),
})

export const postOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: z.object({
    AWSAccessKeyId: z.string(),
    Action: z.literal('UpdateJob'),
    SignatureMethod: z.string(),
    SignatureVersion: z.string(),
    Timestamp: z.string(),
    Version: z.literal('2010-06-01'),
    Signature: z.string(),
    Operation: z.literal('UpdateJob'),
  }),
})
