import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TagValueSchema,
  StringSchema,
  InventoryRetrievalJobInputSchema,
  SelectParametersSchema,
  OutputLocationSchema,
  DataRetrievalRulesListSchema,
  NotificationEventListSchema,
} from '../components'

export const accountIdHandler = new Hono()
  .get(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })),
    sValidator('query', type({ 'marker?': 'string', 'limit?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-sha256-tree-hash?': 'string',
        'content-range?': 'string',
      }),
    ),
    sValidator('json', type({ 'body?': type('string').describe('The data to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-archive-size?': 'string',
        'x-amz-sha256-tree-hash?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName/multipart-uploads/:uploadId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/lock-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/lock-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'policy?': type({
          'Policy?': type(StringSchema).and(type('unknown').describe('The vault lock policy.')),
        }).describe('Contains the vault lock policy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName/lock-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/tags#operation=add',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator('query', type({ operation: "'add'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/lock-policy/:lockId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', lockId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountId/vaults/:vaultName',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName/archives/:archiveId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', archiveId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/access-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountId/vaults/:vaultName/access-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'policy?': type({
          'Policy?': type(StringSchema).and(type('unknown').describe('The vault access policy.')),
        }).describe('Contains the vault access policy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName/access-policy',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/notification-configuration',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountId/vaults/:vaultName/notification-configuration',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:accountId/vaults/:vaultName/notification-configuration',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs/:jobId',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', jobId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/policies/data-retrieval',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:accountId/policies/data-retrieval',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Policy?': type({
          'Rules?': type(DataRetrievalRulesListSchema).and(
            type('unknown').describe(
              'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
            ),
          ),
        }).describe('Data retrieval policy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs/:jobId/output',
    sValidator('param', type({ accountId: 'string', vaultName: 'string', jobId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/jobs',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': 'string',
        'marker?': 'string',
        'statuscode?': 'string',
        'completed?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/jobs',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/multipart-uploads',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator('query', type({ 'marker?': 'string', 'limit?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/multipart-uploads',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-archive-description?': 'string',
        'x-amz-part-size?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/provisioned-capacity',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/provisioned-capacity',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults/:vaultName/tags',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:accountId/vaults',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'marker?': 'string', 'limit?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/tags#operation=remove',
    sValidator('param', type({ accountId: 'string', vaultName: 'string' })),
    sValidator('query', type({ operation: "'remove'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'TagKeys?': type(StringSchema)
          .array()
          .describe('A list of tag keys. Each corresponding tag is removed from the vault.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountId/vaults/:vaultName/archives',
    sValidator('param', type({ vaultName: 'string', accountId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-archive-description?': 'string',
        'x-amz-sha256-tree-hash?': 'string',
      }),
    ),
    sValidator('json', type({ 'body?': type('string').describe('The data to upload.') })),
    (c) => { throw new Error('Not implemented') },
  )
