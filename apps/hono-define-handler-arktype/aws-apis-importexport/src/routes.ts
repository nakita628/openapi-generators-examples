import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SuccessSchema = type('boolean').describe(
  'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
)

export type Success = typeof SuccessSchema.infer

export const CancelJobOutputSchema = type({ 'Success?': SuccessSchema }).describe(
  'Output structure for the CancelJob operation.',
)

export type CancelJobOutput = typeof CancelJobOutputSchema.infer

export const ErrorMessageSchema = type('string').describe(
  'The human-readable description of a particular error.',
)

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const InvalidJobIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The JOBID was missing, not found, or not associated with the AWS account.',
)

export type InvalidJobIdException = typeof InvalidJobIdExceptionSchema.infer

export const ExpiredJobIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'Indicates that the specified job has expired out of the system.',
)

export type ExpiredJobIdException = typeof ExpiredJobIdExceptionSchema.infer

export const CanceledJobIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The specified job ID has been canceled and is no longer valid.',
)

export type CanceledJobIdException = typeof CanceledJobIdExceptionSchema.infer

export const UnableToCancelJobIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'AWS Import/Export cannot cancel the job',
)

export type UnableToCancelJobIdException = typeof UnableToCancelJobIdExceptionSchema.infer

export const InvalidAccessKeyIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
)

export type InvalidAccessKeyIdException = typeof InvalidAccessKeyIdExceptionSchema.infer

export const InvalidVersionExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The client tool version is invalid.',
)

export type InvalidVersionException = typeof InvalidVersionExceptionSchema.infer

export const JobIdSchema = type('string').describe(
  'A unique identifier which refers to a particular job.',
)

export type JobId = typeof JobIdSchema.infer

export const JobTypeSchema = type("'Import' | 'Export'").describe(
  'Specifies whether the job to initiate is an import or export job.',
)

export type JobType = typeof JobTypeSchema.infer

export const SignatureSchema = type('string').describe(
  'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
)

export type Signature = typeof SignatureSchema.infer

export const SignatureFileContentsSchema = type('string').describe(
  'The actual text of the SIGNATURE file to be written to disk.',
)

export type SignatureFileContents = typeof SignatureFileContentsSchema.infer

export const WarningMessageSchema = type('string').describe(
  'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
)

export type WarningMessage = typeof WarningMessageSchema.infer

export const DescriptionSchema = type('string').describe(
  'The associated description for this object.',
)

export type Description = typeof DescriptionSchema.infer

export const URLSchema = type('string').describe('The URL for a given Artifact.')

export type URL = typeof URLSchema.infer

export const ArtifactSchema = type({
  'Description?': DescriptionSchema,
  'URL?': URLSchema,
}).describe('A discrete item that contains the description and URL of an artifact (such as a PDF).')

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactListSchema = type(ArtifactSchema)
  .array()
  .describe('A collection of artifacts.')

export type ArtifactList = typeof ArtifactListSchema.infer

export const CreateJobOutputSchema = type({
  'JobId?': JobIdSchema,
  'JobType?': JobTypeSchema,
  'Signature?': SignatureSchema,
  'SignatureFileContents?': SignatureFileContentsSchema,
  'WarningMessage?': WarningMessageSchema,
  'ArtifactList?': ArtifactListSchema,
}).describe('Output structure for the CreateJob operation.')

export type CreateJobOutput = typeof CreateJobOutputSchema.infer

export const MissingParameterExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'One or more required parameters was missing from the request.',
)

export type MissingParameterException = typeof MissingParameterExceptionSchema.infer

export const InvalidParameterExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'One or more parameters had an invalid value.',
)

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InvalidAddressExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The address specified in the manifest is invalid.',
)

export type InvalidAddressException = typeof InvalidAddressExceptionSchema.infer

export const InvalidManifestFieldExceptionSchema = type({
  'message?': ErrorMessageSchema,
}).describe('One or more manifest fields was invalid. Please correct and resubmit.')

export type InvalidManifestFieldException = typeof InvalidManifestFieldExceptionSchema.infer

export const MissingManifestFieldExceptionSchema = type({
  'message?': ErrorMessageSchema,
}).describe(
  'One or more required fields were missing from the manifest file. Please correct and resubmit.',
)

export type MissingManifestFieldException = typeof MissingManifestFieldExceptionSchema.infer

export const NoSuchBucketExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
)

export type NoSuchBucketException = typeof NoSuchBucketExceptionSchema.infer

export const MissingCustomsExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'One or more required customs parameters was missing from the manifest.',
)

export type MissingCustomsException = typeof MissingCustomsExceptionSchema.infer

