import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArchiveCreationOutputSchema,
  CreateVaultOutputSchema,
  DataRetrievalRulesListSchema,
  DescribeVaultOutputSchema,
  GetDataRetrievalPolicyOutputSchema,
  GetJobOutputOutputSchema,
  GetVaultAccessPolicyOutputSchema,
  GetVaultLockOutputSchema,
  GetVaultNotificationsOutputSchema,
  GlacierJobDescriptionSchema,
  InitiateJobOutputSchema,
  InitiateMultipartUploadOutputSchema,
  InitiateVaultLockOutputSchema,
  InventoryRetrievalJobInputSchema,
  ListJobsOutputSchema,
  ListMultipartUploadsOutputSchema,
  ListPartsOutputSchema,
  ListProvisionedCapacityOutputSchema,
  ListTagsForVaultOutputSchema,
  ListVaultsOutputSchema,
  NotificationEventListSchema,
  OutputLocationSchema,
  PurchaseProvisionedCapacityOutputSchema,
  SelectParametersSchema,
  StringSchema,
  TagValueSchema,
  UploadMultipartPartOutputSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        uploadId: 'string',
        'marker?': 'string',
        'limit?': 'string',
      }),
    )
    .output(ListPartsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        uploadId: 'string',
        'body?': type('string').describe('The data to upload.'),
      }),
    )
    .output(UploadMultipartPartOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', uploadId: 'string' }))
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameMultipartUploadsUploadId: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', uploadId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(GetVaultLockOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        'policy?': type({
          'Policy?': type(StringSchema).and(type('unknown').describe('The vault lock policy.')),
        }).describe('Contains the vault lock policy.'),
      }),
    )
    .output(InitiateVaultLockOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameLockPolicy: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationAdd: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        operation: "'add'",
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameLockPolicyLockId: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', lockId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultName: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(DescribeVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultName: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(CreateVaultOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultName: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameArchivesArchiveId: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', archiveId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(GetVaultAccessPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        'policy?': type({
          'Policy?': type(StringSchema).and(type('unknown').describe('The vault access policy.')),
        }).describe('Contains the vault access policy.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameAccessPolicy: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(GetVaultNotificationsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        'vaultNotificationConfig?': type({
          'SNSTopic?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
            ),
          ),
          'Events?': type(NotificationEventListSchema).and(
            type('unknown').describe(
              'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
            ),
          ),
        }).describe("Represents a vault's notification configuration."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdVaultsVaultNameNotificationConfiguration: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobId: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', jobId: 'string' }))
    .output(GlacierJobDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdPoliciesDataRetrieval: t.procedure
    .input(type({ accountId: 'string' }))
    .output(GetDataRetrievalPolicyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountIdPoliciesDataRetrieval: t.procedure
    .input(
      type({
        accountId: 'string',
        'Policy?': type({
          'Rules?': type(DataRetrievalRulesListSchema).and(
            type('unknown').describe(
              'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
            ),
          ),
        }).describe('Data retrieval policy.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobsJobIdOutput: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string', jobId: 'string' }))
    .output(GetJobOutputOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        'limit?': 'string',
        'marker?': 'string',
        'statuscode?': 'string',
        'completed?': 'string',
      }),
    )
    .output(ListJobsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameJobs: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        'jobParameters?': type({
          'Format?': type(StringSchema).and(
            type('unknown').describe(
              'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
            ),
          ),
          'Type?': type(StringSchema).and(
            type('unknown').describe(
              'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
            ),
          ),
          'ArchiveId?': type(StringSchema).and(
            type('unknown').describe(
              'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
            ),
          ),
          'Description?': type(StringSchema).and(
            type('unknown').describe(
              'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
            ),
          ),
          'SNSTopic?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
            ),
          ),
          'RetrievalByteRange?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
            ),
          ),
          'Tier?': type(StringSchema).and(
            type('unknown').describe(
              'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
            ),
          ),
          'InventoryRetrievalParameters?': type(InventoryRetrievalJobInputSchema).and(
            type('unknown').describe('Input parameters used for range inventory retrieval.'),
          ),
          'SelectParameters?': type(SelectParametersSchema).and(
            type('unknown').describe('Contains the parameters that define a job.'),
          ),
          'OutputLocation?': type(OutputLocationSchema).and(
            type('unknown').describe(
              'Contains information about the location where the select job results are stored.',
            ),
          ),
        }).describe('Provides options for defining a job.'),
      }),
    )
    .output(InitiateJobOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(
      type({ accountId: 'string', vaultName: 'string', 'marker?': 'string', 'limit?': 'string' }),
    )
    .output(ListMultipartUploadsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameMultipartUploads: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(InitiateMultipartUploadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdProvisionedCapacity: t.procedure
    .input(type({ accountId: 'string' }))
    .output(ListProvisionedCapacityOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdProvisionedCapacity: t.procedure
    .input(type({ accountId: 'string' }))
    .output(PurchaseProvisionedCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaultsVaultNameTags: t.procedure
    .input(type({ accountId: 'string', vaultName: 'string' }))
    .output(ListTagsForVaultOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdVaults: t.procedure
    .input(type({ accountId: 'string', 'marker?': 'string', 'limit?': 'string' }))
    .output(ListVaultsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameTagsOperationRemove: t.procedure
    .input(
      type({
        accountId: 'string',
        vaultName: 'string',
        operation: "'remove'",
        'TagKeys?': type(StringSchema)
          .array()
          .describe('A list of tag keys. Each corresponding tag is removed from the vault.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIdVaultsVaultNameArchives: t.procedure
    .input(
      type({
        vaultName: 'string',
        accountId: 'string',
        'body?': type('string').describe('The data to upload.'),
      }),
    )
    .output(ArchiveCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
