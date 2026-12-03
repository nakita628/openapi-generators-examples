import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BackupPlanNameSchema,
  BackupRulesInputSchema,
  AdvancedBackupSettingsSchema,
  TagValueSchema,
  BackupSelectionNameSchema,
  IAMRoleArnSchema,
  ResourceArnsSchema,
  ListOfTagsSchema,
  ConditionsSchema,
} from '../components'

export const backupHandler = new Hono()
  .get(
    '/backup/plans/',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/backup/plans/',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        BackupPlan: v.pipe(
          v.partial(
            v.object({
              BackupPlanName: v.intersect([
                BackupPlanNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  ),
                ),
              ]),
              Rules: v.intersect([
                BackupRulesInputSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
                  ),
                ),
              ]),
              AdvancedBackupSettings: v.intersect([
                AdvancedBackupSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
          ),
        ),
        BackupPlanTags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'To help organize your resources, you can assign your own metadata to the resources that you create. Each tag is a key-value pair. The specified tags are assigned to all backups created with this plan.',
            ),
          ),
        ),
        CreatorRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>Identifies the request and allows failed requests to be retried without the risk of running the operation twice. If the request includes a <code>CreatorRequestId</code> that matches an existing backup plan, that plan is returned. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/plans/:backupPlanId/selections/',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/backup/plans/:backupPlanId/selections/',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        BackupSelection: v.pipe(
          v.partial(
            v.object({
              SelectionName: v.intersect([
                BackupSelectionNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The display name of a resource selection document. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  ),
                ),
              ]),
              IamRoleArn: v.intersect([
                IAMRoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the IAM role that Backup uses to authenticate when backing up the target resource; for example, <code>arn:aws:iam::123456789012:role/S3Access</code>.',
                  ),
                ),
              ]),
              Resources: v.intersect([
                ResourceArnsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of Amazon Resource Names (ARNs) to assign to a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to assign many resources to a backup plan, consider a different resource selection strategy, such as assigning all resources of a resource type or refining your resource selection using tags.</p>',
                  ),
                ),
              ]),
              ListOfTags: v.intersect([
                ListOfTagsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>ListOfTags</code> differs from <code>Conditions</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you assign all resources that match AT LEAST ONE condition (using OR logic).</p> </li> <li> <p> <code>ListOfTags</code> only supports <code>StringEquals</code>. <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. </p> </li> </ul>',
                  ),
                ),
              ]),
              NotResources: v.intersect([
                ResourceArnsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of Amazon Resource Names (ARNs) to exclude from a backup plan. The maximum number of ARNs is 500 without wildcards, or 30 ARNs with wildcards.</p> <p>If you need to exclude many resources from a backup plan, consider a different resource selection strategy, such as assigning only one or a few resource types or refining your resource selection using tags.</p>',
                  ),
                ),
              ]),
              Conditions: v.intersect([
                ConditionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of conditions that you define to assign resources to your backup plans using tags. For example, <code>"StringEquals": { "ConditionKey": "aws:ResourceTag/CreatedByCryo", "ConditionValue": "true" },</code>. Condition operators are case sensitive.</p> <p> <code>Conditions</code> differs from <code>ListOfTags</code> as follows:</p> <ul> <li> <p>When you specify more than one condition, you only assign the resources that match ALL conditions (using AND logic).</p> </li> <li> <p> <code>Conditions</code> supports <code>StringEquals</code>, <code>StringLike</code>, <code>StringNotEquals</code>, and <code>StringNotLike</code>. <code>ListOfTags</code> only supports <code>StringEquals</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Used to specify a set of resources to a backup plan.</p> <p>Specifying your desired <code>Conditions</code>, <code>ListOfTags</code>, <code>NotResources</code>, and/or <code>Resources</code> is recommended. If none of these are specified, Backup will attempt to select all supported and opted-in storage resources, which could have unintended cost implications.</p>',
          ),
        ),
        CreatorRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>A unique string that identifies the request and allows failed requests to be retried without the risk of running the operation twice. This parameter is optional.</p> <p>If used, this parameter must contain 1 to 50 alphanumeric or '-_.' characters.</p>",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backup/plans/:backupPlanId',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        BackupPlan: v.pipe(
          v.partial(
            v.object({
              BackupPlanName: v.intersect([
                BackupPlanNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The display name of a backup plan. Must contain 1 to 50 alphanumeric or '-_.' characters.",
                  ),
                ),
              ]),
              Rules: v.intersect([
                BackupRulesInputSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An array of <code>BackupRule</code> objects, each of which specifies a scheduled task that is used to back up a selection of resources.',
                  ),
                ),
              ]),
              AdvancedBackupSettings: v.intersect([
                AdvancedBackupSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies a list of <code>BackupOptions</code> for each resource type. These settings are only available for Windows Volume Shadow Copy Service (VSS) backup jobs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains an optional backup plan display name and an array of <code>BackupRule</code> objects, each of which specifies a backup rule. Each rule in a backup plan is a separate scheduled task. ',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backup/plans/:backupPlanId',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/plans/:backupPlanId/selections/:selectionId',
    sValidator('param', v.object({ backupPlanId: v.string(), selectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backup/plans/:backupPlanId/selections/:selectionId',
    sValidator('param', v.object({ backupPlanId: v.string(), selectionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/plans/:backupPlanId/toTemplate/',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/plans/:backupPlanId/',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator('query', v.partial(v.object({ versionId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backup/template/json/toPlan',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        BackupPlanTemplateJson: v.pipe(
          v.string(),
          v.description('A customer-supplied backup plan document in JSON format.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/template/plans/:templateId/toPlan',
    sValidator('param', v.object({ templateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/template/plans',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/plans/:backupPlanId/versions/',
    sValidator('param', v.object({ backupPlanId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