export const InvalidCustomsExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'One or more customs parameters was invalid. Please correct and resubmit.',
)

export type InvalidCustomsException = typeof InvalidCustomsExceptionSchema.infer

export const InvalidFileSystemExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'File system specified in export manifest is invalid.',
)

export type InvalidFileSystemException = typeof InvalidFileSystemExceptionSchema.infer

export const MultipleRegionsExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
)

export type MultipleRegionsException = typeof MultipleRegionsExceptionSchema.infer

export const BucketPermissionExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'The account specified does not have the appropriate bucket permissions.',
)

export type BucketPermissionException = typeof BucketPermissionExceptionSchema.infer

export const MalformedManifestExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'Your manifest is not well-formed.',
)

export type MalformedManifestException = typeof MalformedManifestExceptionSchema.infer

export const CreateJobQuotaExceededExceptionSchema = type({
  'message?': ErrorMessageSchema,
}).describe(
  'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
)

export type CreateJobQuotaExceededException = typeof CreateJobQuotaExceededExceptionSchema.infer

export const GenericStringSchema = type('string')

export type GenericString = typeof GenericStringSchema.infer

export const GetShippingLabelOutputSchema = type({
  'ShippingLabelURL?': GenericStringSchema,
  'Warning?': GenericStringSchema,
})

export type GetShippingLabelOutput = typeof GetShippingLabelOutputSchema.infer

export const LocationCodeSchema = type('string').describe(
  'A token representing the location of the storage device, such as "AtAWS".',
)

export type LocationCode = typeof LocationCodeSchema.infer

export const LocationMessageSchema = type('string').describe(
  'A more human readable form of the physical location of the storage device.',
)

export type LocationMessage = typeof LocationMessageSchema.infer

export const ProgressCodeSchema = type('string').describe(
  'A token representing the state of the job, such as "Started".',
)

export type ProgressCode = typeof ProgressCodeSchema.infer

export const ProgressMessageSchema = type('string').describe(
  'A more human readable form of the job status.',
)

export type ProgressMessage = typeof ProgressMessageSchema.infer

export const CarrierSchema = type('string').describe(
  'Name of the shipping company. This value is included when the LocationCode is "Returned".',
)

export type Carrier = typeof CarrierSchema.infer

export const TrackingNumberSchema = type('string').describe(
  'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
)

export type TrackingNumber = typeof TrackingNumberSchema.infer

export const LogBucketSchema = type('string').describe('Amazon S3 bucket for user logs.')

export type LogBucket = typeof LogBucketSchema.infer

export const LogKeySchema = type('string').describe('The key where the user logs were stored.')

export type LogKey = typeof LogKeySchema.infer

export const ErrorCountSchema = type('number.integer').describe(
  'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
)

export type ErrorCount = typeof ErrorCountSchema.infer

export const CurrentManifestSchema = type('string').describe(
  'The last manifest submitted, which will be used to process the job.',
)

export type CurrentManifest = typeof CurrentManifestSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
)

export type CreationDate = typeof CreationDateSchema.infer

export const GetStatusOutputSchema = type({
  'JobId?': JobIdSchema,
  'JobType?': JobTypeSchema,
  'LocationCode?': LocationCodeSchema,
  'LocationMessage?': LocationMessageSchema,
  'ProgressCode?': ProgressCodeSchema,
  'ProgressMessage?': ProgressMessageSchema,
  'Carrier?': CarrierSchema,
  'TrackingNumber?': TrackingNumberSchema,
  'LogBucket?': LogBucketSchema,
  'LogKey?': LogKeySchema,
  'ErrorCount?': ErrorCountSchema,
  'Signature?': SignatureSchema,
  'SignatureFileContents?': SignatureSchema,
  'CurrentManifest?': CurrentManifestSchema,
  'CreationDate?': CreationDateSchema,
  'ArtifactList?': ArtifactListSchema,
}).describe('Output structure for the GetStatus operation.')

export type GetStatusOutput = typeof GetStatusOutputSchema.infer

export const IsCanceledSchema = type('boolean').describe('Indicates whether the job was canceled.')

export type IsCanceled = typeof IsCanceledSchema.infer

export const JobSchema = type({
  'JobId?': JobIdSchema,
  'CreationDate?': CreationDateSchema,
  'IsCanceled?': IsCanceledSchema,
  'JobType?': JobTypeSchema,
}).describe('Representation of a job returned by the ListJobs operation.')

export type Job = typeof JobSchema.infer

export const JobsListSchema = type(JobSchema)
  .array()
  .describe('A list container for Jobs returned by the ListJobs operation.')

export type JobsList = typeof JobsListSchema.infer

export const IsTruncatedSchema = type('boolean').describe(
  'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
)

export type IsTruncated = typeof IsTruncatedSchema.infer

export const ListJobsOutputSchema = type({
  'Jobs?': JobsListSchema,
  'IsTruncated?': IsTruncatedSchema,
}).describe('Output structure for the ListJobs operation.')

export type ListJobsOutput = typeof ListJobsOutputSchema.infer

export const UpdateJobOutputSchema = type({
  'Success?': SuccessSchema,
  'WarningMessage?': WarningMessageSchema,
  'ArtifactList?': ArtifactListSchema,
}).describe('Output structure for the UpateJob operation.')

export type UpdateJobOutput = typeof UpdateJobOutputSchema.infer

export const UnableToUpdateJobIdExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  'AWS Import/Export cannot update the job',
)

export type UnableToUpdateJobIdException = typeof UnableToUpdateJobIdExceptionSchema.infer

export const APIVersionSchema = type('string').describe('Specifies the version of the client tool.')

export type APIVersion = typeof APIVersionSchema.infer

export const CancelJobInputSchema = type({
  JobId: JobIdSchema,
  'APIVersion?': APIVersionSchema,
}).describe('Input structure for the CancelJob operation.')

export type CancelJobInput = typeof CancelJobInputSchema.infer

export const ManifestSchema = type('string').describe(
  'The UTF-8 encoded text of the manifest file.',
)

export type Manifest = typeof ManifestSchema.infer

export const ManifestAddendumSchema = type('string').describe('For internal use only.')

export type ManifestAddendum = typeof ManifestAddendumSchema.infer

export const ValidateOnlySchema = type('boolean').describe(
  'Validate the manifest and parameter values in the request but do not actually create a job.',
)

export type ValidateOnly = typeof ValidateOnlySchema.infer

export const CreateJobInputSchema = type({
  JobType: JobTypeSchema,
  Manifest: ManifestSchema,
  'ManifestAddendum?': ManifestAddendumSchema,
  ValidateOnly: ValidateOnlySchema,
  'APIVersion?': APIVersionSchema,
}).describe('Input structure for the CreateJob operation.')

export type CreateJobInput = typeof CreateJobInputSchema.infer

export const JobIdListSchema = type(GenericStringSchema).array()

export type JobIdList = typeof JobIdListSchema.infer

export const NameSchema = type('string').describe(
  'Specifies the name of the person responsible for shipping this package.',
)

export type Name = typeof NameSchema.infer

export const CompanySchema = type('string').describe(
  'Specifies the name of the company that will ship this package.',
)

export type Company = typeof CompanySchema.infer

export const PhoneNumberSchema = type('string').describe(
  'Specifies the phone number of the person responsible for shipping this package.',
)

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const CountrySchema = type('string').describe(
  'Specifies the name of your country for the return address.',
)

export type Country = typeof CountrySchema.infer

export const StateOrProvinceSchema = type('string').describe(
  'Specifies the name of your state or your province for the return address.',
)

export type StateOrProvince = typeof StateOrProvinceSchema.infer

export const CitySchema = type('string').describe(
  'Specifies the name of your city for the return address.',
)

export type City = typeof CitySchema.infer

export const PostalCodeSchema = type('string').describe(
  'Specifies the postal code for the return address.',
)

export type PostalCode = typeof PostalCodeSchema.infer

export const Street1Schema = type('string').describe(
  'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
)

export type Street1 = typeof Street1Schema.infer

export const Street2Schema = type('string').describe(
  'Specifies the optional second part of the street address for the return address, for example Suite 100.',
)

export type Street2 = typeof Street2Schema.infer

export const Street3Schema = type('string').describe(
  'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
)

export type Street3 = typeof Street3Schema.infer

export const GetShippingLabelInputSchema = type({
  jobIds: JobIdListSchema,
  'name?': NameSchema,
  'company?': CompanySchema,
  'phoneNumber?': PhoneNumberSchema,
  'country?': CountrySchema,
  'stateOrProvince?': StateOrProvinceSchema,
  'city?': CitySchema,
  'postalCode?': PostalCodeSchema,
  'street1?': Street1Schema,
  'street2?': Street2Schema,
  'street3?': Street3Schema,
  'APIVersion?': APIVersionSchema,
})

export type GetShippingLabelInput = typeof GetShippingLabelInputSchema.infer

export const GetStatusInputSchema = type({
  JobId: JobIdSchema,
  'APIVersion?': APIVersionSchema,
}).describe('Input structure for the GetStatus operation.')

export type GetStatusInput = typeof GetStatusInputSchema.infer

export const MaxJobsSchema = type('number.integer').describe(
  'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
)

export type MaxJobs = typeof MaxJobsSchema.infer

export const MarkerSchema = type('string').describe(
  'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
)

export type Marker = typeof MarkerSchema.infer

export const ListJobsInputSchema = type({
  'MaxJobs?': MaxJobsSchema,
  'Marker?': MarkerSchema,
  'APIVersion?': APIVersionSchema,
}).describe('Input structure for the ListJobs operation.')

export type ListJobsInput = typeof ListJobsInputSchema.infer

export const UpdateJobInputSchema = type({
  JobId: JobIdSchema,
  Manifest: ManifestSchema,
  JobType: JobTypeSchema,
  ValidateOnly: ValidateOnlySchema,
  'APIVersion?': APIVersionSchema,
}).describe('Input structure for the UpateJob operation.')

export type UpdateJobInput = typeof UpdateJobInputSchema.infer

export const AWSAccessKeyIdParamsSchema = type('string')
export const ActionParamsSchema = type('string')
export const SignatureMethodParamsSchema = type('string')
export const SignatureVersionParamsSchema = type('string')
export const TimestampParamsSchema = type('string')
export const VersionParamsSchema = type('string')
export const SignatureParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v2',
  'x-amazon-apigateway-authtype': 'awsSigv2',
}

export const getOperationCancelJobActionCancelJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CancelJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'CancelJob'",
    })['~standard'],
  },
})

export const postOperationCancelJobActionCancelJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CancelJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      Operation: "'CancelJob'",
    })['~standard'],
  },
})

export const getOperationCreateJobActionCreateJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CreateJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      JobType: type("'Import' | 'Export'").describe(
        'Specifies whether the job to initiate is an import or export job.',
      ),
      Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
      'ManifestAddendum?': type('string').describe('For internal use only.'),
      ValidateOnly: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'CreateJob'",
    })['~standard'],
  },
})

export const postOperationCreateJobActionCreateJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'CreateJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      Operation: "'CreateJob'",
    })['~standard'],
  },
})

export const getOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetShippingLabel'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      jobIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(GenericStringSchema).array(),
      ),
      'name?': type('string').describe(
        'Specifies the name of the person responsible for shipping this package.',
      ),
      'company?': type('string').describe(
        'Specifies the name of the company that will ship this package.',
      ),
      'phoneNumber?': type('string').describe(
        'Specifies the phone number of the person responsible for shipping this package.',
      ),
      'country?': type('string').describe(
        'Specifies the name of your country for the return address.',
      ),
      'stateOrProvince?': type('string').describe(
        'Specifies the name of your state or your province for the return address.',
      ),
      'city?': type('string').describe('Specifies the name of your city for the return address.'),
      'postalCode?': type('string').describe('Specifies the postal code for the return address.'),
      'street1?': type('string').describe(
        'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
      ),
      'street2?': type('string').describe(
        'Specifies the optional second part of the street address for the return address, for example Suite 100.',
      ),
      'street3?': type('string').describe(
        'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
      ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'GetShippingLabel'",
    })['~standard'],
  },
})

export const postOperationGetShippingLabelActionGetShippingLabelHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetShippingLabel'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      Operation: "'GetShippingLabel'",
    })['~standard'],
  },
})

export const getOperationGetStatusActionGetStatusHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetStatus'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'GetStatus'",
    })['~standard'],
  },
})

export const postOperationGetStatusActionGetStatusHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'GetStatus'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      Operation: "'GetStatus'",
    })['~standard'],
  },
})

export const getOperationListJobsActionListJobsHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'ListJobs'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      'MaxJobs?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
        ),
      'Marker?': type('string').describe(
        'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
      ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'ListJobs'",
    })['~standard'],
  },
})

export const postOperationListJobsActionListJobsHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'ListJobs'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      'MaxJobs?': 'string',
      'Marker?': 'string',
      Operation: "'ListJobs'",
    })['~standard'],
  },
})

export const getOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'UpdateJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
      JobType: type("'Import' | 'Export'").describe(
        'Specifies whether the job to initiate is an import or export job.',
      ),
      ValidateOnly: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: "'UpdateJob'",
    })['~standard'],
  },
})

export const postOperationUpdateJobActionUpdateJobHandler = defineHandler({
  query: {
    '~standard': type({
      AWSAccessKeyId: 'string',
      Action: "'UpdateJob'",
      SignatureMethod: 'string',
      SignatureVersion: 'string',
      Timestamp: 'string',
      Version: "'2010-06-01'",
      Signature: 'string',
      Operation: "'UpdateJob'",
    })['~standard'],
  },
})
